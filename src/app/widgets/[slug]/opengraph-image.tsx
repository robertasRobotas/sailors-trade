import { CATEGORIES, getCategory } from "@/lib/catalog";
import { ogCard, ogSize } from "@/lib/og";

export const alt = "Tiered discount widget for Shopify";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCategory(slug);
  return ogCard({
    eyebrow: c ? (c.slug === "any-store" ? "Any store" : c.name) : "Shopify app",
    title: c ? c.h1 : "Tiered discount widgets for Shopify",
  });
}
