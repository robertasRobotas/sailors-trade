"use client";

import { useId } from "react";
import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Ray, type WidgetProps } from "./kit";
import "./Perfume.css";

/** Perfume bottle unlock. Ported from design-source/Perfume.dc.html. */

function rv(K: Kit) {
  const { f, t, shown, max, tiers, next, current, b, age, pa, clamp, out3, bursting, popOf, confettiAt, common, heatColor } = K;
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
  const top = 52,
    bot = 150,
    lvl = bot - (bot - top) * fr;
  const amp = 1.6 + (b && age < 800 ? 2.5 * (1 - age / 800) : 0);
  let surf = "M60 " + f(lvl);
  for (let x = 60; x <= 152; x += 4) surf += " L" + x + " " + f(lvl + Math.sin(x * 0.12 + t * 0.004) * amp);
  const liquid = surf + " L152 160 L60 160 Z";
  const liqC = heatColor(fr * 0.9 + 0.1);
  const bubbles = Array.from({ length: 5 }, (_, j) => {
    const ph = (t * 0.0004 * (0.6 + r2(j, 1)) + r2(j, 2)) % 1;
    return { x: f(80 + r2(j, 3) * 52), y: f(bot - (bot - lvl) * ph), r: f(1 + r2(j, 4) * 1.5) };
  });
  const sq = b && age < 400 ? Math.sin((Math.PI * age) / 400) : 0;
  const bulb = "translate(44 62) scale(" + (1 - 0.18 * sq).toFixed(3) + " " + (1 + 0.08 * sq).toFixed(3) + ")";
  const mist: { x: string; y: string; r: string; c: string; o: string }[] = [];
  if (b && age > 120 && age < 1300) {
    const n = b.tier === 7 ? 26 : 16;
    for (let j = 0; j < n; j++) {
      const q = clamp((age - 120 - j * 14) / 900);
      if (q <= 0) continue;
      const a = -0.25 + (r2(j, 5) - 0.5) * 0.9,
        d = 10 + 70 * out3(q) * (0.5 + r2(j, 6) * 0.6);
      mist.push({ x: f(126 + Math.cos(a) * d), y: f(24 + Math.sin(a) * d - 10 * q), r: f(1.5 + 4 * q), c: heatColor((b.tier - 1) / 6), o: ((1 - q) * 0.45).toFixed(2) });
    }
  }
  const ticks = tiers.map((x) => {
    const i = x.pct,
      y = bot - ((bot - top) * i) / 7,
      isR = shown >= x.amount;
    return {
      d: "M144 " + f(y) + " L152 " + f(y),
      o: isR ? 0.9 : 0.35,
      label: i + "%",
      rays: sparks(i, 148, y, 7, 6, 14, ["#B5586E", "#D9B062"]),
      txt: lbl(i, 156, y - 7, "font-family: Cormorant Garamond, Georgia, serif; font-weight: 700; font-size: 12px; line-height: 14px", "color: #B5586E; font-size: 15px", "color: #3A2530", "color: #3A2530", "left center"),
    };
  });
  const mA = current === 7 ? (b && b.tier === 7 ? age : 1e9) : -1;
  const glints =
    mA >= 0
      ? [[76, 70], [132, 96], [104, 128], [122, 62]].map((g, j) => {
          const s = 3 + 3 * Math.max(0, Math.sin(t * 0.004 + j * 1.7));
          return {
            d: "M" + g[0] + " " + f(g[1] - s) + " L" + f(g[0] + s * 0.3) + " " + f(g[1] - s * 0.3) + " L" + f(g[0] + s) + " " + g[1] + " L" + f(g[0] + s * 0.3) + " " + f(g[1] + s * 0.3) + " L" + g[0] + " " + f(g[1] + s) + " L" + f(g[0] - s * 0.3) + " " + f(g[1] + s * 0.3) + " L" + f(g[0] - s) + " " + g[1] + " L" + f(g[0] - s * 0.3) + " " + f(g[1] - s * 0.3) + " Z",
            o: "0.95",
          };
        })
      : [];
  return {
    ...common,
    liquid,
    surf,
    liqC,
    bubbles,
    bulb,
    mist,
    ticks,
    glints,
    capTf: "translate(0 " + f(sq * 1.5) + ")",
    confetti: confettiAt(10, 224, 60, 55, ["#B5586E", "#D9B062", "#F0DDE0", "#9B6BFF", "#FFFFFF"]),
  };
}

const BOTTLE = "M70 62 Q70 50 84 50 L96 50 L96 40 L116 40 L116 50 L128 50 Q142 50 142 62 L142 140 Q142 150 132 150 L80 150 Q70 150 70 140 Z";

export default function Perfume(props: WidgetProps) {
  const uid = useId().replace(/:/g, "");
  const botId = "bot-" + uid;
  const K = useWidgetKit(props);
  const v = rv(K);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #F6E9EA; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 18, background: "linear-gradient(180deg, #FFFAF8 0%, #FBEFEF 100%)", boxShadow: "0 16px 36px rgba(120,60,80,0.16), inset 0 0 0 1px rgba(58,37,48,0.08)", color: "#3A2530" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 34, lineHeight: 1, color: "#3A2530", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>A spritz per $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#3A2530" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 166 }}>
          <svg width="212" height="166" viewBox="0 0 212 166" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <ellipse cx="106" cy="154" rx="46" ry="5" fill="#3A2530" fillOpacity="0.1" />
            <clipPath id={botId}>
              <path d={BOTTLE} />
            </clipPath>
            <path d={BOTTLE} fill="#FFFFFF" fillOpacity="0.55" />
            <g clipPath={`url(#${botId})`}>
              <path d={v.liquid} fill={v.liqC} fillOpacity="0.75" />
              <path d={v.surf} stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.4" fill="none" />
              {v.bubbles.map((q, i) => (
                <circle key={i} cx={q.x} cy={q.y} r={q.r} fill="#FFFFFF" fillOpacity="0.55" />
              ))}
            </g>
            <path d={BOTTLE} fill="none" stroke="#3A2530" strokeWidth="1.6" />
            <path d="M78 66 L78 136" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeOpacity="0.7" />
            <path d="M86 70 L86 96" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.5" />
            <g transform={v.capTf}>
              <rect x="92" y="14" width="28" height="27" rx="4" fill="#D9B062" stroke="#3A2530" strokeWidth="1.6" />
              <path d="M98 16 v23 M106 16 v23 M114 16 v23" stroke="#3A2530" strokeOpacity="0.2" />
              <rect x="119" y="22" width="7" height="5" rx="1" fill="#B38B3E" stroke="#3A2530" strokeWidth="1.2" />
              <path d="M92 30 Q72 30 66 42 Q62 50 52 52" stroke="#3A2530" strokeWidth="1.6" fill="none" />
            </g>
            <g transform={v.bulb}>
              <ellipse cx="0" cy="0" rx="10" ry="13" fill="#B5586E" stroke="#3A2530" strokeWidth="1.6" />
              <path d="M-2 13 L-4 24 M2 13 L4 24 M0 13 L0 26" stroke="#D9B062" strokeWidth="1.2" />
            </g>
            {v.mist.map((q, i) => (
              <circle key={i} cx={q.x} cy={q.y} r={q.r} fill={q.c} fillOpacity={q.o} />
            ))}
            {v.ticks.map((k, i) => (
              <g key={i}>
                <path d={k.d} stroke="#3A2530" strokeOpacity={k.o} strokeWidth="1.2" />
                {k.rays.map((r, j) => (
                  <path key={j} d={r.d} stroke={r.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={r.o} />
                ))}
              </g>
            ))}
            {v.glints.map((g, i) => (
              <path key={i} d={g.d} fill="#FFFFFF" fillOpacity={g.o} />
            ))}
          </svg>
          {v.ticks.map((k, i) => (
            <span key={i} style={css(k.txt)}>{k.label}</span>
          ))}
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                to fill to <b style={{ color: "#B5586E" }}>{v.nextLabel}</b>
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#B5586E" }}>Signature scent! 7% off</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#3A2530" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-perfume" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-perfume" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
