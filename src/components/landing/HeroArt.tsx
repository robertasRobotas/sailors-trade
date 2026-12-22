"use client";

import { useEffect } from "react";
import { useCartDemo } from "./CartDemo";
import WidgetFrame from "./WidgetFrame";

/** Hero fan: three widgets driven by one cart, so they reach each tier together. */
export default function HeroArt() {
  const demo = useCartDemo();
  const { scrub } = demo;

  useEffect(() => {
    // Reduced motion: show a settled mid-cart state instead of the climbing loop.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) scrub(3400);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cart = Math.round(demo.cart);
  return (
    <div className="lp-hero-art" role="img" aria-label="Three animated discount widgets reacting to the same growing cart: an XP bar, a candy machine and a gemstone">
      <div className="lp-hero-art-inner" inert>
        <div style={{ position: "absolute", left: 0, top: 78, transform: "rotate(-6deg)" }}>
          <WidgetFrame name="XP" cart={cart} />
        </div>
        <div style={{ position: "absolute", right: 0, top: 78, transform: "rotate(6deg)" }}>
          <WidgetFrame name="Gem" cart={cart} />
        </div>
        <div style={{ position: "absolute", left: "50%", top: 16, marginLeft: -156, filter: "drop-shadow(0 22px 32px rgba(27,21,48,0.26))" }}>
          <WidgetFrame name="Candy" scale={1.3} cart={cart} />
        </div>
      </div>
    </div>
  );
}
