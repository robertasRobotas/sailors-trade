"use client";

import { useId } from "react";
import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Ray, type WidgetProps } from "./kit";
import "./Crowd.css";

/** Friends crowd unlock. Ported from design-source/Crowd.dc.html. */

function rv(K: Kit, uid: string) {
  const { f, t, shown, tiers, next, current, b, age, pa, clamp, out3, bursting, popOf, confettiAt, common, heatColor } = K;
  const r2 = (i: number, k: number) => {
    const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
    return v - Math.floor(v);
  };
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
  const X = (k: number) => 16 + k * 30,
    base = 62;
  const skins = ["#F2C9A0", "#8D5A3B", "#E8B48A", "#5C3A24", "#F5D3B5", "#B57B52", "#D9A07A"];
  const hairC = ["#2A2140", "#1A1410", "#C0662B", "#1A1410", "#E8C15A", "#2A2140", "#6B3A1E"];
  const hairs = [
    "M-9 4 Q-9 -6 0 -6 Q9 -6 9 4 Q4 -1 -9 4 Z",
    "M-10 8 Q-12 -8 0 -6 Q12 -8 10 8 Q8 -1 0 -1 Q-8 -1 -10 8 Z",
    "M-9 3 Q-6 -7 4 -5 Q10 -3 9 3 Q2 -2 -9 3 Z",
    "M-8 0 a8 7 0 0 1 16 0 Z M-4 -6 a5 5 0 0 1 8 0 a4 4 0 0 1 -8 0 Z",
    "M-10 12 Q-12 -8 0 -6 Q12 -8 10 12 L7 12 Q8 0 0 -1 Q-8 0 -7 12 Z",
    "M-9 2 Q-8 -6 0 -6 Q8 -6 9 2 L6 -1 L3 1 L0 -2 L-3 1 L-6 -1 Z",
    "M-9 4 Q-10 -6 0 -7 Q10 -6 9 4 Q0 -4 -9 4 Z M5 -8 a3 3 0 1 1 0.1 0 Z",
  ];
  const mA = current === 7 ? (b && b.tier === 7 ? age : 1e9) : -1;
  const ppl = tiers.map((x) => {
    const i = x.pct,
      k = i - 1,
      isR = shown >= x.amount,
      isN = !!(next && next.pct === i),
      p = isR ? 1 : isN ? tierP(x) : 0;
    const yy = base - 40 + (k % 2 ? 6 : 0),
      hop = bursting(i) ? -10 * Math.sin(Math.PI * clamp(age / 450)) : 0;
    const cheer = mA >= 0 ? Math.max(0, Math.sin(t * 0.012 + k)) * -5 : 0;
    let wave = 0,
      up = false;
    if (bursting(i)) {
      up = true;
      wave = Math.sin(age * 0.025) * 25;
    }
    if (mA >= 0) {
      up = true;
      wave = Math.sin(t * 0.02 + k) * 25;
    }
    const arm = up ? "M9 24 L" + f(9 + 9 * Math.sin(((20 + wave) * Math.PI) / 180)) + " " + f(24 - 16 * Math.cos(((20 + wave) * Math.PI) / 180)) : "M9 24 L11 34";
    const happy = isR && (bursting(i) || mA >= 0);
    // Clip ids carry a per-instance suffix so several widgets can share a page.
    const cid = "pc" + k + "-" + uid;
    return {
      tf: "translate(" + f(X(k)) + " " + f(yy + hop + cheer) + ") scale(" + popOf(i).toFixed(3) + ")",
      gO: isR ? 0 : isN ? (0.5 + 0.5 * pa).toFixed(2) : 0.7,
      cid,
      curl: "url(#" + cid + ")",
      cy: f(-12 + 54 * (1 - p)),
      arm,
      skin: skins[k],
      shirt: heatColor(k / 6),
      hair: hairs[k],
      hairC: hairC[k],
      mouth: happy ? "M-3.5 10 Q0 15 3.5 10 Z" : "M-3 10.5 Q0 13 3 10.5",
      rays: sparks(i, 0, 14, 9, 18, 28, ["#7B4AE2", "#F0508A", "#F2C14E"]),
      label: i + "%",
      txt: lbl(i, X(k) - 15, yy + 44, "width: 30px; text-align: center; font-family: Sora, system-ui, sans-serif; font-weight: 800; font-size: 10px; line-height: 13px", "color: #7B4AE2; font-size: 12px", "color: #2A2140", "color: #2A2140"),
    };
  });
  const hearts =
    mA >= 0
      ? Array.from({ length: 6 }, (_, j) => {
          const ph = (t * 0.0005 + j / 6) % 1,
            x0 = 20 + j * 34 + Math.sin(ph * 8 + j) * 5,
            y0 = 26 - ph * 30,
            s = 0.6 + 0.3 * r2(j, 2);
          return {
            d: "M" + f(x0) + " " + f(y0 + 4 * s) + " c" + f(-8 * s) + " " + f(-6 * s) + " " + f(-6 * s) + " " + f(-13 * s) + " 0 " + f(-9 * s) + " c" + f(6 * s) + " " + f(-4 * s) + " " + f(8 * s) + " " + f(3 * s) + " 0 " + f(9 * s) + " Z",
            o: (Math.sin(Math.PI * ph) * 0.85).toFixed(2),
          };
        })
      : [];
  return {
    ...common,
    ppl,
    hearts,
    confetti: confettiAt(10, 224, 60, 55, ["#7B4AE2", "#F0508A", "#F2C14E", "#4A8CFF", "#7FE3C3"]),
  };
}

export default function Crowd(props: WidgetProps) {
  const uid = useId().replace(/:/g, "");
  const K = useWidgetKit(props);
  const v = rv(K, uid);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #F3EEFB; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 20, background: "#FFFFFF", boxShadow: "0 16px 36px rgba(42,33,64,0.14), inset 0 0 0 1px rgba(42,33,64,0.07)", color: "#2A2140" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Sora', system-ui, sans-serif", fontSize: 28, lineHeight: 1, color: "#2A2140", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>A friend joins per $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#2A2140" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 96 }}>
          <svg width="212" height="96" viewBox="0 0 212 96" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            {v.ppl.map((p, i) => (
              <g key={i} transform={p.tf}>
                <g opacity={p.gO}>
                  <path d="M-13 40 Q-13 20 0 20 Q13 20 13 40 Z" fill="none" stroke="#2A2140" strokeOpacity="0.3" strokeDasharray="2.5 2.5" />
                  <circle cx="0" cy="6" r="9" fill="none" stroke="#2A2140" strokeOpacity="0.3" strokeDasharray="2.5 2.5" />
                </g>
                <clipPath id={p.cid}>
                  <rect x="-20" y={p.cy} width="40" height="70" />
                </clipPath>
                <g clipPath={p.curl}>
                  <path d={p.arm} stroke={p.skin} strokeWidth="5" strokeLinecap="round" fill="none" />
                  <path d="M-13 40 Q-13 20 0 20 Q13 20 13 40 Z" fill={p.shirt} stroke="#2A2140" strokeWidth="1.4" />
                  <circle cx="0" cy="6" r="9" fill={p.skin} stroke="#2A2140" strokeWidth="1.4" />
                  <path d={p.hair} fill={p.hairC} stroke="#2A2140" strokeWidth="1.2" strokeLinejoin="round" />
                  <circle cx="-3" cy="7" r="1.1" fill="#2A2140" />
                  <circle cx="3" cy="7" r="1.1" fill="#2A2140" />
                  <path d={p.mouth} stroke="#2A2140" strokeWidth="1.1" fill="none" strokeLinecap="round" />
                </g>
                {p.rays.map((r, j) => (
                  <path key={j} d={r.d} stroke={r.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={r.o} />
                ))}
              </g>
            ))}
            {v.hearts.map((h, i) => (
              <path key={i} d={h.d} fill="#F0508A" fillOpacity={h.o} />
            ))}
          </svg>
          {v.ppl.map((p, i) => (
            <span key={i} style={css(p.txt)}>{p.label}</span>
          ))}
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                brings friend <b style={{ color: "#7B4AE2" }}>{v.nextLabel}</b>
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#7B4AE2" }}>Squad complete! 7% off</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#2A2140" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-crowd" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-crowd" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
