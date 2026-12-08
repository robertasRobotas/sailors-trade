"use client";

import { useId } from "react";
import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Ray, type WidgetProps } from "./kit";
import "./Espresso.css";

/** Espresso machine unlock. Ported from design-source/Espresso.dc.html. */

function rv(K: Kit) {
  const { f, t, shown, max, tiers, next, current, b, age, pa, clamp, out3, bursting, popOf, confettiAt, common } = K;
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
  const LX = (k: number) => 82 + k * 17;
  const lamps = tiers.map((x) => {
    const i = x.pct,
      k = i - 1,
      isR = shown >= x.amount,
      isN = !!(next && next.pct === i);
    return {
      x: f(LX(k)),
      c: isR ? "#FFE27A" : isN ? "#7A0A1C" : "#5C0715",
      g: isR ? f(6 + Math.sin(t * 0.006 + k)) : 0,
      rays: sparks(i, LX(k), 30, 8, 6, 14, ["#FFE27A", "#FFFFFF"]),
      label: i + "%",
      txt: lbl(i, LX(k) - 10, 36, "width: 20px; text-align: center; font-family: Archivo, system-ui, sans-serif; font-weight: 800; font-size: 7.5px; line-height: 10px", "color: #FFE27A; font-size: 8.5px", "color: #FFE1E6", "color: #FF9AAB"),
    };
  });
  const a = ((-130 + 260 * fr + (Math.abs(K.cart - shown) > 0.5 ? Math.sin(t * 0.05) * 3 : 0)) * Math.PI) / 180;
  const needle = "M44 66 L" + f(44 + Math.sin(a) * 13) + " " + f(66 - Math.cos(a) * 13);
  const flowing = Math.abs(K.cart - shown) > 0.5 || (b && age < 900);
  const lvl = 158 - 36 * fr;
  const w1 = Math.sin(t * 0.03) * 0.6;
  const streams =
    flowing && fr < 1
      ? "M100 88 Q" + f(100 + w1) + " " + f((88 + lvl) / 2) + " " + f(102) + " " + f(lvl) + " M112 88 Q" + f(112 - w1) + " " + f((88 + lvl) / 2) + " " + f(110) + " " + f(lvl)
      : "";
  const crema = f(3 + 3 * fr);
  const steam: { x: string; y: string; r: string; o: string }[] = [];
  if (b && age < 1100)
    for (let j = 0; j < 8; j++) {
      const q = clamp((age - j * 40) / 900);
      if (q > 0) steam.push({ x: f(190 - j * 3 + Math.sin(q * 6 + j) * 4), y: f(4 - q * 30), r: f(2 + q * 6), o: ((1 - q) * 0.7).toFixed(2) });
    }
  const mA = current === 7 ? (b && b.tier === 7 ? age : 1e9) : -1;
  if (mA >= 0)
    for (let j = 0; j < 3; j++) {
      const ph = (t * 0.0006 + j / 3) % 1;
      steam.push({ x: f(98 + j * 8 + Math.sin(ph * 6 + j) * 3), y: f(114 - ph * 22), r: f(2 + ph * 4), o: (Math.sin(Math.PI * ph) * 0.5).toFixed(2) });
    }
  return {
    ...common,
    lamps,
    needle,
    heat: K.heatColor(fr),
    streams,
    lvl: f(lvl),
    crema,
    steam,
    confetti: confettiAt(10, 224, 60, 55, ["#C8102E", "#FFE27A", "#C98A4E", "#F2EDE6", "#2A2421"]),
  };
}

export default function Espresso(props: WidgetProps) {
  const uid = useId().replace(/:/g, "");
  const chromeId = "chrome-" + uid;
  const cupId = "cupc-" + uid;
  const K = useWidgetKit(props);
  const v = rv(K);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #2A2421; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";
  const chrome = `url(#${chromeId})`;

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 16, background: "#F2EDE6", boxShadow: "0 18px 40px rgba(0,0,0,0.45)", color: "#2A2421" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Archivo', system-ui, sans-serif", fontSize: 30, lineHeight: 1, color: "#2A2421", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>A shot per $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#2A2421" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 176 }}>
          <svg width="212" height="176" viewBox="0 0 212 176" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <defs>
              <linearGradient id={chromeId} x1="0" x2="1">
                <stop offset="0" stopColor="#8E959D" />
                <stop offset="0.35" stopColor="#F4F6F8" />
                <stop offset="0.6" stopColor="#B9C0C7" />
                <stop offset="1" stopColor="#6E757C" />
              </linearGradient>
            </defs>
            <rect x="14" y="4" width="184" height="86" rx="10" fill="#C8102E" stroke="#2A2421" strokeWidth="1.6" />
            <rect x="14" y="4" width="184" height="16" rx="8" fill={chrome} stroke="#2A2421" strokeWidth="1.4" />
            {v.lamps.map((l, i) => (
              <g key={i}>
                <circle cx={l.x} cy="30" r="4" fill={l.c} stroke="#2A2421" strokeWidth="1" />
                <circle cx={l.x} cy="30" r={l.g} fill={l.c} fillOpacity="0.3" />
                {l.rays.map((r, j) => (
                  <path key={j} d={r.d} stroke={r.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={r.o} />
                ))}
              </g>
            ))}
            <circle cx="44" cy="66" r="17" fill="#F7F3EC" stroke="#2A2421" strokeWidth="1.6" />
            <path d="M33 72 A12 12 0 1 1 55 72" fill="none" stroke="#2A2421" strokeOpacity="0.3" strokeWidth="3" />
            <path d={v.needle} stroke={v.heat} strokeWidth="2" strokeLinecap="round" />
            <circle cx="44" cy="66" r="2" fill="#2A2421" />
            <rect x="86" y="62" width="40" height="14" rx="3" fill={chrome} stroke="#2A2421" strokeWidth="1.4" />
            <path d="M84 76 h44 l-4 8 h-36 Z" fill="#3A322D" stroke="#2A2421" strokeWidth="1.2" />
            <path d="M126 80 L182 86" stroke="#2A2421" strokeWidth="7" strokeLinecap="round" />
            <path d="M100 84 v4 M112 84 v4" stroke="#2A2421" strokeWidth="2.5" />
            <path d={v.streams} stroke="#6B3E22" strokeWidth="2" strokeLinecap="round" />
            <rect x="10" y="160" width="192" height="8" rx="3" fill={chrome} stroke="#2A2421" strokeWidth="1.2" />
            <clipPath id={cupId}>
              <path d="M84 118 L128 118 L124 158 L88 158 Z" />
            </clipPath>
            <g clipPath={`url(#${cupId})`}>
              <rect x="80" y={v.lvl} width="52" height="60" fill="#5A2E16" />
              <rect x="80" y={v.lvl} width="52" height={v.crema} fill="#C98A4E" />
            </g>
            <path d="M84 118 L128 118 L124 158 L88 158 Z" fill="#FFFFFF" fillOpacity="0.18" stroke="#2A2421" strokeWidth="1.6" />
            <path d="M126 126 q10 0 10 10 q0 10 -12 10" stroke="#2A2421" strokeWidth="2" fill="none" />
            {v.steam.map((w, i) => (
              <circle key={i} cx={w.x} cy={w.y} r={w.r} fill="#FFFFFF" fillOpacity={w.o} />
            ))}
          </svg>
          {v.lamps.map((l, i) => (
            <span key={i} style={css(l.txt)}>{l.label}</span>
          ))}
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'Archivo', system-ui, sans-serif", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                pulls shot <b style={{ color: "#C8102E" }}>{v.nextLabel}</b>
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'Archivo', system-ui, sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#C8102E" }}>Perfect crema! 7% off</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#F2EDE6" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-espresso" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-espresso" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
