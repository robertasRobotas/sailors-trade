import type { Metadata, Viewport } from "next";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME}: Shopify Tiered Discount Widgets to Increase AOV`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "Shopify tiered discount app",
    "tiered discount widget",
    "increase average order value Shopify",
    "AOV app Shopify",
    "spend more save more Shopify",
    "volume discount progress bar",
    "cart discount progress widget",
    "gamified discounts",
  ],
  category: "ecommerce",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: "/",
    title: `${SITE_NAME}: ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME}: ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#1B1530",
};

// The widgets reference these families by name, as the original design did.
const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Anton&family=Archivo+Black&family=Archivo:wght@600;800&family=Baloo+2:wght@700;800&family=Bitter:wght@700;800&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Bungee&family=Chango&family=Cinzel+Decorative:wght@700;900&family=Cinzel:wght@600;700&family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600;1,700&family=DM+Sans:wght@500;700&family=Fraunces:opsz,wght@9..144,800&family=Fredoka:wght@600;700&family=Inter:wght@500;600;700;800&family=Lilita+One&family=Metal+Mania&family=Nunito:wght@800&family=Orbitron:wght@800&family=Playfair+Display:wght@700;800&family=Press+Start+2P&family=Rubik+Mono+One&family=Rubik:wght@500;700;800&family=Rye&family=Special+Elite&family=Syne:wght@700;800&family=Teko:wght@500;700&family=Young+Serif&display=swap";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={FONTS_URL} />
      </head>
      <body>{children}</body>
    </html>
  );
}
