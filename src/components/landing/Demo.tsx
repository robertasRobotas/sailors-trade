"use client";

import { useEffect, useRef, useState } from "react";
import type { WidgetName } from "@/components/widgets";
import WidgetFrame from "./WidgetFrame";

const display = "'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif";

const NICHES: { label: string; widgets: [WidgetName, WidgetName, WidgetName] }[] = [
  { label: "Food & snacks", widgets: ["Pizza", "Popcorn", "Candy"] },
  { label: "Coffee", widgets: ["Latte", "Espresso", "Roast"] },
  { label: "Gaming", widgets: ["XP", "Chest", "Boss"] },
  { label: "Beauty & jewelry", widgets: ["Perfume", "Mirror", "Gem"] },
  { label: "Pets", widgets: ["DogRun", "Dog", "Cat"] },
  { label: "Kids & toys", widgets: ["Marble", "Robot", "Capsule"] },
  { label: "Fitness & sport", widgets: ["Striker", "Barbell", "Hoops"] },
  { label: "Home & fashion", widgets: ["House", "Shirt", "Stamp"] },
];

const HEAT = ["#4A8CFF", "#7A6CF0", "#A35FE0", "#D85AB0", "#F0508A", "#F0603C", "#E22E22"];

const money = (v: number) =>
  "$" + v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** "One cart, three widgets": niche tabs, a shared cart slider, the tier ladder, and three live widgets. */
export default function Demo() {
  const [cart, setCart] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [tab, setTab] = useState(0);
  const hold = useRef(0);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = 0;
    const loop = (now: number) => {
      const dt = last ? Math.min(64, now - last) : 16;
      last = now;
      setCart((c) => {
        if (c >= 7000) {
          hold.current += dt;
          if (hold.current > 3400) {
            hold.current = 0;
            return 0;
          }
          return c;
        }
        return Math.min(7000, c + dt * 0.8);
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const cur = Math.floor(Math.min(cart, 7000) / 1000);
  const demoCart = Math.round(cart);

  return (
    <section id="demo" style={{ background: "#1B1530", color: "#FFF8EE", padding: "80px 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", flexDirection: "column", gap: 34 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, textAlign: "center" }}>
          <h2 style={{ margin: 0, fontFamily: display, fontSize: 48, lineHeight: 1.05, fontWeight: 800, letterSpacing: "-1px" }}>
            One cart, three widgets. Pick your niche.
          </h2>
          <p style={{ margin: 0, fontSize: 18, lineHeight: 1.5, color: "#CFC6E6", maxWidth: 640 }}>
            Drag the cart total and watch every widget react to the same tiers. Each one has its own mechanic, never a recolor.
          </p>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
          {NICHES.map((n, k) => (
            <button
              key={n.label}
              className="lp-tab"
              aria-pressed={k === tab}
              onClick={() => {
                hold.current = 0;
                setTab(k);
                setCart(0);
                setPlaying(true);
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
              {n.label}
            </button>
          ))}
        </div>

        <div style={{ background: "#2A2244", borderRadius: 20, padding: "18px 22px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "18px 24px" }}>
          <div style={{ flex: "1 1 260px", minWidth: 0, display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: "#CFC6E6" }}>Cart total</span>
              <span style={{ fontFamily: display, fontSize: 26, fontWeight: 800 }}>{money(cart)}</span>
            </div>
            <input
              className="lp-range"
              aria-label="Cart total"
              type="range"
              min={0}
              max={7500}
              step={10}
              value={demoCart}
              onChange={(e) => {
                setCart(Number(e.target.value));
                setPlaying(false);
              }}
            />
          </div>
          <div style={{ flex: "999 1 520px", minWidth: 0, display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: 6 }}>
            {[1, 2, 3, 4, 5, 6, 7].map((i) => {
              const on = cur >= i,
                isCur = cur === i,
                isNext = cur + 1 === i;
              const look = isCur
                ? { background: HEAT[i - 1], color: "#FFFFFF" }
                : on
                  ? { background: "rgba(255,255,255,0.08)", color: "#FFF8EE" }
                  : isNext
                    ? { borderColor: HEAT[i - 1], borderStyle: "dashed", color: "#FFF8EE" }
                    : { color: "#8C83A8" };
              return (
                <div
                  key={i}
                  style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, padding: "8px 4px", borderRadius: 12, border: "1.5px solid transparent", ...look }}
                >
                  <span style={{ fontWeight: 700, fontSize: 15 }}>{i}%</span>
                  <span style={{ fontSize: 12, opacity: 0.85 }}>${i},000</span>
                </div>
              );
            })}
          </div>
          <button
            className="lp-play"
            onClick={() => {
              hold.current = 0;
              if (cart >= 7000) setCart(0);
              setPlaying((p) => !p);
            }}
            style={{ flex: "none", height: 40, padding: "0 18px", borderRadius: 20, border: "1.5px solid #CFC6E6", background: "#FFF8EE", color: "#1B1530", font: "700 14px 'DM Sans', system-ui, sans-serif" }}
          >
            {playing ? "Pause the demo" : "Play the demo"}
          </button>
        </div>

        <div style={{ minHeight: 400, display: "flex", justifyContent: "center" }}>
          <div key={tab} style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "flex-start", gap: 40 }}>
            {NICHES[tab].widgets.map((w) => (
              <WidgetFrame key={w} name={w} scale={1.2} cart={demoCart} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
