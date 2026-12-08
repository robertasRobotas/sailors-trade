"use client";

import { widgets, type WidgetName } from "@/components/widgets";

/** An embedded 240×300 widget card, scaled into a fixed box (as the design's dc-import wrappers do). */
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
  return (
    <div style={{ position: "relative", width: 240 * scale, height: 300 * scale, flex: "none" }}>
      <div style={{ position: "absolute", left: 0, top: 0, transform: `scale(${scale})`, transformOrigin: "top left" }}>
        <Widget embed cart={cart} />
      </div>
    </div>
  );
}
