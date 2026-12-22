"use client";

import { useEffect, useRef, useState } from "react";
import type { WidgetName } from "@/components/widgets";
import WidgetFrame from "./WidgetFrame";

export const display = "'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif";
const HEAT = ["#4A8CFF", "#7A6CF0", "#A35FE0", "#D85AB0", "#F0508A", "#F0603C", "#E22E22"];
const money = (v: number) =>
  "$" + v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** The shared demo cart: climbs to $7,000, holds, then restarts; dragging the slider pauses it. */
export function useCartDemo() {
  const [cart, setCart] = useState(0);
  const [playing, setPlaying] = useState(true);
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

  return {
    cart,
    playing,
    restart: () => {
      hold.current = 0;
      setCart(0);
      setPlaying(true);
    },
    scrub: (v: number) => {
      setCart(v);
      setPlaying(false);
    },
    toggle: () => {
      hold.current = 0;
      if (cart >= 7000) setCart(0);
      setPlaying((p) => !p);
    },
  };
}

export type CartDemoState = ReturnType<typeof useCartDemo>;

/** Cart slider, 1–7% tier ladder and play/pause. */
export function CartControls({ demo }: { demo: CartDemoState }) {
  const { cart, playing, scrub, toggle } = demo;
  const cur = Math.floor(Math.min(cart, 7000) / 1000);
  return (
    <div style={{ background: "#2A2244", borderRadius: 20, padding: "18px 22px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "18px 24px" }}>
      <div style={{ flex: "1 1 260px", minWidth: 0, display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: "#CFC6E6" }}>Cart total</span>
          <span style={{ fontFamily: display, fontSize: 26, fontWeight: 800 }}>{money(cart)}</span>
        </div>
        <input className="lp-range" aria-label="Cart total" type="range" min={0} max={7500} step={10} value={Math.round(cart)} onChange={(e) => scrub(Number(e.target.value))} />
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
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, padding: "8px 4px", borderRadius: 12, border: "1.5px solid transparent", ...look }}>
              <span style={{ fontWeight: 700, fontSize: 15 }}>{i}%</span>
              <span style={{ fontSize: 12, opacity: 0.85 }}>
                ${i}
                <span className="lp-k-long">,000</span>
                <span className="lp-k-short">k</span>
              </span>
            </div>
          );
        })}
      </div>
      <button className="lp-play" onClick={toggle} style={{ flex: "none", height: 40, padding: "0 18px", borderRadius: 20, border: "1.5px solid #CFC6E6", background: "#FFF8EE", color: "#1B1530", font: "700 14px 'DM Sans', system-ui, sans-serif" }}>
        {playing ? "Pause the demo" : "Play the demo"}
      </button>
    </div>
  );
}

/** A row of live widgets driven by the demo cart. */
export function WidgetRow({ names, cart }: { names: WidgetName[]; cart: number }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "flex-start", gap: 40 }}>
      {names.map((w) => (
        <WidgetFrame key={w} name={w} scale={1.2} cart={Math.round(cart)} />
      ))}
    </div>
  );
}

/** Standalone demo for a category page: controls plus every widget in the category. */
export function CategoryDemo({ names }: { names: WidgetName[] }) {
  const demo = useCartDemo();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 34 }}>
      <CartControls demo={demo} />
      <WidgetRow names={names} cart={demo.cart} />
    </div>
  );
}
