import type { Metadata } from "next";
import { GenericMessage } from "@/components/admin/GenericMessage";
import { requireAdmin } from "@/lib/crm/auth";
import { getGenericMessage, listCustomers, storageReady } from "@/lib/crm/store";
import { SHOPIFY_APP_URL, SITE_URL } from "@/lib/site";

export const metadata: Metadata = { title: "Generic message" };

// Always fresh from the database, so there is nothing to show ahead of time.
export const instant = false;

export default async function MessagePage() {
  await requireAdmin();
  if (!storageReady()) return null; // the layout explains
  const [message, customers] = await Promise.all([getGenericMessage(), listCustomers()]);
  return (
    <>
      <header className="ad-head">
        <h1>Generic message</h1>
        <p>The starting point for every store. Changes here reach all stores whose message you have not edited or sent.</p>
      </header>
      <GenericMessage
        saved={message}
        stores={customers.map(({ id, name, url, contactName }) => ({ id, name, url, contactName }))}
        appUrl={SHOPIFY_APP_URL || SITE_URL}
      />
    </>
  );
}
