import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Discount Widgets landing page",
  description: "Tiered discounts for Shopify, made into a game.",
};

// The widgets reference these families by name, as the original design did.
const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Anton&family=Archivo+Black&family=Archivo:wght@600;800&family=Baloo+2:wght@700;800&family=Bitter:wght@700;800&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Bungee&family=Chango&family=Cinzel+Decorative:wght@700;900&family=Cinzel:wght@600;700&family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600;1,700&family=DM+Sans:wght@500;700&family=Fredoka:wght@600;700&family=Lilita+One&family=Metal+Mania&family=Orbitron:wght@800&family=Playfair+Display:wght@700;800&family=Press+Start+2P&family=Rubik+Mono+One&family=Rubik:wght@500;700;800&family=Rye&family=Special+Elite&family=Teko:wght@500;700&family=Young+Serif&display=swap";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href={FONTS_URL} />
      </head>
      <body>{children}</body>
    </html>
  );
}
