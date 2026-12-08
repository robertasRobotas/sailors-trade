"use client";

import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Ray, type WidgetProps } from "./kit";
import "./Striker.css";

/** High striker (strength tester) unlock. Ported from design-source/Striker.dc.html. */

function rv(K: Kit) {
  const { f, t, shown, max, tiers, next, current, b, age, pa, clamp, out3, back, bursting, popOf, confettiAt, common } = K;
  const fr = clamp(shown / max);
  const tierP = (x: { amount: number }) => clamp((shown - (x.amount - 1000)) / 1000);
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
  const heat = ["#3F7FFF", "#6A68F2", "#9A5BE4", "#D052B0", "#F04C7A", "#F05A34", "#D7262E"];
  const segY = (i: number) => 156 - i * 17.4;
  const segs = tiers.map((x) => {
    const i = x.pct,
      isR = shown >= x.amount,
      isN = !!(next && next.pct === i),
      y = segY(i) + 1.2;
    return {
      y: f(y),
      c: heat[i - 1],
      o: isR ? 1 : isN ? (0.18 + 0.3 * tierP(x)).toFixed(3) : 0.12,
      label: i + "%",
      rays: i < 7 ? sparks(i, 103, y + 7.5, 8, 18, 30, [heat[i - 1], "#F4B92F"], 120) : [],
      txt: lbl(i, 126, y + 1, "font-family: Rye, Georgia, serif; font-size: 10px; line-height: 13px", "color: #D7262E; font-size: 12px", "color: #3A1D14", "color: #A8968A", "left center"),
    };
  });
  const target = (i: number) => (i >= 7 ? 31 : i ? segY(i) + 8.7 : 150);
  const nP = next ? tierP(next) : 0;
  let py = target(current),
    trail = "";
  const puckC = current ? heat[current - 1] : "#B9B0A8";
  if (b && age < 700) {
    const p = clamp(age / 520),
      from = 150,
      to = target(b.tier);
    py = from + (to - from) * back(p);
    if (p < 0.6) {
      const tail = Math.min(from, py + 30);
      trail = "M103 " + f(py + 8) + " L103 " + f(tail);
    }
  }
  let ha = -105 * out3(nP) - (next ? Math.sin(t * 0.01) * 2 * nP : 0);
  if (b && age < 160) ha = -105 * (1 - age / 160);
  const whoosh: { d: string; o: string }[] = [];
  if (b && age < 260)
    for (let j = 0; j < 3; j++) {
      const r = 34 + j * 8,
        a0 = -1.2,
        a1 = -0.15,
        o = (1 - age / 260) * (0.6 - j * 0.15);
      whoosh.push({
        d: "M" + f(10 + Math.cos(a0) * r) + " " + f(160 + Math.sin(a0) * r) + " A" + r + " " + r + " 0 0 1 " + f(10 + Math.cos(a1) * r) + " " + f(160 + Math.sin(a1) * r),
        o: o.toFixed(3),
      });
    }
  const ring = !next ? (b && b.tier === 7 ? clamp((age - 380) / 1200) : 1) : 0;
  const bellR = ring > 0 && ring < 1 ? Math.sin(ring * 40) * 14 * (1 - ring) : 0;
  const shk = b && age > 140 && age < 340 ? Math.sin(age * 0.12) * 2 * (1 - (age - 140) / 200) : 0;
  return {
    ...common,
    segs,
    puck: "translate(103 " + f(py) + ")",
    puckC,
    trail,
    hammer: "translate(10 160) rotate(" + f(ha) + ")",
    whoosh,
    bell: "translate(103 12) rotate(" + f(bellR) + " 0 -14)",
    bellRays: sparks(7, 103, 10, 12, 20, 36, ["#F4B92F", "#D7262E", "#3A1D14"], 380),
    hitRays: b && age < 500 ? sparks(b.tier, 56, 156, 7, 6, 18, ["#F4B92F", "#D7262E"]).filter((_r, j) => j < 5) : [],
    shake: "translateY(" + f(shk) + "px)",
    pow: Math.round(fr * 100) + "%",
    powC: K.heatColor(fr),
    confetti: confettiAt(10, 224, 60, 55, ["#D7262E", "#F4B92F", "#3F7FFF", "#FFFFFF", "#9A5BE4"]),
  };
}

export default function Striker(props: WidgetProps) {
  const K = useWidgetKit(props);
  const v = rv(K);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #2A1712; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 14, background: "#FFF4E2", boxShadow: "0 18px 40px rgba(0,0,0,0.45)", color: "#3A1D14", border: "2px solid #3A1D14" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "Rye, Georgia, serif", fontSize: 21, lineHeight: 1, color: "#D7262E", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>Swing harder every $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#3A1D14" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 176, transform: v.shake }}>
          <svg width="212" height="176" viewBox="0 0 212 176" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <path d="M10 166 L202 166" stroke="#3A1D14" strokeWidth="2" />
            <path d="M86 32 L86 156 M120 32 L120 156" stroke="#3A1D14" strokeWidth="1.6" />
            <rect x="88" y="30" width="30" height="126" fill="#FFFFFF" stroke="#3A1D14" strokeWidth="1.6" />
            {v.segs.map((s, i) => (
              <rect key={i} x="91" y={s.y} width="24" height="15" rx="2" fill={s.c} fillOpacity={s.o} />
            ))}
            <path d="M103 30 L103 156" stroke="#3A1D14" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="2 3" />
            <g transform={v.bell}>
              <path d="M-15 8 Q-15 -14 0 -14 Q15 -14 15 8 L18 12 L-18 12 Z" fill="#F4B92F" stroke="#3A1D14" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M-9 -4 Q-8 -10 -2 -11" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="2" fill="none" strokeLinecap="round" />
              <circle cx="0" cy="15" r="3" fill="#3A1D14" />
            </g>
            {v.bellRays.map((r, i) => (
              <path key={i} d={r.d} stroke={r.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={r.o} />
            ))}
            <g transform={v.puck}>
              <rect x="-12" y="-6" width="24" height="12" rx="6" fill={v.puckC} stroke="#3A1D14" strokeWidth="1.6" />
              <path d="M-7 -2 h8" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
            </g>
            <path d={v.trail} stroke={v.puckC} strokeOpacity="0.45" strokeWidth="10" strokeLinecap="round" fill="none" />
            <rect x="74" y="156" width="58" height="10" rx="2" fill="#D7262E" stroke="#3A1D14" strokeWidth="1.6" />
            <rect x="40" y="158" width="30" height="8" rx="3" fill="#8A8F9A" stroke="#3A1D14" strokeWidth="1.4" />
            <path d="M44 158 h22" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1.2" />
            <g transform={v.hammer}>
              <path d="M0 0 L46 0" stroke="#9A5A2C" strokeWidth="5" strokeLinecap="round" />
              <path d="M0 0 L46 0" stroke="#3A1D14" strokeWidth="7" strokeLinecap="round" strokeOpacity="0.25" />
              <rect x="42" y="-12" width="16" height="17" rx="3" fill="#5B6270" stroke="#3A1D14" strokeWidth="1.6" />
              <rect x="44" y="-10" width="3" height="13" fill="#FFFFFF" fillOpacity="0.35" />
            </g>
            {v.whoosh.map((w, i) => (
              <path key={i} d={w.d} stroke="#3A1D14" strokeOpacity={w.o} strokeWidth="1.6" fill="none" strokeLinecap="round" />
            ))}
            {v.segs.map((s, i) => (
              <g key={i}>
                {s.rays.map((r, j) => (
                  <path key={j} d={r.d} stroke={r.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={r.o} />
                ))}
              </g>
            ))}
            {v.hitRays.map((r, i) => (
              <path key={i} d={r.d} stroke={r.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={r.o} />
            ))}
          </svg>
          {v.segs.map((s, i) => (
            <span key={i} style={css(s.txt)}>{s.label}</span>
          ))}
          <span style={{ position: "absolute", left: 4, top: 40, width: 74, textAlign: "right", fontFamily: "Rye, Georgia, serif", fontSize: 9, lineHeight: "12px", color: "#3A1D14", opacity: 0.75 }}>POWER</span>
          <span style={{ position: "absolute", left: 4, top: 54, width: 74, textAlign: "right", fontFamily: "Rye, Georgia, serif", fontSize: 16, lineHeight: "18px", color: v.powC }}>{v.pow}</span>
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                to hit <b style={{ color: "#D7262E" }}>{v.nextLabel}</b>
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#D7262E" }}>Ding! 7% off</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#FFF4E2" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-striker" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-striker" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
