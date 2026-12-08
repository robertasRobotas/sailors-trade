"use client";

import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Ray, type WidgetProps } from "./kit";
import "./Marble.css";

/** Marble run unlock. Ported from design-source/Marble.dc.html. */

function rv(K: Kit) {
  const { f, shown, tiers, next, current, b, age, pa, clamp, out3, bursting, popOf, confettiAt, common } = K;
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
  const Y = (k: number) => 10 + k * 21,
    L = 34,
    Rr = 178;
  const ramp = (k: number): number[][] => {
    const y = Y(k);
    return k % 2 === 0
      ? [
          [L, y],
          [Rr, y + 7],
        ]
      : [
          [Rr, y],
          [L, y + 7],
        ];
  };
  const ramps = tiers.map((x) => {
    const i = x.pct,
      k = i - 1,
      isR = shown >= x.amount,
      r = ramp(k),
      e = r[1];
    const ring = bursting(i) ? Math.sin(age * 0.05) * 25 * (1 - clamp(age / 900)) : 0;
    const bx = e[0] + (k % 2 === 0 ? 8 : -8),
      by = e[1] - 2;
    return {
      d: "M" + r[0][0] + " " + r[0][1] + " L" + e[0] + " " + e[1],
      c: isR ? K.heatColor(k / 6) : "#E8D3A8",
      bell: "translate(" + bx + " " + by + ") rotate(" + f(ring) + " 0 -8)",
      bc: isR ? "#FFC93C" : "#D9CBB0",
      rays: sparks(i, bx, by, 8, 7, 16, ["#FFC93C", "#2E7DD7", "#E8402E"]),
      label: i + "%",
      txt: lbl(
        i,
        k % 2 === 0 ? 192 : 0,
        by - 7,
        "width: 22px; text-align: " + (k % 2 === 0 ? "left" : "right") + "; font-family: Chango, system-ui, sans-serif; font-size: 8px; line-height: 12px",
        "color: #2E7DD7; font-size: 9px",
        "color: #2D2A26",
        "color: #B5A88E",
        k % 2 === 0 ? "left center" : "right center",
      ),
    };
  });
  let pos: number[];
  const k0 = Math.min(6, current);
  if (b && age < 320 && b.tier <= 6) {
    const r = ramp(b.tier - 1),
      n = ramp(b.tier),
      q = age / 320;
    pos = [r[1][0] + (n[0][0] - r[1][0]) * 0, r[1][1] - 6 + (n[0][1] - r[1][1]) * q * q];
  } else if (current >= 7) {
    const q = b && b.tier === 7 ? clamp(age / 500) : 1,
      r = ramp(6);
    pos = [r[1][0] + (106 - r[1][0]) * q, r[1][1] - 6 + (160 - r[1][1]) * q * q];
  } else {
    const r = ramp(k0),
      p = next ? tierP(next) : 0;
    pos = [r[0][0] + (r[1][0] - r[0][0]) * p, r[0][1] + (r[1][1] - r[0][1]) * p - 6];
  }
  return {
    ...common,
    ramps,
    mx: f(pos[0]),
    my: f(pos[1]),
    mhx: f(pos[0] - 1.8),
    mhy: f(pos[1] - 1.8),
    confetti: confettiAt(10, 224, 60, 55, ["#2E7DD7", "#E8402E", "#FFC93C", "#4CAF50", "#2D2A26"]),
  };
}

export default function Marble(props: WidgetProps) {
  const K = useWidgetKit(props);
  const v = rv(K);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #FFF0C9; background-image: radial-gradient(rgba(230,120,40,0.14) 1.4px, transparent 1.8px); background-size: 14px 14px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 18, background: "#FFFCF2", boxShadow: "0 0 0 2px #2D2A26, 0 5px 0 2px #2D2A26, 0 20px 36px rgba(80,50,10,0.2)", color: "#2D2A26" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Chango', system-ui, sans-serif", fontSize: 24, lineHeight: 1, color: "#2E7DD7", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>A bell rings per $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#2D2A26" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 172 }}>
          <svg width="212" height="172" viewBox="0 0 212 172" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <rect x="26" y="2" width="4" height="168" fill="#C9A26B" />
            <rect x="182" y="2" width="4" height="168" fill="#C9A26B" />
            {v.ramps.map((r, i) => (
              <g key={i}>
                <path d={r.d} stroke="#2D2A26" strokeWidth="6" strokeLinecap="round" />
                <path d={r.d} stroke={r.c} strokeWidth="3.6" strokeLinecap="round" />
                <g transform={r.bell}>
                  <path d="M0 -8 L0 -4" stroke="#2D2A26" strokeWidth="1.2" />
                  <path d="M-5 4 Q-5 -4 0 -4 Q5 -4 5 4 Z" fill={r.bc} stroke="#2D2A26" strokeWidth="1.2" />
                  <circle cx="0" cy="5.5" r="1.4" fill="#2D2A26" />
                </g>
                {r.rays.map((ray, j) => (
                  <path key={j} d={ray.d} stroke={ray.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={ray.o} />
                ))}
              </g>
            ))}
            <path d="M86 156 L92 170 L120 170 L126 156" fill="#2E7DD7" stroke="#2D2A26" strokeWidth="1.6" strokeLinejoin="round" />
            <circle cx={v.mx} cy={v.my} r="5.5" fill="#E8402E" stroke="#2D2A26" strokeWidth="1.3" />
            <circle cx={v.mhx} cy={v.mhy} r="1.6" fill="#FFFFFF" fillOpacity="0.85" />
          </svg>
          {v.ramps.map((r, i) => (
            <span key={i} style={css(r.txt)}>{r.label}</span>
          ))}
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                to ring bell <b style={{ color: "#2E7DD7" }}>{v.nextLabel}</b>
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#2E7DD7" }}>Ding ding ding! 7% off</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#2D2A26" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-marble" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-marble" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
