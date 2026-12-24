/** CRM types and message helpers, shared by the server and the browser. */

export const STATUSES = [
  { id: "new", label: "Not contacted" },
  { id: "sent", label: "Message sent" },
  { id: "replied", label: "Replied" },
  { id: "customer", label: "Customer" },
  { id: "declined", label: "Not interested" },
] as const;

export type Status = (typeof STATUSES)[number]["id"];

export const isStatus = (v: unknown): v is Status => STATUSES.some((s) => s.id === v);
export const statusLabel = (id: Status) => STATUSES.find((s) => s.id === id)!.label;

export type Message = { subject: string; body: string };

/** What can be read from the store's own website, and corrected by hand. */
export type StoreDetails = {
  name: string;
  description: string;
  image: string;
  email: string;
  phone: string;
  contactPage: string;
  /** Instagram, Facebook and so on. */
  links: string[];
  /** null when the site could not be read. */
  isShopify: boolean | null;
};

export type Customer = StoreDetails & {
  id: string;
  /** Origin of the store, e.g. https://example.com. One customer per host. */
  url: string;
  contactName: string;
  notes: string;
  status: Status;
  /** The message written for this store. null means the generic message is used. */
  message: Message | null;
  sentAt: string | null;
  createdAt: string;
};

export const hostOf = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};

export const PLACEHOLDERS = [
  { key: "store", hint: "Store name" },
  { key: "link", hint: "Store link" },
  { key: "contact", hint: "Contact name, or “there”" },
  { key: "app", hint: "Link to Discount Widgets" },
] as const;

export const DEFAULT_MESSAGE: Message = {
  subject: "An idea for {{store}}",
  body: `Hi {{contact}},

I came across {{store}} ({{link}}) and thought of something that could suit it.

I make Discount Widgets, a Shopify app for tiered discounts. You set the spend goals, and a small animated widget shows shoppers how much more they need to add to unlock the next discount.

There is a free plan, and you can try the widgets here: {{app}}

Would you like me to show you how it could look on your store?

If this isn't for you, just let me know and I won't write again.`,
};

export function fillMessage(m: Message, c: Pick<Customer, "name" | "url" | "contactName">, appUrl: string): Message {
  const values: Record<string, string> = {
    store: c.name || hostOf(c.url),
    link: c.url,
    contact: c.contactName || "there",
    app: appUrl,
  };
  const fill = (s: string) => s.replace(/\{\{\s*(\w+)\s*\}\}/g, (all, key: string) => values[key.toLowerCase()] ?? all);
  return { subject: fill(m.subject), body: fill(m.body) };
}

/** Things worth fixing before a filled message is sent. */
export function messageProblems(m: Message): string[] {
  const text = `${m.subject}\n${m.body}`;
  const problems: string[] = [];
  const left = text.match(/\{\{.*?\}\}/g);
  if (left) problems.push(`Not filled in: ${[...new Set(left)].join(", ")}`);
  if (/https?:\/\/localhost/.test(text)) problems.push("The app link points to localhost. Set NEXT_PUBLIC_SITE_URL to your real address.");
  return problems;
}
