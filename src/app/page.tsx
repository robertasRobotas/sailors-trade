import Link from "next/link";
import Demo from "@/components/landing/Demo";
import HeroArt from "@/components/landing/HeroArt";
import { SiteFooter, SiteHeader, installLinkProps } from "@/components/landing/SiteChrome";
import WidgetFrame from "@/components/landing/WidgetFrame";
import BestsellerShowcase from "@/components/landing/BestsellerShowcase";
import { CATEGORIES, FAQ, categoryPath } from "@/lib/catalog";
import { SHOPIFY_APP_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, absoluteUrl, jsonLd } from "@/lib/site";

const RULES = [
  {
    title: "A reward pop at every tier",
    text: "Each new percent lands with its own moment: the candy drops, the facet flashes, the puck flies. Shoppers feel the win the second it happens.",
  },
  {
    title: "Confetti at the top tier",
    text: "Reaching your best discount gets a full celebration, so the biggest orders feel like the best ones.",
  },
  {
    title: "The next goal is always on screen",
    text: "The widget shows exactly how much more unlocks the next percent, so shoppers never have to look it up.",
  },
  {
    title: "Colors that heat up",
    text: "Blue at the first tier, red at the last. The widget warms up as the cart grows.",
  },
];

const STEPS = [
  { title: "Set your tiers", text: "Keep the spend tiers you already run, like $1,000 for 1% up to $7,000 for 7%." },
  { title: "Pick a widget", text: "Choose a mechanic that fits your store: a coffee shop brews, a pet shop fills the bowl." },
  { title: "Watch carts grow", text: "Shoppers see the next reward one step away and add that extra item to reach it." },
];

const TIERS = [1, 2, 3, 4, 5, 6, 7];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: absoluteUrl("/icon.svg"),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#app`,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      url: SITE_URL,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Shopify app",
      operatingSystem: "Shopify",
      featureList: [
        "Tiered spend discounts shown as an animated cart widget",
        "Shows the amount left to the next discount tier",
        "Reward animation at every tier and confetti at the top tier",
        ...CATEGORIES.map((c) => `Custom widgets for ${c.slug === "any-store" ? "any store (generic)" : c.name.toLowerCase()}`),
      ],
      publisher: { "@id": `${SITE_URL}/#organization` },
      ...(SHOPIFY_APP_URL ? { installUrl: SHOPIFY_APP_URL, sameAs: [SHOPIFY_APP_URL] } : {}),
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function Home() {
  return (
    <div style={{ background: "#FFF8EE", color: "#1B1530", fontFamily: "'DM Sans', system-ui, sans-serif", overflow: "hidden" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
      <SiteHeader />
      <main>
        <section className="lp-wrap lp-hero">
          <div className="lp-hero-copy">
            <h1 className="lp-h1">
              Make your discount tiers <span className="lp-heat-text">fun to chase.</span>
            </h1>
            <p className="lp-lede">
              A Shopify app that turns your spend tiers into an animated cart widget. Shoppers watch a reward grow as the cart fills, and the next percent off is always one step away.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 20 }}>
              <a {...installLinkProps} className="lp-cta">Add to Shopify</a>
              <a href="#demo" style={{ fontWeight: 700, fontSize: 16 }}>Try the live demo</a>
            </div>
          </div>
          <HeroArt />
        </section>

        <Demo />

        <section aria-labelledby="compare-title" className="lp-wrap" style={{ paddingTop: 88, display: "flex", flexDirection: "column", gap: 32 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <h2 id="compare-title" className="lp-h2">The same seven tiers, shown two ways.</h2>
            <p className="lp-body" style={{ fontSize: 18, maxWidth: 680 }}>
              A table tells shoppers the rules. The widget sits in the cart and shows how much more unlocks the next percent.
            </p>
          </div>
          <div className="lp-compare">
            <figure>
              <div className="lp-compare-stage" style={{ background: "#F3ECDF" }}>
                <table className="lp-tier-table">
                  <thead>
                    <tr>
                      <th scope="col">Order total</th>
                      <th scope="col">Discount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TIERS.map((t) => (
                      <tr key={t}>
                        <td>${t},000 or more</td>
                        <td>{t}% off</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <figcaption>As a table on a policy page</figcaption>
            </figure>
            <figure>
              <div className="lp-compare-stage" style={{ background: "#1B1530" }}>
                <WidgetFrame name="Marble" scale={1.2} />
              </div>
              <figcaption>As a widget in the cart, with example tiers</figcaption>
            </figure>
          </div>
        </section>

        <section aria-labelledby="categories-title" className="lp-wrap" style={{ paddingTop: 104, display: "flex", flexDirection: "column", gap: 32 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <h2 id="categories-title" className="lp-h2">Custom widgets for 10 store categories, plus generic ones.</h2>
            <p className="lp-body" style={{ fontSize: 18, maxWidth: 720 }}>
              Each widget acts out what you sell: cookies dunk, flowers turn to the sun, a watch starts to glow. Every one comes as a full card and a small bubble that sits in the corner until the shopper opens it.
            </p>
          </div>
          <BestsellerShowcase />
          <nav aria-label="Widget categories" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 15, fontWeight: 700, marginRight: 4 }}>More widgets by category:</span>
            {CATEGORIES.map((c) => (
              <Link key={c.slug} href={categoryPath(c)} className="lp-pill">
                {c.slug === "any-store" ? "Any store" : c.name}
              </Link>
            ))}
          </nav>
        </section>

        <section aria-labelledby="rules-title" className="lp-wrap" style={{ paddingTop: 112, display: "flex", flexDirection: "column", gap: 48 }}>
          <div className="lp-rules">
            <h2 id="rules-title" className="lp-h2">Every widget follows the same four rules.</h2>
            <ul className="lp-rules-list">
              {RULES.map((r) => (
                <li key={r.title}>
                  <h3 className="lp-h3">{r.title}</h3>
                  <p className="lp-body">{r.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="lp-heat-scale">
            <div />
            <div>
              <span>$1,000 · 1%</span>
              <span>$4,000 · 4%</span>
              <span>$7,000 · 7%</span>
            </div>
          </div>
        </section>

        <section id="how" aria-labelledby="how-title" className="lp-wrap" style={{ paddingTop: 96, paddingBottom: 96 }}>
          <div className="lp-steps-panel">
            <h2 id="how-title" className="lp-h2">Live in three steps.</h2>
            <ol className="lp-steps">
              {STEPS.map((s) => (
                <li key={s.title}>
                  <h3 className="lp-h3">{s.title}</h3>
                  <p className="lp-body">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="faq-title" className="lp-wrap lp-faq" style={{ paddingBottom: 96 }}>
          <h2 id="faq-title" className="lp-h2">Questions merchants ask.</h2>
          <div className="lp-faq-list">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p className="lp-body">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="install" className="lp-band" style={{ background: "var(--heat)", paddingTop: 72, paddingBottom: 72 }}>
          <div className="lp-close" style={{ maxWidth: 1136, margin: "0 auto" }}>
            <div style={{ flex: "1 1 460px", minWidth: 0, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18, color: "#FFFFFF" }}>
              <h2>Ring the bell on bigger orders.</h2>
              <p style={{ margin: 0, fontSize: 18, lineHeight: 1.5, maxWidth: 480 }}>
                Install in a few clicks, keep your tiers, and pick a widget that looks like your store.
              </p>
              <a {...installLinkProps} className="lp-cta" style={{ background: "#FFFFFF", color: "#1B1530" }}>Add to Shopify</a>
            </div>
            <div style={{ flex: "none", filter: "drop-shadow(0 20px 30px rgba(27,21,48,0.3))" }}>
              <WidgetFrame name="Striker" scale={1.2} />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
