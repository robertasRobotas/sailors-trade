import Link from "next/link";
import { CATEGORIES, categoryPath } from "@/lib/catalog";
import { INSTALL_HREF, SITE_NAME } from "@/lib/site";

const display = "'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif";
export const heatGradient = "linear-gradient(90deg, #4A8CFF 0%, #9660F0 35%, #F0508A 65%, #F05032 85%, #E22E22 100%)";

const isExternal = INSTALL_HREF.startsWith("http");
export const installLinkProps = isExternal ? { href: INSTALL_HREF, rel: "noopener" } : { href: INSTALL_HREF };

export function SiteHeader() {
  return (
    <header style={{ maxWidth: 1200, margin: "0 auto", padding: "22px 32px", display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", justifyContent: "space-between" }}>
      <Link href="/" aria-label={`${SITE_NAME} home`} style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
        <span aria-hidden="true" style={{ width: 30, height: 30, borderRadius: 9, background: heatGradient }} />
        <span style={{ fontFamily: display, fontWeight: 800, fontSize: 21 }}>{SITE_NAME}</span>
      </Link>
      <nav aria-label="Main" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 28, fontSize: 15, fontWeight: 500 }}>
        <Link href="/widgets" style={{ textDecoration: "none" }}>Widgets</Link>
        <Link href="/#how" style={{ textDecoration: "none" }}>How it works</Link>
        <Link href="/#install" style={{ textDecoration: "none" }}>Pricing</Link>
        <a {...installLinkProps} style={{ display: "inline-flex", alignItems: "center", height: 40, padding: "0 18px", borderRadius: 20, background: "#1B1530", color: "#FFF8EE", fontWeight: 700, textDecoration: "none" }}>
          Add to Shopify
        </a>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 32px 28px", display: "flex", flexDirection: "column", gap: 28, fontSize: 14, color: "#4A4360" }}>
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
        <span style={{ fontFamily: display, fontWeight: 800, color: "#1B1530" }}>{SITE_NAME}</span>
        <span>A Shopify app for tiered discounts that raise average order value</span>
      </div>
    </footer>
  );
}
