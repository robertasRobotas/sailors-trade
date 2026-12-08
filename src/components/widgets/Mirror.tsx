"use client";

import { useId } from "react";
import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Ray, type WidgetProps } from "./kit";
import "./Mirror.css";

/** Magic mirror unlock. Ported from design-source/Mirror.dc.html. */

function rv(K: Kit) {
  const { f, t, shown, max, tiers, next, current, b, age, pa, clamp, out3, back, bursting, popOf, confettiAt, common, heatColor } = K;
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
  const cx = 106,
    cy = 92,
    clear = fr;
  const gems = tiers.map((x) => {
    const i = x.pct,
      k = i - 1,
      a = ((162 + k * 36) * Math.PI) / 180,
      gx = cx + Math.cos(a) * 50,
      gy = cy + Math.sin(a) * 66,
      isR = shown >= x.amount,
      isN = !!(next && next.pct === i);
    const lx = cx + Math.cos(a) * 70,
      ly = cy + Math.sin(a) * 80,
      c = heatColor(k / 6);
    return {
      tf: "translate(" + f(gx) + " " + f(gy) + ") scale(" + popOf(i).toFixed(3) + ")",
      fill: isR ? c : "#5A3F1A",
      c,
      halo: isR ? f(7 + 1.5 * Math.sin(t * 0.005 + k)) : isN ? f(5 + 3 * pa) : 0,
      rays: sparks(i, 0, 0, 9, 8, 18, [c, "#FFFFFF", "#D9B062"]),
      label: i + "%",
      txt: lbl(i, lx - 15, ly - 7, "width: 30px; text-align: center; font-family: Cinzel, Georgia, serif; font-weight: 700; font-size: 10px; line-height: 14px", "color: #D9B062; font-size: 12px", "color: #F3E6D2", "color: #8E7CA3"),
    };
  });
  const stars = Array.from({ length: 10 }, (_, j) => {
    const x = cx + (r2(j, 1) - 0.5) * 70,
      y = cy + (r2(j, 2) - 0.5) * 100,
      s = 1.5 + 3 * Math.max(0, Math.sin(t * 0.003 + j * 1.3));
    return {
      d: "M" + f(x) + " " + f(y - s) + " L" + f(x + s * 0.3) + " " + f(y) + " L" + f(x) + " " + f(y + s) + " L" + f(x - s * 0.3) + " " + f(y) + " Z M" + f(x - s) + " " + f(y) + " L" + f(x) + " " + f(y + s * 0.3) + " L" + f(x + s) + " " + f(y) + " L" + f(x) + " " + f(y - s * 0.3) + " Z",
      o: "0.9",
    };
  });
  const mA = current === 7 ? (b && b.tier === 7 ? age : 1e9) : -1,
    pz = mA >= 0 ? back(clamp((mA - 200) / 600)) : 0;
  const wob = b && age < 500 ? Math.sin(age * 0.04) * 6 * (1 - age / 500) : 0;
  return {
    ...common,
    gems,
    stars,
    clearX: f(56 * clear + wob),
    clearY: f(76 * clear + wob),
    prizeO: pz > 0 ? 1 : 0,
    prizeTf: "translate(106 92) scale(" + pz.toFixed(3) + ")",
    prizeTxt: "position: absolute; left: 66px; top: 72px; width: 80px; text-align: center; font-family: Cinzel, Georgia, serif; font-weight: 700; font-size: 34px; line-height: 40px; color: #FFF6DA; text-shadow: 0 0 12px rgba(255,214,120,0.9); opacity: " + clamp(pz).toFixed(2) + "; transform: scale(" + pz.toFixed(3) + ")",
    confetti: confettiAt(10, 224, 60, 55, ["#D9B062", "#F7C6E0", "#9A6BD8", "#FFFFFF", "#4A8CFF"]),
  };
}

export default function Mirror(props: WidgetProps) {
  const uid = useId().replace(/:/g, "");
  const glassId = "glass-" + uid;
  const fogId = "fog-" + uid;
  const K = useWidgetKit(props);
  const v = rv(K);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #2A1E33; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 18, background: "radial-gradient(120% 90% at 50% 20%, #43305A 0%, #241A2E 100%)", boxShadow: "inset 0 0 0 1px rgba(217,176,98,0.25), 0 20px 44px rgba(0,0,0,0.5)", color: "#F3E6D2" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Cinzel', Georgia, serif", fontSize: 28, lineHeight: 1, color: "#D9B062", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>Clears a bit per $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#F3E6D2" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 176 }}>
          <svg width="212" height="176" viewBox="0 0 212 176" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <defs>
              <radialGradient id={glassId} cx="50%" cy="40%" r="70%">
                <stop offset="0" stopColor="#F7C6E0" />
                <stop offset="0.55" stopColor="#9A6BD8" />
                <stop offset="1" stopColor="#3B2A6B" />
              </radialGradient>
              <mask id={fogId}>
                <rect x="0" y="0" width="212" height="176" fill="#FFFFFF" />
                <ellipse cx="106" cy="92" rx={v.clearX} ry={v.clearY} fill="#000000" />
              </mask>
            </defs>
            <path d="M86 150 L80 170 L132 170 L126 150 Z" fill="#B38B3E" stroke="#5A3F1A" strokeWidth="1.4" />
            <ellipse cx="106" cy="92" rx="46" ry="62" fill={`url(#${glassId})`} />
            {v.stars.map((s, i) => (
              <path key={i} d={s.d} fill="#FFFFFF" fillOpacity={s.o} />
            ))}
            <g opacity={v.prizeO} transform={v.prizeTf}>
              <circle cx="0" cy="0" r="26" fill="#FFE9A8" fillOpacity="0.25" />
            </g>
            <g mask={`url(#${fogId})`}>
              <ellipse cx="106" cy="92" rx="46" ry="62" fill="#E7DDEF" fillOpacity="0.93" />
              <path d="M70 70 q12 -8 24 0 q12 -8 24 0 M84 110 q12 -8 24 0 q12 -8 24 0 M66 130 q10 -6 20 0" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" strokeOpacity="0.8" />
            </g>
            <ellipse cx="106" cy="92" rx="50" ry="66" fill="none" stroke="#D9B062" strokeWidth="8" />
            <ellipse cx="106" cy="92" rx="50" ry="66" fill="none" stroke="#5A3F1A" strokeWidth="1" strokeOpacity="0.6" />
            <ellipse cx="106" cy="92" rx="46" ry="62" fill="none" stroke="#5A3F1A" strokeWidth="1.2" />
            <path d="M96 24 Q106 12 116 24 Q106 20 96 24 Z" fill="#D9B062" stroke="#5A3F1A" strokeWidth="1" />
            {v.gems.map((g, i) => (
              <g key={i} transform={g.tf}>
                {g.rays.map((r, j) => (
                  <path key={j} d={r.d} stroke={r.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={r.o} />
                ))}
                <circle cx="0" cy="0" r={g.halo} fill={g.c} fillOpacity="0.3" />
                <path d="M0 -5.5 L5 0 L0 5.5 L-5 0 Z" fill={g.fill} stroke="#5A3F1A" strokeWidth="1" />
              </g>
            ))}
          </svg>
          <span style={css(v.prizeTxt)}>7%</span>
          {v.gems.map((g, i) => (
            <span key={i} style={css(g.txt)}>{g.label}</span>
          ))}
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                clears it to <b style={{ color: "#D9B062" }}>{v.nextLabel}</b>
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#D9B062" }}>You look amazing! 7% off</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#F3E6D2" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-mirror" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-mirror" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
