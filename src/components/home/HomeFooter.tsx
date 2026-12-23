import Link from "next/link";
import { CATEGORIES, categoryPath } from "@/lib/catalog";
import { SITE_NAME } from "@/lib/site";

export function HomeFooter() {
  return (
    <footer className="dl-wrap dl-footer">
      <div>
        <Link href="/" className="dl-brand">
          {SITE_NAME}
        </Link>
        <p>Tiered discounts for Shopify stores.</p>
        <p className="dl-footer-legal">
          <Link href="/privacy">Privacy policy</Link>
          <Link href="/terms">Terms and conditions</Link>
        </p>
      </div>
      <nav aria-label="Widgets by store type">
        <h2>Widgets by store type</h2>
        <ul>
          {CATEGORIES.map((c) => (
            <li key={c.slug}>
              <Link href={categoryPath(c)}>{c.short}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}
