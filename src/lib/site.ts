/**
 * Site-wide settings used for canonical URLs, the sitemap, Open Graph and structured data.
 *
 * Set these in production (e.g. in .env.production or your host's env settings):
 *   NEXT_PUBLIC_SITE_URL         – the public origin, e.g. https://www.example.com
 *   NEXT_PUBLIC_SHOPIFY_APP_URL  – the app's Shopify App Store listing; "Add to Shopify" buttons link there
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();
export const SHOPIFY_APP_URL = process.env.NEXT_PUBLIC_SHOPIFY_APP_URL || "";
/** Where "Add to Shopify" buttons point: the App Store listing when configured, else the install section. */
export const INSTALL_HREF = SHOPIFY_APP_URL || "/#install";

export const SITE_NAME = "Discount Widgets";
export const SITE_TAGLINE = "Tiered discount widgets for Shopify that raise average order value";
export const SITE_DESCRIPTION =
  "Discount Widgets is a Shopify app that turns your tiered discounts into an animated cart widget. Shoppers watch their reward grow with every $1,000 tier, so they add one more item and your average order value (AOV) goes up. Custom widgets for 10 store categories plus generic designs for any store.";

export const absoluteUrl = (path = "/") => SITE_URL + (path.startsWith("/") ? path : "/" + path);

/** Serialise JSON-LD safely for a <script> tag (escapes "<" as the Next.js guide recommends). */
export const jsonLd = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
