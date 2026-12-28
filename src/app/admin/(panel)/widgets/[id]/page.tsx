import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WidgetDemo } from "@/components/admin/WidgetDemo";
import { requireAdmin } from "@/lib/crm/auth";
import { getAppWidget } from "@/lib/appWidgets";

export const metadata: Metadata = { title: "Widget" };

// Behind sign-in like the rest of the panel, so there is nothing to show ahead of time.
export const instant = false;

export default async function WidgetPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const widget = getAppWidget((await params).id);
  if (!widget) notFound();
  return (
    <>
      <Link href="/admin/widgets" className="ad-back">
        All widgets
      </Link>
      <header className="ad-head">
        <h1>{widget.name}</h1>
      </header>
      <WidgetDemo key={widget.id} widget={widget} />
    </>
  );
}
