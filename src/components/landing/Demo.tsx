"use client";

import Link from "next/link";
import { useState } from "react";
import { CATEGORIES, categoryPath } from "@/lib/catalog";
import { CartControls, WidgetRow, display, useCartDemo } from "./CartDemo";

/** Home page demo: one tab per store category, a shared cart, and up to three live widgets. */
export default function Demo() {
  const demo = useCartDemo();
  const [tab, setTab] = useState(0);
  const cat = CATEGORIES[tab];
  const shown = cat.widgets.slice(0, 3);

  return (
    <section id="demo" aria-labelledby="demo-title" style={{ background: "#1B1530", color: "#FFF8EE", padding: "80px 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", flexDirection: "column", gap: 34 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, textAlign: "center" }}>
          <h2 id="demo-title" style={{ margin: 0, fontFamily: display, fontSize: 48, lineHeight: 1.05, fontWeight: 800, letterSpacing: "-1px" }}>
            One cart, a widget for every store. Pick your niche.
          </h2>
          <p style={{ margin: 0, fontSize: 18, lineHeight: 1.5, color: "#CFC6E6", maxWidth: 640 }}>
            Drag the cart total and watch each widget react to the same tiers. Every category has its own mechanic, never a recolor.
          </p>
        </div>

        <div role="tablist" aria-label="Store category" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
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
