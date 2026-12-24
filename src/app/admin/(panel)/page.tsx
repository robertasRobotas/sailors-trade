import type { Metadata } from "next";
import { AddStores } from "@/components/admin/AddStores";
import { CustomerList } from "@/components/admin/CustomerList";
import { requireAdmin } from "@/lib/crm/auth";
import { listCustomers, storageReady } from "@/lib/crm/store";

export const metadata: Metadata = { title: "Customers" };
// Adding many stores at once reads many websites.
export const maxDuration = 60;

// Always fresh from the database, so there is nothing to show ahead of time.
export const instant = false;

export default async function CustomersPage() {
  await requireAdmin();
  if (!storageReady()) return null; // the layout explains
  const customers = await listCustomers();
  return (
    <>
      <header className="ad-head">
        <h1>Customers</h1>
        <p>Stores you could offer Discount Widgets to. Open one to correct its details and write its message.</p>
      </header>
      <AddStores />
      <CustomerList customers={customers} />
    </>
  );
}
