import Link from "next/link";
import { CATEGORIES, categoryPath } from "@/lib/catalog";
import { INSTALL_HREF, SITE_NAME } from "@/lib/site";

const display = "'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif";
export const heatGradient = "linear-gradient(90deg, #4A8CFF 0%, #9660F0 35%, #F0508A 65%, #F05032 85%, #E22E22 100%)";

const isExternal = INSTALL_HREF.startsWith("http");
export const installLinkProps = isExternal ? { href: INSTALL_HREF, rel: "noopener" } : { href: INSTALL_HREF };

export function SiteHeader() {
  return (
    <header className="lp-wrap lp-header">
      <Link href="/" aria-label={`${SITE_NAME} home`} className="lp-brand">
        <span aria-hidden="true" style={{ background: heatGradient }} />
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
    <footer className="lp-wrap" style={{ paddingTop: 40, paddingBottom: 28, display: "flex", flexDirection: "column", gap: 28, fontSize: 14, color: "#4A4360" }}>
      <nav aria-label="Widgets by store category">
        <p style={{ margin: "0 0 12px", fontWeight: 700, color: "#1B1530" }}>Discount widgets by store category</p>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "8px 24px" }}>
          {CATEGORIES.map((c) => (
            <li key={c.slug}>
              <Link href={categoryPath(c)} style={{ color: "#4A4360" }}>
                {c.slug === "any-store" ? "Generic widgets for any store" : `${c.name} widgets`}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12 }}>
        <span style={{ display: "flex", flexWrap: "wrap", gap: "8px 20px", alignItems: "baseline" }}>
          <span style={{ fontFamily: display, fontWeight: 800, color: "#1B1530" }}>{SITE_NAME}</span>
          <Link href="/widgets" style={{ color: "#4A4360" }}>All widgets</Link>
          <Link href="/#setup" style={{ color: "#4A4360" }}>How it works</Link>
        </span>
        <span>A Shopify app for tiered discounts that raise average order value</span>
      </div>
    </footer>
  );
}
