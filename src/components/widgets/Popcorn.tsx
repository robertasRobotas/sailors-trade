"use client";

import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Ray, type WidgetProps } from "./kit";
import "./Popcorn.css";

/** Popcorn machine unlock. Ported from design-source/Popcorn.dc.html. */

function rv(K: Kit) {
  const { f, t, shown, max, tiers, next, current, b, age, pa, clamp, out3, bursting, popOf, confettiAt, common } = K;
  const r2 = (i: number, k: number) => {
    const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
    return v - Math.floor(v);
  };
  const fr = clamp(shown / max);
  const sparks = (i: number, cx: number, cy: number, n: number, r0: number, r1: number, cols: string[], delay?: number): Ray[] => {
    if (!bursting(i)) return [];
    return Array.from({ length: n }, (_, j) => {
      const pr = clamp((age - (delay || 0) - (j % 2) * 40) / 560),
        a = (j / n) * Math.PI * 2 + 0.3,
        d0 = r0 + (r1 - r0) * out3(pr),
        L = 6 * (1 - pr) + 1.5;
      return {
        d: "M" + f(cx + Math.cos(a) * d0) + " " + f(cy + Math.sin(a) * d0) + " L" + f(cx + Math.cos(a) * (d0 + L)) + " " + f(cy + Math.sin(a) * (d0 + L)),
        c: cols[j % cols.length],
        o: (pr <= 0 ? 0 : 1 - pr).toFixed(3),
      };
    });
  };
  const lbl = (i: number, x: number, y: number, base: string, onCur: string, onR: string, onRest: string, origin?: string) => {
    const isR = shown >= i * 1000,
      isN = !!(next && next.pct === i),
      pop = popOf(i);
    let s = "position: absolute; left: " + f(x) + "px; top: " + f(y) + "px; white-space: nowrap; transform-origin: " + (origin || "center") + "; transform: scale(" + pop.toFixed(3) + "); " + base + "; ";
    if (i === current) s += onCur;
    else if (isR) s += onR;
    else s += onRest + "; opacity: " + (isN ? (0.45 + 0.55 * pa).toFixed(2) : 0.32);
    return s;
  };
  const bot = 140,
    top = 34,
    lvl = bot - (bot - top) * fr;
  const puff = (x: number, y: number, r: number) => {
    const c = (dx: number, dy: number, rr: number) =>
      "M" + f(x + dx - rr) + " " + f(y + dy) + " a" + f(rr) + " " + f(rr) + " 0 1 0 " + f(2 * rr) + " 0 a" + f(rr) + " " + f(rr) + " 0 1 0 " + f(-2 * rr) + " 0 ";
    return c(0, 0, r) + c(r * 0.8, -r * 0.5, r * 0.75) + c(-r * 0.7, -r * 0.6, r * 0.7);
  };
  let pile = "",
    pile2 = "";
  const mA = current === 7 ? (b && b.tier === 7 ? age : 1e9) : -1;
  for (let row = 0; ; row++) {
    const y = bot - 4 - row * 8;
    if (y < lvl - 2) break;
    for (let j = 0; j < 11; j++) {
      const x = 49 + j * 11.5 + (row % 2 ? 5 : 0) + (r2(row * 11 + j, 1) - 0.5) * 3;
      if (x > 166) continue;
      const r = 4.2 + r2(row * 11 + j, 2) * 1.4;
      pile += puff(x, y + (r2(j, row) - 0.5) * 3, r);
      if (r2(row * 7 + j, 5) > 0.75) pile2 += "M" + f(x - 1.5) + " " + f(y + 1) + " a1.6 1.6 0 1 0 3.2 0 a1.6 1.6 0 1 0 -3.2 0 ";
    }
  }
  if (mA >= 0)
    for (let j = 0; j < 9; j++) {
      const x = 46 + j * 15,
        y = 16 - Math.abs(Math.sin(j * 1.7)) * 8;
      pile += puff(x, y + 6, 5);
    }
  const popping = Math.abs(K.cart - shown) > 0.5 || (b && age < 700);
  const kettle = "translate(100 30) rotate(" + f(popping ? Math.sin(t * 0.04) * 4 : 0) + ")";
  const fly: { d: string }[] = [];
  if (popping)
    for (let j = 0; j < (b && age < 700 ? 10 : 4); j++) {
      const q = (t * 0.0018 + j / 4 + r2(j, 3)) % 1,
        dir = r2(j, 4) > 0.5 ? 1 : -1,
        x = 100 + dir * (10 + r2(j, 5) * 50) * q,
        y = 44 - 20 * Math.sin(Math.PI * q * 0.7) + (lvl - 44) * q * q;
      if (y < lvl - 4) fly.push({ d: puff(x, y, 3.4) });
    }
  const ticks = tiers.map((x) => {
    const i = x.pct,
      y = bot - ((bot - top) * i) / 7,
      isR = shown >= x.amount;
    return {
      d: "M170 " + f(y) + " L177 " + f(y),
      o: isR ? 0.9 : 0.35,
      label: i + "%",
      rays: sparks(i, 172, y, 7, 6, 14, ["#E8402E", "#FFC93C"]),
      txt: lbl(i, 180, y - 7, "font-family: 'Rubik Mono One', system-ui, sans-serif; font-size: 8px; line-height: 14px", "color: #E8402E; font-size: 10px", "color: #3A1A14", "color: #C2AFA0", "left center"),
    };
  });
  return { ...common, pile, pile2, kettle, fly, ticks, confetti: confettiAt(10, 224, 60, 55, ["#E8402E", "#FFC93C", "#FFF3C4", "#2E7DD7", "#FFFFFF"]) };
}

export default function Popcorn(props: WidgetProps) {
  const K = useWidgetKit(props);
  const v = rv(K);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #2B1A1A; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 16, background: "#FFF6E0", boxShadow: "0 18px 40px rgba(0,0,0,0.45)", color: "#3A1A14" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Rubik Mono One', system-ui, sans-serif", fontSize: 22, lineHeight: 1, color: "#E8402E", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>Pop a batch per $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#3A1A14" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 176 }}>
          <svg width="212" height="176" viewBox="0 0 212 176" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <rect x="38" y="6" width="136" height="12" rx="4" fill="#E8402E" stroke="#3A1A14" strokeWidth="1.6" />
            <rect x="42" y="18" width="128" height="124" fill="#F2FAFF" stroke="#3A1A14" strokeWidth="1.6" />
            <path d="M42 18 L170 18 L170 142" fill="none" stroke="#3A1A14" strokeWidth="1.6" />
            <path d={v.pile} fill="#D9A441" transform="translate(0.8 1.4)" />
            <path d={v.pile} fill="#FFF3C4" />
            <path d={v.pile2} fill="#FFD86B" fillOpacity="0.7" />
            <path d="M100 18 v12" stroke="#3A1A14" strokeWidth="2" />
            <g transform={v.kettle}>
              <path d="M-18 0 L18 0 L14 14 L-14 14 Z" fill="#B9C0C7" stroke="#3A1A14" strokeWidth="1.4" />
              <rect x="-20" y="-3" width="40" height="5" rx="2" fill="#8E959D" stroke="#3A1A14" strokeWidth="1.2" />
            </g>
            {v.fly.map((q, i) => (
              <path key={i} d={q.d} fill="#FFF3C4" stroke="#C99A3B" strokeWidth="0.7" />
            ))}
            <path d="M48 24 L48 136" stroke="#FFFFFF" strokeWidth="3" strokeOpacity="0.8" strokeLinecap="round" />
            <rect x="34" y="142" width="144" height="26" rx="3" fill="#E8402E" stroke="#3A1A14" strokeWidth="1.6" />
            <path d="M40 148 h132" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1" />
            {v.ticks.map((k, i) => (
              <g key={i}>
                <path d={k.d} stroke="#3A1A14" strokeOpacity={k.o} strokeWidth="1.4" />
                {k.rays.map((r, j) => (
                  <path key={j} d={r.d} stroke={r.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={r.o} />
                ))}
              </g>
            ))}
          </svg>
          <span style={{ position: "absolute", left: 34, top: 148, width: 144, textAlign: "center", fontFamily: "'Rubik Mono One', system-ui, sans-serif", fontSize: 11, lineHeight: "16px", letterSpacing: "2px", color: "#FFF6E0" }}>POPCORN</span>
          {v.ticks.map((k, i) => (
            <span key={i} style={css(k.txt)}>{k.label}</span>
          ))}
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                pops batch <b style={{ color: "#E8402E" }}>{v.nextLabel}</b>
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#E8402E" }}>Overflowing! 7% off</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#FFF6E0" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-popcorn" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-popcorn" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
