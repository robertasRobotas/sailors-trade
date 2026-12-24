import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CustomerActions } from "@/components/admin/CustomerActions";
import { DetailsForm } from "@/components/admin/DetailsForm";
import { MessageComposer } from "@/components/admin/MessageComposer";
import { Notes } from "@/components/admin/Notes";
import { StoreImage } from "@/components/admin/StoreImage";
import { requireAdmin } from "@/lib/crm/auth";
import { getCustomer, getGenericMessage, storageReady } from "@/lib/crm/store";
import { fillMessage, hostOf } from "@/lib/crm/types";
import { SHOPIFY_APP_URL, SITE_URL } from "@/lib/site";

export const metadata: Metadata = { title: "Customer" };
export const maxDuration = 60;

// Always fresh from the database, so there is nothing to show ahead of time.
export const instant = false;

export default async function CustomerPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  if (!storageReady()) return null; // the layout explains
  const { id } = await params;
  const [customer, generic] = await Promise.all([getCustomer(id), getGenericMessage()]);
  if (!customer) notFound();
  const filled = fillMessage(generic, customer, SHOPIFY_APP_URL || SITE_URL);

  return (
    <>
      <Link href="/admin" className="ad-back">
        All customers
      </Link>
      <header className="ad-customer-head">
        <StoreImage src={customer.image} name={customer.name} />
        <div>
          <h1>{customer.name}</h1>
          <a href={customer.url} target="_blank" rel="noreferrer">
            {hostOf(customer.url)}
          </a>
          {customer.isShopify === false && <p className="ad-warn">Does not look like a Shopify store</p>}
        </div>
        <CustomerActions id={customer.id} status={customer.status} />
      </header>
      <div className="ad-columns">
        <MessageComposer
          key={customer.id}
          id={customer.id}
          email={customer.email}
          contactPage={customer.contactPage}
          saved={customer.message}
          generic={filled}
          sentAt={customer.sentAt}
        />
        <div className="ad-stack">
          <Notes key={customer.id} id={customer.id} saved={customer.notes} />
          <DetailsForm customer={customer} />
        </div>
      </div>
    </>
  );
}
