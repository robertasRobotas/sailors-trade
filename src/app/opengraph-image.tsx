import { ogCard, ogSize } from "@/lib/og";

export const alt = "Discount Widgets: animated tiered discount widgets for Shopify that increase average order value";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ eyebrow: "Shopify app", title: "Make your discount tiers fun to chase. Raise your average order value." });
}
