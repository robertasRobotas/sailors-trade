import "server-only";
import { lookup as dnsLookup } from "node:dns/promises";
import { BlockList, isIP } from "node:net";
import { hostOf, type StoreDetails } from "./types";

/** Reads a store's public pages to fill in its card: name, picture, email, phone and social links. */

const MAX_BYTES = 3_000_000;
const TIMEOUT = 8000;

// The server must not be used to reach its own network.
const blocked = new BlockList();
for (const [net, bits] of [
  ["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8], ["169.254.0.0", 16],
  ["172.16.0.0", 12], ["192.168.0.0", 16], ["198.18.0.0", 15], ["224.0.0.0", 3],
] as const) blocked.addSubnet(net, bits, "ipv4");
for (const [net, bits] of [["::", 128], ["::1", 128], ["fc00::", 7], ["fe80::", 10], ["ff00::", 8]] as const) blocked.addSubnet(net, bits, "ipv6");

async function assertPublic(url: URL) {
  if (url.protocol !== "https:" && url.protocol !== "http:") throw new Error("Not a web link");
  const host = url.hostname.replace(/^\[|\]$/g, "");
  const found = isIP(host) ? [{ address: host }] : await dnsLookup(host, { all: true });
  if (found.some(({ address }) => blocked.check(address, isIP(address) === 6 ? "ipv6" : "ipv4"))) throw new Error("Not a public address");
}

async function getPage(start: string): Promise<{ url: URL; html: string }> {
  let url = new URL(start);
  const signal = AbortSignal.timeout(TIMEOUT);
  for (let hop = 0; hop < 6; hop++) {
    await assertPublic(url);
    const res = await fetch(url, {
      redirect: "manual",
      signal,
      cache: "no-store",
      headers: { "user-agent": "Mozilla/5.0 (compatible; StoreCardBot/1.0)", accept: "text/html", "accept-language": "en" },
    });
    const location = res.headers.get("location");
    if (res.status >= 300 && res.status < 400 && location) {
      await res.body?.cancel();
      url = new URL(location, url);
      continue;
    }
    if (!res.ok || !res.body) {
      await res.body?.cancel();
      throw new Error(`Answered ${res.status}`);
    }
    const decoder = new TextDecoder();
    let html = "";
    let size = 0;
    for await (const chunk of res.body as unknown as AsyncIterable<Uint8Array>) {
      html += decoder.decode(chunk, { stream: true });
      size += chunk.length;
      if (size > MAX_BYTES) break;
    }
    return { url, html };
  }
  throw new Error("Too many redirects");
}

const ENTITIES: Record<string, string> = { amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", nbsp: " ", ndash: "–", mdash: "—", rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”", eacute: "é", reg: "®", trade: "™", copy: "©" };
const decode = (s: string) =>
  s
    .replace(/&(?:#x([\da-f]{1,6})|#(\d{1,7})|(\w+));/gi, (all, hex, dec, name) => {
      if (name) return ENTITIES[name.toLowerCase()] ?? all;
      const code = hex ? parseInt(hex, 16) : Number(dec);
      return code <= 0x10ffff ? String.fromCodePoint(code) : all;
    })
    .replace(/\s+/g, " ")
    .trim();

function attributes(tag: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) out[m[1].toLowerCase()] = decode(m[2] ?? m[3] ?? m[4] ?? "");
  return out;
}

const toUrl = (href: string, base: URL): URL | null => {
  try {
    const u = new URL(href, base);
    return u.protocol === "https:" || u.protocol === "http:" ? u : null;
  } catch {
    return null;
  }
};

const EMAIL = /[a-z0-9][a-z0-9._%+-]*@[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,24}/gi;
const NOT_CONTACT = /\.(png|jpe?g|gif|webp|svg|css|js)$|@(example|domain|email|yourdomain|yourstore|sentry|.*\.sentry|.*\.wixpress)\.|@.*(shopify|sentry)\.(com|io)$|^(no-?reply|your|name|email|example|you)@/i;

/** Emails some sites hide with Cloudflare's scrambling. */
const unscramble = (hex: string) => {
  const bytes = hex.match(/../g)?.map((b) => parseInt(b, 16)) ?? [];
  return String.fromCharCode(...bytes.slice(1).map((b) => b ^ bytes[0]));
};

function emailsIn(html: string): string[] {
  const hidden = [...html.matchAll(/(?:data-cfemail="|email-protection#)([\da-f]{8,})/gi)].map((m) => unscramble(m[1]));
  const linked = [...html.matchAll(/mailto:([^"'?>\s]+)/gi)].map((m) => {
    try {
      return decodeURIComponent(m[1]);
    } catch {
      return m[1];
    }
  });
  const text = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ");
  const all = [...hidden, ...linked, ...(decode(text).match(EMAIL) ?? [])].flatMap((e) => e.match(EMAIL) ?? []).map((e) => e.toLowerCase());
  return [...new Set(all)].filter((e) => !NOT_CONTACT.test(e));
}

const SOCIAL = /^(?:www\.|m\.)?(instagram|facebook|tiktok|linkedin|twitter|x|youtube|pinterest)\.com$/;
const NOT_PROFILE = /^\/(?:sharer|share|intent|tr|plugins|dialog|embed|watch|pin\/create|p\/|reel|hashtag|shopify\/?$)/i;

function readPage({ url, html }: { url: URL; html: string }) {
  const meta: Record<string, string> = {};
  for (const [tag] of html.matchAll(/<meta\b[^>]*>/gi)) {
    const a = attributes(tag);
    const key = (a.property || a.name || "").toLowerCase();
    if (key && a.content) meta[key] ??= a.content;
  }
  const social = new Map<string, string>();
  let phone = "";
  let contactPage = "";
  for (const { 0: tag, index } of html.matchAll(/<a\b[^>]*>/gi)) {
    const href = attributes(tag).href;
    if (!href) continue;
    if (/^tel:/i.test(href)) {
      phone ||= decodeURI(href.slice(4)).trim();
      continue;
    }
    const link = toUrl(href, url);
    if (!link) continue;
    const site = link.hostname.match(SOCIAL)?.[1];
    if (site && link.pathname.length > 1 && !NOT_PROFILE.test(link.pathname)) {
      if (!social.has(site)) social.set(site, link.origin + link.pathname);
    } else if (!contactPage && hostOf(link.href) === hostOf(url.href)) {
      const inner = html.slice(index + tag.length, index + tag.length + 400).split(/<\/a/i)[0];
      const label = decode(inner.replace(/<[^>]+>/g, " "));
      if (/contact/i.test(link.pathname) || /^(contact|get in touch|kontakt)/i.test(label)) contactPage = link.origin + link.pathname;
    }
  }
  const image = toUrl(meta["og:image:secure_url"] || meta["og:image"] || meta["twitter:image"] || "", url);
  if (image?.protocol === "http:") image.protocol = "https:";
  const hasImage = Boolean(meta["og:image:secure_url"] || meta["og:image"] || meta["twitter:image"]);
  return {
    name: meta["og:site_name"] || decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "").split(/\s[|–—-]\s/)[0],
    description: meta["og:description"] || meta.description || "",
    image: hasImage && image ? image.href : "",
    emails: emailsIn(html),
    phone,
    contactPage,
    links: [...social.values()],
    isShopify: /cdn\.shopify\.com|Shopify\.shop\b|\/cdn\/shop\//.test(html),
  };
}

/** "example.com/products/x" → "https://example.com". null when it is not a link to a website. */
export function normalizeUrl(input: string): string | null {
  try {
    const u = new URL(/^https?:\/\//i.test(input) ? input : `https://${input}`);
    return /\.[a-z][a-z\d-]+$/.test(u.hostname) && !u.username ? `https://${u.host}` : null;
  } catch {
    return null;
  }
}

/** Throws when the store's home page cannot be read. */
export async function lookUpStore(storeUrl: string): Promise<StoreDetails> {
  const page = await getPage(storeUrl);
  const home = readPage(page);
  const base = page.url.origin;
  // Shopify stores have these two pages by default. Missing ones are skipped.
  const extra = [...new Set([home.contactPage || `${base}/pages/contact`, `${base}/policies/contact-information`])];
  const more = (await Promise.allSettled(extra.map(getPage))).flatMap((r) => (r.status === "fulfilled" ? [{ asked: r.value.url, ...readPage(r.value) }] : []));

  const domain = hostOf(base).split(".").slice(-2)[0];
  const emails = [...new Set([...more.flatMap((p) => p.emails), ...home.emails])];
  const guessed = more.find((p) => /contact/i.test(p.asked.pathname));
  return {
    name: home.name || hostOf(base),
    description: home.description.slice(0, 400),
    image: home.image,
    email: emails.find((e) => e.split("@")[1].includes(domain)) ?? emails[0] ?? "",
    phone: home.phone || more.find((p) => p.phone)?.phone || "",
    contactPage: home.contactPage || (guessed ? guessed.asked.origin + guessed.asked.pathname : ""),
    links: home.links.length ? home.links : (more.find((p) => p.links.length)?.links ?? []),
    isShopify: home.isShopify,
  };
}
