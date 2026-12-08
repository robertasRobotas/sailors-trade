import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import Demo from "@/components/landing/Demo";
import { SiteFooter, SiteHeader, installLinkProps } from "@/components/landing/SiteChrome";
import WidgetFrame from "@/components/landing/WidgetFrame";
import { CATEGORIES, FAQ, categoryPath } from "@/lib/catalog";
import { SHOPIFY_APP_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, absoluteUrl, jsonLd } from "@/lib/site";

const display = "'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif";
const heat = "linear-gradient(90deg, #4A8CFF 0%, #9660F0 35%, #F0508A 65%, #F05032 85%, #E22E22 100%)";

const container: CSSProperties = { maxWidth: 1200, margin: "0 auto" };
const h2: CSSProperties = { margin: 0, fontFamily: display, fontSize: 44, lineHeight: 1.05, fontWeight: 800, letterSpacing: "-1px" };
const card: CSSProperties = { background: "#FFFFFF", border: "1.5px solid #E9E1D3", borderRadius: 18, padding: 24, display: "flex", flexDirection: "column", gap: 10 };
const body: CSSProperties = { margin: 0, fontSize: 15, lineHeight: 1.55, color: "#4A4360" };
const ctaDark: CSSProperties = {
  display: "inline-flex", alignItems: "center", justifyContent: "center", height: 52, padding: "0 26px", borderRadius: 26,
  background: "#1B1530", color: "#FFF8EE", fontWeight: 700, fontSize: 16, textDecoration: "none",
};
const placeholder: CSSProperties = { border: "2px dashed #C9BFAE", borderRadius: 18, padding: 24, display: "flex", flexDirection: "column", gap: 6, background: "#FBF6EC" };

const Icon = ({ children }: { children: ReactNode }) => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#1B1530" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const RULES = [
  {
    icon: <path d="M12 3 L14.2 8.6 L20 9.2 L15.6 13 L17 18.8 L12 15.8 L7 18.8 L8.4 13 L4 9.2 L9.8 8.6 Z" />,
    title: "A reward pop at every tier",
    text: "Each new percent lands with its own moment: the candy drops, the facet flashes, the puck flies. Shoppers feel the win the second it happens.",
  },
  {
    icon: (
      <>
        <path d="M4 20 L9 7 L17 15 Z" />
        <path d="M14 4 v2 M19 6 l-1.5 1.5 M20 11 h-2 M11 3 l0.5 1.8" />
      </>
    ),
    title: "Confetti at the top tier",
    text: "Reaching your best discount gets a full celebration, so the biggest orders feel like the best ones.",
  },
  {
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="12" cy="12" r="0.8" fill="#1B1530" />
      </>
    ),
    title: "The next goal is always on screen",
    text: "The widget shows exactly how much more unlocks the next percent. One clear number beats a hidden table in the footer.",
  },
  {
    icon: (
      <>
        <path d="M12 4 v10" />
        <circle cx="12" cy="17" r="3" />
        <path d="M9.5 14.5 V5 a2.5 2.5 0 0 1 5 0 V14.5" />
      </>
    ),
    title: "Colors that heat up",
    text: "Blue at the first tier, red at the last. The cart literally warms up as it grows.",
  },
];

const STEPS = [
  { title: "Set your tiers", text: "Keep the spend tiers you already run, like $1,000 for 1% up to $7,000 for 7%." },
  { title: "Pick a widget", text: "Choose a mechanic that fits your store: a coffee shop brews, a pet shop fills the bowl." },
  { title: "Watch carts grow", text: "Shoppers see the next reward one step away and add that extra item to reach it." },
];

const STATS = [
  { value: "[X%]", label: "[Average order value lift, from your data]" },
  { value: "[X]", label: "[Stores using Discount Widgets]" },
  { value: "[X.X ★]", label: "[Shopify App Store rating]" },
];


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

      <section style={{ ...container, padding: "48px 32px 72px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: 48 }}>
        <div style={{ flex: "1 1 440px", minWidth: 0, display: "flex", flexDirection: "column", gap: 22 }}>
          <span style={{ alignSelf: "flex-start", padding: "7px 14px", borderRadius: 16, background: "#FFFFFF", border: "1.5px solid #E9E1D3", fontSize: 13, fontWeight: 700, letterSpacing: "0.4px" }}>
            Tiered discounts for Shopify, made into a game
          </span>
          <h1 className="lp-h1" style={{ margin: 0, fontFamily: display, fontSize: 68, lineHeight: 0.98, fontWeight: 800, letterSpacing: "-1.5px" }}>
            Make your discount tiers{" "}
            <span style={{ background: heat, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>fun to chase.</span>
          </h1>
          <p style={{ margin: 0, fontSize: 19, lineHeight: 1.55, color: "#4A4360", maxWidth: 520 }}>
            You set the spend tiers. Shoppers watch their reward grow as the cart fills: a candy drops, a gem gets polished, a bell rings. The next percent is always one step away, so carts grow and your average order value goes up.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 20 }}>
            <a {...installLinkProps} style={ctaDark}>Add to Shopify</a>
            <a href="#demo" style={{ fontWeight: 700, fontSize: 16 }}>Try the live demo</a>
          </div>
        </div>
        <div className="lp-hero-art">
          <div className="lp-hero-art-inner" style={{ position: "absolute", inset: 0 }}>
            <div style={{ position: "absolute", left: "50%", top: "50%", width: 460, height: 460, margin: "-230px 0 0 -230px", borderRadius: 230, background: heat, opacity: 0.16 }} />
            <div style={{ position: "absolute", left: 0, top: 70, transform: "rotate(-6deg)" }}>
              <WidgetFrame name="XP" />
            </div>
            <div style={{ position: "absolute", right: 0, top: 90, transform: "rotate(6deg)" }}>
              <WidgetFrame name="Gem" />
            </div>
            <div style={{ position: "absolute", left: "50%", top: 10, marginLeft: -150, filter: "drop-shadow(0 20px 30px rgba(27,21,48,0.25))" }}>
              <WidgetFrame name="Candy" scale={1.25} />
            </div>
          </div>
        </div>
      </section>

      <Demo />

      <section aria-labelledby="categories-title" style={{ ...container, padding: "88px 32px 0", display: "flex", flexDirection: "column", gap: 32 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <h2 id="categories-title" style={h2}>Custom widgets for 10 store categories, plus generic ones.</h2>
          <p style={{ ...body, fontSize: 18, maxWidth: 720 }}>
            Each category gets its own mechanic that matches what you sell. If your store doesn&apos;t fit a niche, the generic designs work with any catalog.
          </p>
        </div>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
          {CATEGORIES.map((c) => (
            <li key={c.slug}>
              <Link href={categoryPath(c)} className="lp-card-link" style={{ ...card, height: "100%", textDecoration: "none", color: "#1B1530" }}>
                <h3 style={{ margin: 0, fontFamily: display, fontSize: 20, lineHeight: 1.2, fontWeight: 700 }}>{c.slug === "any-store" ? "Any store (generic)" : c.name}</h3>
                <p style={body}>{c.storeTypes.slice(0, 3).map((t, i) => (i ? t.toLowerCase() : t)).join(", ")}</p>
                <span style={{ fontSize: 14, fontWeight: 700 }}>
                  {c.widgets.length} {c.widgets.length === 1 ? "widget" : "widgets"} →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section style={{ ...container, padding: "88px 32px 40px", display: "flex", flexDirection: "column", gap: 32 }}>
        <h2 style={{ ...h2, maxWidth: 960 }}>Every widget follows the same four rules.</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
          {RULES.map((r) => (
            <div key={r.title} style={card}>
              <Icon>{r.icon}</Icon>
              <h3 style={{ margin: 0, fontFamily: display, fontSize: 21, lineHeight: 1.2, fontWeight: 700 }}>{r.title}</h3>
              <p style={body}>{r.text}</p>
            </div>
          ))}
        </div>
        <div style={{ height: 14, borderRadius: 7, background: heat }} />
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 700, color: "#4A4360", marginTop: -22 }}>
          <span>$1,000 · 1%</span>
          <span>$4,000 · 4%</span>
          <span>$7,000 · 7%</span>
        </div>
      </section>

      <section id="how" style={{ ...container, padding: "72px 32px", display: "flex", flexDirection: "column", gap: 32 }}>
        <h2 style={h2}>Live in three steps.</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
          {STEPS.map((s, i) => (
            <div key={s.title} style={card}>
              <span style={{ width: 40, height: 40, borderRadius: 20, background: "#1B1530", color: "#FFF8EE", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: display, fontWeight: 800, fontSize: 18 }}>
                {i + 1}
              </span>
              <h3 style={{ margin: 0, fontFamily: display, fontSize: 22, fontWeight: 700 }}>{s.title}</h3>
              <p style={body}>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Placeholders from the design: fill with real figures and a real merchant quote. */}
      <section style={{ ...container, padding: "24px 32px 88px", display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
          {STATS.map((s) => (
            <div key={s.label} style={placeholder}>
              <span style={{ fontFamily: display, fontSize: 40, fontWeight: 800, color: "#9A8F7C" }}>{s.value}</span>
              <span style={{ fontSize: 15, color: "#6B6357" }}>{s.label}</span>
            </div>
          ))}
        </div>
        <div style={{ ...placeholder, padding: 32 }}>
          <span style={{ fontFamily: display, fontSize: 26, lineHeight: 1.3, fontWeight: 600, color: "#9A8F7C" }}>
            “[A short quote from a merchant about bigger orders after adding the widget.]”
          </span>
          <span style={{ fontSize: 15, color: "#6B6357" }}>[Merchant name, store name]</span>
        </div>
      </section>

      <section aria-labelledby="faq-title" style={{ ...container, padding: "0 32px 88px", display: "flex", flexDirection: "column", gap: 24 }}>
        <h2 id="faq-title" style={h2}>Questions merchants ask.</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {FAQ.map((f) => (
            <details key={f.q} style={{ ...card, gap: 0 }}>
              <summary style={{ cursor: "pointer", fontFamily: display, fontSize: 20, fontWeight: 700 }}>{f.q}</summary>
              <p style={{ ...body, marginTop: 10 }}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="install" style={{ background: heat, padding: "72px 32px" }}>
        <div style={{ ...container, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 40 }}>
          <div style={{ flex: "1 1 460px", minWidth: 0, display: "flex", flexDirection: "column", gap: 18, color: "#FFFFFF" }}>
            <h2 style={{ margin: 0, fontFamily: display, fontSize: 56, lineHeight: 1, fontWeight: 800, letterSpacing: "-1.2px" }}>Ring the bell on bigger orders.</h2>
            <p style={{ margin: 0, fontSize: 18, lineHeight: 1.5, maxWidth: 480 }}>
              Install in a few clicks, keep your tiers, and pick a widget that looks like your store. [YOUR PRICE]
            </p>
            <a {...installLinkProps} style={{ ...ctaDark, alignSelf: "flex-start", background: "#FFFFFF", color: "#1B1530" }}>Add to Shopify</a>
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
