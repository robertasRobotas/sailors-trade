import Link from "next/link";
import { HomeFooter } from "@/components/home/HomeFooter";
import { CartSlider, ClimbingGallery, InstallButton, LiveWidget, TierEditor, TierProvider } from "@/components/home/HomeSections";
import { APP_TAGS } from "@/lib/appWidgets";
import { siteFont } from "@/lib/font";
import { SHOPIFY_APP_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, absoluteUrl, jsonLd } from "@/lib/site";
import "./home.css";

const HERO = ["bf-thermo", "ps-balloons", "hg-stake", "fd-thermo", "pa-thermo"];

const GALLERY = [
  { id: "cl-fit", name: "The perfect fit", store: "Clothing" },
  { id: "bs-cof-pour", name: "Coffee pour", store: "Food & drink" },
  { id: "bf-polish", name: "Nail polish", store: "Beauty" },
  { id: "pa-hamster", name: "Hamster wheel", store: "Pets" },
  { id: "th-kite", name: "Kite", store: "Toys & hobbies" },
  { id: "wh-flex", name: "Bicep", store: "Fitness" },
  { id: "ps-handshake", name: "Seal the deal", store: "People & society" },
  { id: "gn-coaster", name: "Rollercoaster", store: "Any store" },
];

const BADGES = ["gn-balloon", "gn-honey", "fd-thermo", "cl-shades", "pa-thermo", "ps-balloons"];

const STEPS = [
  { title: "Add your tiers", text: "A spend goal, and the discount shoppers get for reaching it." },
  { title: "Pick a widget", text: "Choose one that fits what you sell and check it in the live preview." },
  { title: "Turn on the app embed", text: "One switch in your theme editor. No code." },
];

const PLANS: { name: string; price: string; per?: string; note: string; features: string[]; widgets: { id: string; theme?: "light" | "dark" }[] }[] = [
  {
    name: "Free",
    price: "$0",
    note: "Everything you need to start.",
    features: ["The Basic widget, in white or black", "All 7 discount tiers"],
    widgets: [
      { id: "thermomeeter-default", theme: "light" },
      { id: "thermomeeter-default", theme: "dark" },
    ],
  },
  {
    name: "Pro",
    price: "$9.99",
    per: "a month",
    note: "Or $99 a year, which saves you 17%.",
    features: ["Every animated, illustrated widget", "Every category design", "Custom colors"],
    widgets: [{ id: "gn-crayon" }, { id: "hg-tomato" }],
  },
];

const FAQ = [
  { q: "How does the discount work?", a: "You choose the spend goals and the discount for each one. When a cart reaches a goal, Shopify applies that discount at checkout automatically." },
  { q: "Where does the widget appear?", a: "In the corner of your store, on top of the page. Shoppers can close it, and it folds into a small badge." },
  { q: "Is it compatible with my theme?", a: "It works with Online Store 2.0 themes and most legacy themes. The widget is enabled per theme, so if you publish a new theme, enable it there too." },
  { q: "Does it support multiple currencies?", a: "Yes. It uses the store’s active currency automatically." },
  { q: "Does the app modify my theme or checkout?", a: "No. The app uses Shopify Theme App Extensions and Discount Functions, so no theme files are edited, and everything is removed when you uninstall." },
  { q: "Is there a free widget?", a: "Yes. The Basic widget is free, in white or black, with all 7 discount tiers." },
  { q: "Do you offer support?", a: "Yes. Write to support@sailorstrade.com. We usually reply within 24 hours." },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: absoluteUrl("/icon.png"),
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
        "Animated widget designs",
        ...APP_TAGS.map((t) => `Widgets for ${t.label.toLowerCase()} stores`),
      ],
      offers: [
        { "@type": "Offer", name: "Free", price: "0", priceCurrency: "USD" },
        { "@type": "Offer", name: "Pro, monthly", price: "9.99", priceCurrency: "USD" },
        { "@type": "Offer", name: "Pro, yearly", price: "99", priceCurrency: "USD" },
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
    <div className={`dl ${siteFont.className}`} id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
      <TierProvider>
        <header className="dl-blue">
          <div className="dl-wrap">
            <nav aria-label="Main" className="dl-nav">
              <Link href="/" className="dl-brand">
                {SITE_NAME}
              </Link>
              <div>
                <a href="#widgets">Widgets</a>
                <a href="#setup">Setup</a>
                <a href="#pricing">Pricing</a>
                <a href="#questions">Questions</a>
              </div>
            </nav>
            <div className="dl-hero">
              <h1>Make buying more feel rewarding.</h1>
              <div>
                <p>A Shopify app that shows shoppers how much more unlocks their next discount.</p>
                <InstallButton />
              </div>
            </div>
          </div>
          <div className="dl-shelf">
            <div>
              {HERO.map((id) => (
                <div key={id} className="dl-shelf-item">
                  <LiveWidget id={id} height={370} backdrop="transparent" />
                </div>
              ))}
            </div>
          </div>
          <div className="dl-wrap dl-hero-cart">
            <CartSlider />
          </div>
        </header>

        <main>
          <section className="dl-wrap dl-section dl-set" aria-labelledby="tiers-title">
            <div className="dl-set-text">
              <h2 id="tiers-title">You set the tiers. The widget gets shoppers there.</h2>
              <p className="dl-lead">Change a number and watch every widget on this page follow.</p>
            </div>
            <TierEditor />
            <LiveWidget id="gn-pop-table" height={440} />
          </section>

          <section className="dl-wrap dl-section" id="widgets" aria-labelledby="widgets-title">
            <div className="dl-heading">
              <h2 id="widgets-title">A widget that looks like it belongs in your store.</h2>
              <p className="dl-lead">All of them run live here, at the size shoppers see. Close one to fold it into a badge.</p>
            </div>
            <ClimbingGallery>
              {GALLERY.map((w) => (
                <figure key={w.id}>
                  <LiveWidget id={w.id} height={400} />
                  <figcaption>
                    <b>{w.name}</b>
                    <span>{w.store}</span>
                  </figcaption>
                </figure>
              ))}
            </ClimbingGallery>
          </section>

          <section className="dl-wrap dl-section" id="setup" aria-labelledby="setup-title">
            <h2 id="setup-title">Three steps to set up.</h2>
            <ol className="dl-steps">
              {STEPS.map((s, i) => (
                <li key={s.title}>
                  <span aria-hidden="true">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="dl-wrap dl-section" id="pricing" aria-labelledby="pricing-title">
            <h2 id="pricing-title">
              <span>Start free.</span> <span>Go Pro for the art.</span>
            </h2>
            <div className="dl-plans">
              {PLANS.map((p) => (
                <article key={p.name}>
                  <h3>{p.name}</h3>
                  <div>
                    <p className="dl-price">
                      {p.price}
                      {p.per && <span> {p.per}</span>}
                    </p>
                    <p className="dl-plan-note">{p.note}</p>
                  </div>
                  <ul>
                    {p.features.map((f) => (
                      <li key={f}>
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M3 9.5l4 4 8-9" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <InstallButton dark={p.name === "Free"} />
                  <div className="dl-plan-widgets">
                    {p.widgets.map((w) => (
                      <LiveWidget key={w.id + w.theme} id={w.id} theme={w.theme} height={452} backdrop="transparent" />
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="dl-wrap dl-section dl-questions" id="questions" aria-labelledby="faq-title">
            <h2 id="faq-title">Questions</h2>
            <div>
              {FAQ.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>
                    {f.q}
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                      <path d="M2 9h14" />
                      <path className="v" d="M9 2v14" />
                    </svg>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="dl-blue" id="install" aria-labelledby="install-title">
            <div className="dl-wrap dl-closing">
              <div className="dl-closing-text">
                <h2 id="install-title">Give every cart a next step.</h2>
                <InstallButton />
              </div>
              <div className="dl-badges">
                {BADGES.map((id) => (
                  <div key={id}>
                    <LiveWidget id={id} height={124} backdrop="transparent" badge />
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      </TierProvider>

      <HomeFooter />
    </div>
  );
}
