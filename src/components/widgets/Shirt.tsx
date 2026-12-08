"use client";

import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Ray, type WidgetProps } from "./kit";
import "./Shirt.css";

/** Shirt button-sewing unlock. Ported from design-source/Shirt.dc.html. */

function rv(K: Kit, heatColor: (x: number) => string) {
  const { f, t, shown, tiers, next, current, b, age, pa, clamp, out3, back, bursting, popOf, confettiAt, common } = K;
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
  const tierP = (x: { amount: number }) => clamp((shown - (x.amount - 1000)) / 1000);
  const Y = (k: number) => 36 + k * 19,
    cx = 106;
  let needle = "translate(-99 -99)",
    tail = "";
  const btns = tiers.map((x) => {
    const i = x.pct,
      k = i - 1,
      isR = shown >= x.amount,
      isN = !!(next && next.pct === i),
      p = isN ? tierP(x) : 0;
    const pop = isR ? (bursting(i) ? back(clamp(age / 380)) : 1) : 1;
    const a1 = clamp(p * 2),
      a2 = clamp(p * 2 - 1);
    let thread = "";
    if (isR) thread = "M-2 -2 L2 2 M2 -2 L-2 2";
    else if (isN) {
      thread = "M-2 -2 L" + f(-2 + 4 * a1) + " " + f(-2 + 4 * a1);
      if (a2 > 0) thread += " M2 -2 L" + f(2 - 4 * a2) + " " + f(-2 + 4 * a2);
      const tipx = a2 > 0 ? 2 - 4 * a2 : -2 + 4 * a1,
        tipy = a2 > 0 ? -2 + 4 * a2 : -2 + 4 * a1,
        bob = Math.abs(Math.sin(t * 0.012)) * 6;
      needle = "translate(" + f(cx + tipx + 3) + " " + f(Y(k) + tipy - bob) + ") rotate(18)";
      tail = "M0 -23 Q14 -34 " + f(-tipx - 3) + " " + f(-tipy + bob - 4);
    }
    return {
      tf: "translate(" + cx + " " + Y(k) + ") scale(" + (pop * popOf(i)).toFixed(3) + ")",
      c: isR ? heatColor(k / 6) : "#FFFFFF",
      o: isR ? 1 : isN ? 0.9 : 0.5,
      so: isR ? 1 : isN ? 0.8 : 0.35,
      dash: isR ? "none" : "2 2",
      ho: isR || isN ? 0.9 : 0.2,
      thread,
      rays: sparks(i, 0, 0, 9, 9, 17, ["#B23A48", "#2B2A33", "#E2A100"]),
      label: i + "%",
      txt: lbl(i, 118, Y(k) - 7, "font-family: Playfair Display, Georgia, serif; font-weight: 800; font-size: 10px; line-height: 14px", "color: #B23A48; font-size: 12px", "color: #2B2A33", "color: #2B2A33", "left center"),
    };
  });
  const mA = current === 7 ? (b && b.tier === 7 ? age : 1e9) : -1;
  const drop = mA >= 0 ? back(clamp(mA / 600)) : 0,
    sw = mA >= 0 ? Math.sin(t * 0.004) * 8 * (mA > 1e8 ? 0.4 : 1) : 0;
  const tagTf = "translate(172 64) rotate(" + f(sw) + ") scale(" + drop.toFixed(3) + ")";
  const rad = (sw * Math.PI) / 180;
  const tagTxt =
    "position: absolute; left: " + f(172 - 12 + Math.sin(-rad) * 28 * drop) + "px; top: " + f(64 + 22 * drop) +
    "px; width: 24px; text-align: center; font-family: Playfair Display, Georgia, serif; font-weight: 800; font-size: 10px; line-height: 12px; color: #FFFDF9; opacity: " +
    clamp(drop).toFixed(2) + "; transform: rotate(" + f(sw) + "deg) scale(" + drop.toFixed(3) + ")";
  return {
    ...common,
    btns,
    needle,
    tail,
    tagTf,
    tagTxt,
    confetti: confettiAt(10, 224, 70, 55, ["#B23A48", "#DCE6F0", "#E2A100", "#2B2A33", "#4A8CFF"]),
  };
}

export default function Shirt(props: WidgetProps) {
  const K = useWidgetKit(props);
  const v = rv(K, K.heatColor);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #EDE7DF; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 14, background: "#FFFDF9", boxShadow: "0 16px 36px rgba(60,40,30,0.16), inset 0 0 0 1px rgba(43,42,51,0.08)", color: "#2B2A33" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 30, lineHeight: 1, color: "#2B2A33", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>A button per $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#2B2A33" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 172 }}>
          <svg width="212" height="172" viewBox="0 0 212 172" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <path d="M70 10 L88 4 Q106 16 124 4 L142 10 L186 36 L172 64 L152 54 L152 168 L60 168 L60 54 L40 64 L26 36 Z" fill="#DCE6F0" stroke="#2B2A33" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M152 54 L152 70 M60 54 L60 70" stroke="#2B2A33" strokeWidth="1.2" strokeOpacity="0.4" />
            <path d="M44 56 L30 40 M168 56 L182 40" stroke="#2B2A33" strokeWidth="1" strokeOpacity="0.25" strokeDasharray="2 2" />
            <rect x="99" y="22" width="14" height="146" fill="#CFDBE8" stroke="#2B2A33" strokeWidth="1" strokeOpacity="0.5" />
            <path d="M88 4 L106 24 L94 32 L80 10 Z" fill="#F4F7FB" stroke="#2B2A33" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M124 4 L106 24 L118 32 L132 10 Z" fill="#F4F7FB" stroke="#2B2A33" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M126 82 L144 82 L144 102 L135 106 L126 102 Z" fill="none" stroke="#2B2A33" strokeWidth="1" strokeOpacity="0.35" />
            {v.btns.map((g, i) => (
              <g key={i} transform={g.tf}>
                {g.rays.map((r, j) => (
                  <path key={j} d={r.d} stroke={r.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={r.o} />
                ))}
                <circle cx="0" cy="0" r="6" fill={g.c} fillOpacity={g.o} stroke="#2B2A33" strokeWidth="1.2" strokeOpacity={g.so} strokeDasharray={g.dash} />
                <circle cx="-2" cy="-2" r="0.9" fill="#2B2A33" fillOpacity={g.ho} />
                <circle cx="2" cy="-2" r="0.9" fill="#2B2A33" fillOpacity={g.ho} />
                <circle cx="-2" cy="2" r="0.9" fill="#2B2A33" fillOpacity={g.ho} />
                <circle cx="2" cy="2" r="0.9" fill="#2B2A33" fillOpacity={g.ho} />
                <path d={g.thread} stroke="#2B2A33" strokeWidth="1.1" strokeLinecap="round" />
              </g>
            ))}
            <g transform={v.needle}>
              <path d={v.tail} stroke="#B23A48" strokeWidth="1" fill="none" />
              <path d="M0 0 L0 -26" stroke="#8C93A0" strokeWidth="1.6" strokeLinecap="round" />
              <ellipse cx="0" cy="-23" rx="0.7" ry="2" fill="#FFFDF9" />
            </g>
            <g transform={v.tagTf}>
              <path d="M0 0 L0 12" stroke="#2B2A33" strokeWidth="0.8" />
              <path d="M-12 12 L12 12 L12 40 L0 46 L-12 40 Z" fill="#B23A48" stroke="#2B2A33" strokeWidth="1.2" strokeLinejoin="round" />
              <circle cx="0" cy="16" r="1.6" fill="#FFFDF9" />
            </g>
          </svg>
          <span style={css(v.tagTxt)}>7%</span>
          {v.btns.map((g, i) => (
            <span key={i} style={css(g.txt)}>{g.label}</span>
          ))}
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                sews on the <b style={{ color: "#B23A48" }}>{v.nextLabel}</b> button
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#B23A48" }}>Fully dressed! 7% off</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#2B2A33" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-shirt" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-shirt" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
