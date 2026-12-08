import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { CategoryDemo } from "@/components/landing/CartDemo";
import { SiteFooter, SiteHeader, heatGradient, installLinkProps } from "@/components/landing/SiteChrome";
import { CATEGORIES, WIDGET_INFO, categoryPath, getCategory } from "@/lib/catalog";
import { SITE_NAME, SITE_URL, absoluteUrl, jsonLd } from "@/lib/site";

const display = "'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif";
const container: CSSProperties = { maxWidth: 1200, margin: "0 auto" };
const h2: CSSProperties = { margin: 0, fontFamily: display, fontSize: 40, lineHeight: 1.05, fontWeight: 800, letterSpacing: "-1px" };
const card: CSSProperties = { background: "#FFFFFF", border: "1.5px solid #E9E1D3", borderRadius: 18, padding: 24, display: "flex", flexDirection: "column", gap: 8 };
const body: CSSProperties = { margin: 0, fontSize: 16, lineHeight: 1.6, color: "#4A4360" };

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/widgets/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) return {};
  return {
    title: { absolute: `${c.metaTitle} | ${SITE_NAME}` },
    description: c.metaDescription,
    alternates: { canonical: categoryPath(c) },
    openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US", url: categoryPath(c), title: c.metaTitle, description: c.metaDescription },
    twitter: { card: "summary_large_image", title: c.metaTitle, description: c.metaDescription },
  };
}

export default async function CategoryPage({ params }: PageProps<"/widgets/[slug]">) {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) notFound();

  const others = CATEGORIES.filter((o) => o.slug !== c.slug);
  const label = c.slug === "any-store" ? "Any store" : c.name;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Widgets", item: absoluteUrl("/widgets") },
          { "@type": "ListItem", position: 3, name: label, item: absoluteUrl(categoryPath(c)) },
        ],
      },
      {
        "@type": "CollectionPage",
        name: c.h1,
        description: c.metaDescription,
        url: absoluteUrl(categoryPath(c)),
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#app` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: c.widgets.length,
          itemListElement: c.widgets.map((w, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: `${WIDGET_INFO[w].name} discount widget`,
            description: WIDGET_INFO[w].description,
          })),
        },
      },
    ],
  };

  return (
    <div style={{ background: "#FFF8EE", color: "#1B1530", fontFamily: "'DM Sans', system-ui, sans-serif", overflow: "hidden" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
      <SiteHeader />
      <main>
        <section style={{ ...container, padding: "24px 32px 56px", display: "flex", flexDirection: "column", gap: 20 }}>
          <nav aria-label="Breadcrumb" style={{ fontSize: 14, color: "#4A4360" }}>
            <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 8 }}>
              <li><Link href="/">Home</Link> /</li>
              <li><Link href="/widgets">Widgets</Link> /</li>
              <li aria-current="page">{label}</li>
            </ol>
          </nav>
          <h1 style={{ margin: 0, fontFamily: display, fontSize: 56, lineHeight: 1.02, fontWeight: 800, letterSpacing: "-1.4px", maxWidth: 900 }}>{c.h1}</h1>
          <p style={{ ...body, fontSize: 19, maxWidth: 760 }}>{c.intro}</p>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 20 }}>
            <a {...installLinkProps} style={{ display: "inline-flex", alignItems: "center", height: 52, padding: "0 26px", borderRadius: 26, background: "#1B1530", color: "#FFF8EE", fontWeight: 700, fontSize: 16, textDecoration: "none" }}>
              Add to Shopify
            </a>
            <a href="#demo" style={{ fontWeight: 700, fontSize: 16 }}>Try the live demo</a>
          </div>
        </section>

        <section id="demo" aria-labelledby="demo-title" style={{ background: "#1B1530", color: "#FFF8EE", padding: "64px 32px" }}>
          <div style={{ ...container, display: "flex", flexDirection: "column", gap: 28 }}>
            <h2 id="demo-title" style={{ ...h2, textAlign: "center" }}>
              {c.widgets.length === 1 ? "See it react to the cart" : `${c.widgets.length} widgets, one cart`}
            </h2>
            <CategoryDemo names={c.widgets} />
          </div>
        </section>

        <section aria-labelledby="list-title" style={{ ...container, padding: "72px 32px 24px", display: "flex", flexDirection: "column", gap: 24 }}>
          <h2 id="list-title" style={h2}>{c.widgets.length === 1 ? "The widget" : "The widgets"}</h2>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
            {c.widgets.map((w) => (
              <li key={w} style={card}>
                <h3 style={{ margin: 0, fontFamily: display, fontSize: 21, fontWeight: 700 }}>{WIDGET_INFO[w].name}</h3>
                <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.4px", textTransform: "uppercase", color: "#6B6357" }}>{WIDGET_INFO[w].tagline}</span>
                <p style={{ ...body, fontSize: 15 }}>{WIDGET_INFO[w].description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="why-title" style={{ ...container, padding: "48px 32px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 32 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h2 id="why-title" style={h2}>Why tiered discounts lift AOV here</h2>
            <p style={body}>{c.why}</p>
            <p style={body}>
              You set the spend tiers, for example 1% off at $1,000 up to 7% off at $7,000. The widget always shows how much more unlocks the next percent, pops at every new tier and celebrates with confetti at the top.
            </p>
          </div>
          <div style={{ ...card, alignSelf: "start" }}>
            <h3 style={{ margin: 0, fontFamily: display, fontSize: 21, fontWeight: 700 }}>Made for stores like</h3>
            <ul style={{ margin: 0, paddingLeft: 20, ...body, fontSize: 15 }}>
              {c.storeTypes.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="more-title" style={{ ...container, padding: "24px 32px 72px", display: "flex", flexDirection: "column", gap: 20 }}>
          <h2 id="more-title" style={{ ...h2, fontSize: 32 }}>Widgets for other store categories</h2>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 10 }}>
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={categoryPath(o)} style={{ display: "inline-flex", alignItems: "center", height: 40, padding: "0 16px", borderRadius: 20, border: "1.5px solid #E9E1D3", background: "#FFFFFF", fontWeight: 700, fontSize: 14, textDecoration: "none" }}>
                  {o.short}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section style={{ background: heatGradient, padding: "64px 32px" }}>
          <div style={{ ...container, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24, color: "#FFFFFF" }}>
            <h2 style={{ ...h2, fontSize: 44 }}>Make your discount tiers fun to chase.</h2>
            <a {...installLinkProps} style={{ display: "inline-flex", alignItems: "center", height: 52, padding: "0 26px", borderRadius: 26, background: "#FFFFFF", color: "#1B1530", fontWeight: 700, fontSize: 16, textDecoration: "none" }}>
              Add to Shopify
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
