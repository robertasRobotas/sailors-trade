import { ogCard, ogSize } from "@/lib/og";

export const alt = "Tiered discount widgets for every Shopify store category";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ eyebrow: "All categories", title: "Tiered discount widgets for every kind of Shopify store" });
}
