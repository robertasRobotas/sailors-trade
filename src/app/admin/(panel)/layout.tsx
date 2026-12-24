import { Suspense } from "react";
import { Sidebar } from "@/components/admin/Sidebar";
import { requireAdmin } from "@/lib/crm/auth";
import { listCustomers, storageReady } from "@/lib/crm/store";

// Always fresh from the database, so there is nothing to show ahead of time.
export const instant = false;

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<p className="ad-loading">Loading…</p>}>
      <Panel>{children}</Panel>
    </Suspense>
  );
}

async function Panel({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  if (!storageReady()) {
    return (
      <main className="ad-login">
        <div className="ad-card">
          <h1>Database missing</h1>
          <p>Set MONGODB_URI on the server and deploy again. The customer list is kept there.</p>
        </div>
      </main>
    );
  }
  const waiting = (await listCustomers()).filter((c) => c.status === "new").length;
  return (
    <div className="ad-shell">
      <Sidebar waiting={waiting} />
      <main className="ad-main">
        <Suspense fallback={<p className="ad-loading">Loading…</p>}>{children}</Suspense>
      </main>
    </div>
  );
}
