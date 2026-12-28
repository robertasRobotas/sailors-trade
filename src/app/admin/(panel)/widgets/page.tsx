import type { Metadata } from "next";
import Link from "next/link";
import WidgetPreview from "@/components/app/AppWidget";
import { requireAdmin } from "@/lib/crm/auth";
import { APP_TAGS, APP_WIDGETS, SAMPLE_TIERS } from "@/lib/appWidgets";

export const metadata: Metadata = { title: "Widgets" };

// Behind sign-in like the rest of the panel, so there is nothing to show ahead of time.
export const instant = false;

const tagLabel = (id: string) => APP_TAGS.find((t) => t.id === id)?.label ?? id;

export default async function WidgetsPage() {
  await requireAdmin();
  return (
    <>
      <header className="ad-head">
        <h1>Widgets</h1>
        <p>Open a widget to copy a script that shows it on any store. It reacts when you add to cart, and can record a video.</p>
      </header>
      <ul className="ad-grid">
        {APP_WIDGETS.map((w) => (
          <li key={w.id} className="ad-store">
            <WidgetPreview widgetId={w.id} tiers={SAMPLE_TIERS} cart={110} fitHeight={260} radius={0} lazy title={`${w.name} preview`} />
            <div className="ad-store-body">
              <h2>
                <Link href={`/admin/widgets/${w.id}`}>{w.name}</Link>
              </h2>
              <p className="ad-muted">{w.tags.map(tagLabel).join(", ") || "Any store"}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
