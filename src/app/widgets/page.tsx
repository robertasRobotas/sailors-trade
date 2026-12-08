import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/landing/SiteChrome";
import WidgetFrame from "@/components/landing/WidgetFrame";
import { CATEGORIES, WIDGET_INFO, categoryPath } from "@/lib/catalog";
import { SITE_NAME, absoluteUrl, jsonLd } from "@/lib/site";

const display = "'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif";
const TITLE = "Tiered Discount Widgets for Every Shopify Store Category";
const DESCRIPTION =
  "Browse animated tiered discount widgets for Shopify by store category: clothing, home & garden, beauty & fitness, food & drink, health, people & society, sports, arts, pets, toys, plus generic designs for any store.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | ${SITE_NAME}` },
  description: DESCRIPTION,
  alternates: { canonical: "/widgets" },
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US", url: "/widgets", title: TITLE, description: DESCRIPTION },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
    { "@type": "ListItem", position: 2, name: "Widgets", item: absoluteUrl("/widgets") },
  ],
};

export default function WidgetsIndex() {
  return (
    <div style={{ background: "#FFF8EE", color: "#1B1530", fontFamily: "'DM Sans', system-ui, sans-serif", overflow: "hidden" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
      <SiteHeader />
      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 32px 88px", display: "flex", flexDirection: "column", gap: 40 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <h1 style={{ margin: 0, fontFamily: display, fontSize: 56, lineHeight: 1.02, fontWeight: 800, letterSpacing: "-1.4px", maxWidth: 900 }}>
            Tiered discount widgets for every kind of Shopify store
          </h1>
          <p style={{ margin: 0, fontSize: 19, lineHeight: 1.55, color: "#4A4360", maxWidth: 760 }}>
            Pick the category closest to what you sell. Each one has widgets with their own mechanic, and the generic designs fit any catalog. Every widget shows the discount unlocked so far and how much more reaches the next tier.
          </p>
        </div>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 20 }}>
          {CATEGORIES.map((c) => (
            <li key={c.slug} style={{ background: "#FFFFFF", border: "1.5px solid #E9E1D3", borderRadius: 18, padding: 24, display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ alignSelf: "center", background: "#1B1530", borderRadius: 16, padding: 16 }}>
                <WidgetFrame name={c.widgets[0]} scale={0.9} />
              </div>
              <h2 style={{ margin: 0, fontFamily: display, fontSize: 24, fontWeight: 800 }}>
                <Link href={categoryPath(c)} style={{ textDecoration: "none" }}>
                  {c.slug === "any-store" ? "Any store (generic)" : c.name}
                </Link>
              </h2>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: "#4A4360" }}>
                {c.widgets.map((w) => WIDGET_INFO[w].name).join(", ")}
              </p>
              <Link href={categoryPath(c)} style={{ fontWeight: 700, fontSize: 15, marginTop: "auto" }}>
                See {c.widgets.length === 1 ? "the widget" : `all ${c.widgets.length} widgets`}
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </div>
  );
}
