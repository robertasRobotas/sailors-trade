"use client";

import Link from "next/link";
import { useState } from "react";
import { CATEGORIES, categoryPath } from "@/lib/catalog";
import { CartControls, WidgetRow, useCartDemo } from "./CartDemo";

/** Home page demo: one tab per store category, a shared cart, and up to three live widgets. */
export default function Demo() {
  const demo = useCartDemo();
  const [tab, setTab] = useState(0);
  const cat = CATEGORIES[tab];
  const shown = cat.widgets.slice(0, 3);

  return (
    <section id="demo" aria-labelledby="demo-title" className="lp-band" style={{ background: "#1B1530", color: "#FFF8EE", paddingTop: 80, paddingBottom: 80 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", flexDirection: "column", gap: 34 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, textAlign: "center" }}>
          <h2 id="demo-title" className="lp-demo-h2">
            One cart, a widget for every store.
          </h2>
          <p style={{ margin: 0, fontSize: 18, lineHeight: 1.5, color: "#CFC6E6", maxWidth: 640 }}>
            Pick your store type, then drag the cart total. Every widget reacts to the same tiers in its own way.
          </p>
        </div>

        <div role="tablist" aria-label="Store category" className="lp-tabs">
          {CATEGORIES.map((c, k) => (
            <button
              key={c.slug}
              role="tab"
              aria-selected={k === tab}
              aria-controls="demo-panel"
              className="lp-tab"
              onClick={() => {
                setTab(k);
                demo.restart();
              }}
              style={{
                height: 40,
                padding: "0 18px",
                borderRadius: 20,
                font: "700 14px 'DM Sans', system-ui, sans-serif",
                ...(k === tab
                  ? { background: "#FFF8EE", color: "#1B1530", border: "1.5px solid #FFF8EE" }
                  : { background: "transparent", color: "#FFF8EE", border: "1.5px solid #5A4F7C" }),
              }}
            >
              {c.short}
            </button>
          ))}
        </div>

        <CartControls demo={demo} />

        <div id="demo-panel" role="tabpanel" aria-label={cat.name} style={{ minHeight: 400, display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
          <WidgetRow key={tab} names={shown} cart={demo.cart} />
          <Link href={categoryPath(cat)} style={{ color: "#FFF8EE", fontWeight: 700, fontSize: 16 }}>
            {cat.widgets.length > shown.length
              ? `See all ${cat.widgets.length} widgets for ${cat.short.toLowerCase()}`
              : `More about ${cat.widgets.length === 1 ? "the widget" : "the widgets"} for ${cat.short.toLowerCase()}`}
          </Link>
        </div>
      </div>
    </section>
  );
}
