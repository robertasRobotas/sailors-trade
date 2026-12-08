"use client";

import { useEffect, useRef, useState } from "react";
import { widgets, type WidgetName } from "@/components/widgets";

/**
 * An embedded 240×300 widget card, scaled into a fixed box (as the design's dc-import wrappers do).
 * The widget's animation loop only runs while the card is on screen, to keep the page light.
 */
export default function WidgetFrame({
  name,
  scale = 1,
  cart,
}: {
  name: WidgetName;
  scale?: number;
  cart?: number;
}) {
  const Widget = widgets[name];
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ position: "relative", width: 240 * scale, height: 300 * scale, flex: "none" }}>
      <div style={{ position: "absolute", left: 0, top: 0, transform: `scale(${scale})`, transformOrigin: "top left" }}>
        <Widget embed cart={cart} active={visible} />
      </div>
    </div>
  );
}
