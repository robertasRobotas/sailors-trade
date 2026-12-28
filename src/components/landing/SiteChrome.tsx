import Link from "next/link";
import { CATEGORIES, categoryPath } from "@/lib/catalog";
import { INSTALL_HREF, SITE_NAME } from "@/lib/site";

export const heatGradient = "linear-gradient(90deg, #4A8CFF 0%, #9660F0 35%, #F0508A 65%, #F05032 85%, #E22E22 100%)";

const isExternal = INSTALL_HREF.startsWith("http");
export const installLinkProps = isExternal ? { href: INSTALL_HREF, target: "_blank", rel: "noopener" } : { href: INSTALL_HREF };

export function SiteHeader() {
  return (
    <header className="lp-wrap lp-header">
      <Link href="/" aria-label={`${SITE_NAME} home`} className="lp-brand">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/icon.png" alt="" width={30} height={30} />
        <span>{SITE_NAME}</span>
      </Link>
      <nav aria-label="Main" className="lp-nav">
        <Link href="/widgets">Widgets</Link>
        <Link href="/#setup">How it works</Link>
        <a {...installLinkProps} className="lp-nav-cta">
          Add to Shopify
        </a>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="lp-wrap lp-footer">
      <div className="lp-footer-about">
        <Link href="/" className="lp-footer-name">{SITE_NAME}</Link>
        <p>Tiered discounts for Shopify stores.</p>
        <p>
          <Link href="/privacy">Privacy policy</Link>
        </p>
        <p>
          <Link href="/terms">Terms and conditions</Link>
        </p>
      </div>
      <nav aria-label="Widgets by store category">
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
