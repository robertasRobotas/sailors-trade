"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { pairWidgets, type PairWidgetInfo } from "@/components/widgets/pair";
import { CATEGORIES, categoryPath } from "@/lib/catalog";
import { display } from "./CartDemo";

/** A card + mini pair is about 360×330; .lp-pair (globals.css) scales it to fit the tile. */
function Tile({ info }: { info: PairWidgetInfo }) {
  const { Widget } = info;
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const category = CATEGORIES.find((c) => c.slug === info.category);

  return (
    <li style={{ display: "flex", flexDirection: "column", gap: 12, minWidth: 0 }}>
      <div ref={ref} style={{ background: info.stage, borderRadius: 22, padding: "28px 12px", display: "flex", justifyContent: "center", overflow: "hidden" }}>
        <div className="lp-pair">
          <div>
            <Widget embed active={visible} />
          </div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 4, padding: "0 4px" }}>
        <h3 style={{ margin: 0, fontFamily: display, fontSize: 19, lineHeight: 1.25, fontWeight: 700 }}>
          {info.product} <span style={{ fontWeight: 500, color: "#4A4360" }}>· {info.action}</span>
        </h3>
        {category && (
          <Link href={categoryPath(category)} style={{ fontSize: 14, fontWeight: 700, color: "#1B1530" }}>
            {category.name} widgets
          </Link>
        )}
      </div>
    </li>
  );
}

/** Grid of live product widgets, each shown with its card and its collapsed mini bubble. */
export default function BestsellerShowcase() {
  return (
    <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(330px, 100%), 1fr))", gap: "32px 24px" }}>
      {pairWidgets.map((w) => (
        <Tile key={w.name} info={w} />
      ))}
    </ul>
  );
}
