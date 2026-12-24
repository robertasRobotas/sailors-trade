"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin, signIn, signOut } from "@/lib/crm/auth";
import { lookUpStore, normalizeUrl } from "@/lib/crm/lookup";
import { addCustomer, deleteCustomer, getCustomer, listCustomers, saveGenericMessage, updateCustomer } from "@/lib/crm/store";
import { hostOf, isStatus, type Message, type StoreDetails } from "@/lib/crm/types";

// Every action below can be called by anyone who can reach the site, so each one checks the key itself.

const MAX_LINKS = 20;

/** Drops every admin page the browser has kept, so none of them shows old data. */
const showChanges = () => revalidatePath("/admin", "layout");

const text = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const webLink = (v: unknown) => {
  const s = text(v, 2000);
  if (!s) return "";
  try {
    const u = new URL(/^[a-z][a-z\d+.-]*:/i.test(s) ? s : `https://${s}`);
    return u.protocol === "https:" || u.protocol === "http:" ? u.href : "";
  } catch {
    return "";
  }
};
const cleanMessage = (m: Message): Message => ({ subject: text(m?.subject, 300), body: text(m?.body, 20000) });

export async function login(_: string | null, form: FormData): Promise<string | null> {
  const error = await signIn(String(form.get("key") ?? ""));
  if (error) return error;
  redirect("/admin");
}

export async function logout() {
  await signOut();
  showChanges();
  redirect("/admin/login");
}

export type AddResult = { added: { id: string; name: string }[]; notes: string[]; at: number };

export async function addStores(_: AddResult | null, form: FormData): Promise<AddResult> {
  await requireAdmin();
  const lines = String(form.get("links") ?? "").split(/[\s,]+/).filter(Boolean);
  const result: AddResult = { added: [], notes: [], at: Date.now() };
  if (!lines.length) result.notes.push("Paste at least one store link.");
  if (lines.length > MAX_LINKS) result.notes.push(`Only the first ${MAX_LINKS} links were used. Add the rest separately.`);

  const known = new Set((await listCustomers()).map((c) => hostOf(c.url)));
  const urls: string[] = [];
  for (const line of lines.slice(0, MAX_LINKS)) {
    const url = normalizeUrl(line);
    if (!url) result.notes.push(`${line}: not a website link.`);
    else if (known.has(hostOf(url))) result.notes.push(`${hostOf(url)}: already in your list.`);
    else {
      known.add(hostOf(url));
      urls.push(url);
    }
  }

  await Promise.all(
    urls.map(async (url) => {
      const host = hostOf(url);
      let details: StoreDetails = { name: host, description: "", image: "", email: "", phone: "", contactPage: "", links: [], isShopify: null };
      try {
        details = await lookUpStore(url);
        if (!details.isShopify) result.notes.push(`${host}: does not look like a Shopify store.`);
        if (!details.email) result.notes.push(`${host}: no email found on the site.`);
      } catch {
        result.notes.push(`${host}: the site could not be read. Added with the link only.`);
      }
      const id = randomUUID();
      const added = await addCustomer({
        ...details,
        id,
        url,
        contactName: "",
        notes: "",
        status: "new",
        message: null,
        sentAt: null,
        createdAt: new Date().toISOString(),
      });
      if (added) result.added.push({ id, name: details.name });
      else result.notes.push(`${host}: already in your list.`);
    }),
  );
  showChanges();
  return result;
}

export async function saveDetails(id: string, form: FormData): Promise<void> {
  await requireAdmin();
  const customer = await getCustomer(id);
  if (!customer) return;
  await updateCustomer(id, {
    name: text(form.get("name"), 200) || hostOf(customer.url),
    contactName: text(form.get("contactName"), 200),
    email: text(form.get("email"), 254),
    phone: text(form.get("phone"), 60),
    contactPage: webLink(form.get("contactPage")),
    links: text(form.get("links"), 5000).split(/\s+/).map(webLink).filter(Boolean),
    description: text(form.get("description"), 1000),
    image: webLink(form.get("image")),
  });
  showChanges();
}

/** Reads the store's site again. Anything it finds replaces the old value; contact name and notes stay. */
export async function rereadStore(id: string): Promise<string | null> {
  await requireAdmin();
  const customer = await getCustomer(id);
  if (!customer) return "This store is no longer in your list.";
  try {
    const found = await lookUpStore(customer.url);
    const kept = Object.entries(found).filter(([, v]) => (Array.isArray(v) ? v.length : v !== ""));
    await updateCustomer(id, Object.fromEntries(kept));
  } catch {
    return "The site could not be read right now.";
  }
  showChanges();
  return null;
}

export async function saveNotes(id: string, notes: string): Promise<void> {
  await requireAdmin();
  await updateCustomer(id, { notes: text(notes, 5000) });
  showChanges();
}

export async function setStatus(id: string, status: string): Promise<void> {
  await requireAdmin();
  if (!isStatus(status)) return;
  await updateCustomer(id, { status });
  showChanges();
}

/** null goes back to the generic message. */
export async function saveCustomerMessage(id: string, message: Message | null): Promise<void> {
  await requireAdmin();
  await updateCustomer(id, { message: message && cleanMessage(message) });
  showChanges();
}

/** Keeps the exact text that was sent, so later edits to the generic message do not change it. */
export async function markSent(id: string, message: Message): Promise<void> {
  await requireAdmin();
  await updateCustomer(id, { message: cleanMessage(message), status: "sent", sentAt: new Date().toISOString() });
  showChanges();
}

export async function removeCustomer(id: string): Promise<void> {
  await requireAdmin();
  await deleteCustomer(id);
  showChanges();
  redirect("/admin");
}

export async function saveGeneric(message: Message): Promise<void> {
  await requireAdmin();
  await saveGenericMessage(cleanMessage(message));
  showChanges();
}
