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
export const SHOPIFY_APP_URL = process.env.NEXT_PUBLIC_SHOPIFY_APP_URL || "https://apps.shopify.com/discount-thermometer";
/** Where "Add to Shopify" buttons point: the App Store listing when configured, else the install section. */
export const INSTALL_HREF = SHOPIFY_APP_URL || "/#install";

export const SITE_NAME = "Discount Widgets";
export const SITE_TAGLINE = "Tiered discount widgets for Shopify that raise average order value";
export const SITE_DESCRIPTION =
  "Discount Widgets is a Shopify app for tiered discounts. You set the spend tiers, and an animated widget shows shoppers how much more unlocks the next one.";

export const SUPPORT_EMAIL = "support@sailorstrade.com";
/** Who runs the app, for the privacy policy and terms: the registered name and address. Left out of the pages while empty. */
export const LEGAL_NAME: string = "";
export const LEGAL_ADDRESS: string = "";

export const absoluteUrl = (path = "/") => SITE_URL + (path.startsWith("/") ? path : "/" + path);

/** Serialise JSON-LD safely for a <script> tag (escapes "<" as the Next.js guide recommends). */
export const jsonLd = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
