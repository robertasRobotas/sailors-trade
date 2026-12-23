import Link from "next/link";
import { SiteFooter } from "@/components/landing/SiteChrome";
import { CartMath, ChoiceProvider, ChosenName, ChosenWidget, HeroWork, InstallButton, ThemePair, TierBar, WidgetTool } from "@/components/home/HomeSections";
import { APP_TAGS } from "@/lib/appWidgets";
import { SHOPIFY_APP_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, absoluteUrl, jsonLd } from "@/lib/site";
import "./public-sans.css";
import "./home.css";

// Setup route and answers are taken from the app's own onboarding and FAQ.
const STEPS = [
  { title: "Add your tiers", text: "On the Discount Tiers page, enter a spend goal and the discount for it. You can add, edit or remove tiers at any time." },
  { title: "Pick a widget", text: "Choose a design on the Widgets page and check it in the live preview." },
  { title: "Turn on the app embed", text: "Enable Discount Widgets in your theme editor. No theme files are edited, and nothing needs coding." },
];

const FAQ = [
  { q: "How does the discount work?", a: "The discount is applied to the cart subtotal once the spending goal is reached. It appears automatically at checkout." },
  { q: "Where does the widget appear?", a: "On every page of your store except checkout. The discount is still applied at checkout." },
  { q: "Is it compatible with my theme?", a: "It works with Online Store 2.0 themes and most legacy themes. The widget is enabled per theme, so if you publish a new theme, enable it there too." },
  { q: "Does it support multiple currencies?", a: "Yes. It uses the store’s active currency automatically." },
  { q: "Does the app modify my theme or checkout?", a: "No. The app uses Shopify Theme App Extensions and Discount Functions, so no theme files are edited, and everything is removed when you uninstall." },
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
        "Animated widget designs",
        ...APP_TAGS.map((t) => `Widgets for ${t.label.toLowerCase()} stores`),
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
    <div className="dw">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
      <ChoiceProvider>
        <header className="ts-spectrum">
          <h1 className="title ts-title">Make buying more feel rewarding.</h1>
          <p className="context">
            A Shopify app that shows shoppers how much more unlocks their next discount.
          </p>
          <HeroWork />
          <div className="action">
            <InstallButton />
          </div>
          <div className="menu">
            <Link href="/" rel="home" className="dw-brand ts-title">
              {SITE_NAME}
            </Link>
            <nav aria-label="Main">
              <a href="#widgets">Some widgets</a>
              <a href="#setup">Setup</a>
            </nav>
          </div>
        </header>

        <main className="ts-flow">
          <section className="piece-2" aria-labelledby="tiers-title">
            <h2 id="tiers-title" className="heading ts-title">
              <span>You set the tiers.</span> <span>The widget pushes shoppers there.</span>
            </h2>
            <div className="work">
              <TierBar />
            </div>
          </section>

          <section className="piece-3" id="widgets" aria-labelledby="widgets-title">
            <h2 id="widgets-title" className="heading ts-title">
              Some widgets, running live.
            </h2>
            <p className="context">Pick one. They all follow the bar above.</p>
            <div className="work">
              <WidgetTool />
            </div>
          </section>

          <section className="piece-4" aria-labelledby="math-title">
            <div className="records">
              <h2 id="math-title" className="heading ts-title">What the shopper gets</h2>
              <p className="context">
                The previews use three sample tiers. In your store they are the tiers you set, in your store’s currency.
              </p>
              <CartMath />
            </div>
          </section>

          <section className="piece-6" aria-labelledby="themes-title">
            <h2 id="themes-title" className="heading ts-title">Basic, the free widget, comes in white and black.</h2>
            <ThemePair />
          </section>

          <section className="piece-steps" id="setup" aria-labelledby="setup-title">
            <h2 id="setup-title" className="heading ts-title">Setup is three steps in the app.</h2>
            <ol className="records">
              {STEPS.map((s) => (
                <li key={s.title}>
                  <h3 className="ts-title">{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="piece-faq" aria-labelledby="faq-title">
            <div className="records">
              <h2 id="faq-title" className="heading ts-title">Questions merchants ask</h2>
              {FAQ.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="piece-8" id="install" aria-labelledby="install-title">
            <div className="work">
              <ChosenWidget />
            </div>
            <div className="context">
              <h2 id="install-title" className="ts-title">
                Start with <ChosenName />.
              </h2>
              <p>You picked it above. The Shopify app has more widgets to choose from.</p>
            </div>
            <div className="action">
              <InstallButton />
            </div>
          </section>
        </main>
      </ChoiceProvider>
      <SiteFooter />
    </div>
  );
}
