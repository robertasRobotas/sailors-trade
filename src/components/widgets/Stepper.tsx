"use client";

import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Ray, type WidgetProps } from "./kit";
import "./Stepper.css";

/** Stepper unlock. Ported from design-source/Stepper.dc.html. */

function rv(K: Kit) {
  const { f, t, shown, max, tiers, next, age, clamp, out3, bursting, popOf, confettiAt, common, heatColor } = K;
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
  const X = (k: number) => 15 + k * 30.3,
    cy = 28;
  const seg = Math.min(7, shown / 1000),
    k0 = Math.floor(seg),
    p = seg - k0;
  const fillW = k0 >= 7 ? 212 : k0 === 0 ? X(0) * p : X(k0 - 1) + (X(k0) - X(k0 - 1)) * p;
  const dots = tiers.map((x) => {
    const i = x.pct,
      k = i - 1,
      isR = shown >= x.amount,
      isN = !!(next && next.pct === i),
      bu = bursting(i),
      q = bu ? clamp(age / 420) : 1;
    const C = 2 * Math.PI * 15.5,
      ap = isN ? tierP(x) : 0;
    const gold = i === 7 && isR;
    return {
      tf: "translate(" + f(X(k)) + " " + cy + ") scale(" + popOf(i).toFixed(3) + ")",
      fill: isR ? (gold ? "#E2A100" : "#1E2A4A") : "#FFFFFF",
      stroke: isR ? (gold ? "#E2A100" : "#1E2A4A") : isN ? "#1E2A4A" : "#C5CDDD",
      arc: f(C * ap) + " " + f(C),
      arcO: ap > 0.01 ? 1 : 0,
      chk: isR ? f(15 * (1 - out3(q))) : 15,
      rip: bu ? f(13 + 8 * out3(clamp(age / 700))) : 0,
      ripO: bu ? (1 - clamp(age / 700)).toFixed(3) : 0,
      ripC: heatColor(k / 6),
      rays: sparks(i, 0, 0, 10, 15, 22, ["#1E2A4A", heatColor(k / 6), "#E2A100"]),
      label: i + "%",
      txt:
        "position: absolute; left: " + f(X(k) - 13) + "px; top: " + (cy - 7) + "px; width: 26px; text-align: center; font-family: Inter, system-ui, sans-serif; font-size: 10px; font-weight: 800; line-height: 14px; letter-spacing: -0.2px; color: " +
        (isN ? "#1E2A4A" : "#9AA5BD") + "; opacity: " + (isR ? 0 : 1) + "; transform: scale(" + (isN ? 1 + 0.06 * Math.sin(t * 0.006) : 1).toFixed(3) + ")",
    };
  });
  return {
    ...common,
    dots,
    fillW: f(fillW),
    heat: heatColor(fr),
    confetti: confettiAt(10, 224, 60, 55, ["#1E2A4A", "#E2A100", "#4A8CFF", "#F0508A", "#E8402E"]),
  };
}

export default function Stepper(props: WidgetProps) {
  const K = useWidgetKit(props);
  const v = rv(K);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #F4F6FA; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 16, background: "#FFFFFF", boxShadow: "0 14px 34px rgba(30,42,74,0.14), inset 0 0 0 1px rgba(30,42,74,0.07)", color: "#1E2A4A" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Inter', system-ui, sans-serif", fontSize: 28, lineHeight: 1, color: "#1E2A4A", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>Spend more, save more</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#1E2A4A" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 56 }}>
          <svg width="212" height="56" viewBox="0 0 212 56" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <rect x="0" y="26.5" width="212" height="3" rx="1.5" fill="#E3E8F2" />
            <rect x="0" y="26" width={v.fillW} height="4" rx="2" fill={v.heat} />
            {v.dots.map((d, i) => (
              <g key={i} transform={d.tf}>
                {d.rays.map((r, j) => (
                  <path key={j} d={r.d} stroke={r.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={r.o} />
                ))}
                <circle cx="0" cy="0" r={d.rip} fill="none" stroke={d.ripC} strokeWidth="2" strokeOpacity={d.ripO} />
                <circle cx="0" cy="0" r="12.5" fill={d.fill} stroke={d.stroke} strokeWidth="1.6" />
                <circle cx="0" cy="0" r="15.5" fill="none" stroke={v.heat} strokeWidth="2.4" strokeLinecap="round" strokeDasharray={d.arc} strokeOpacity={d.arcO} transform="rotate(-90)" />
                <path d="M-5 0.5 L-1.5 4 L5.5 -3.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" strokeDasharray="15" strokeDashoffset={d.chk} />
              </g>
            ))}
          </svg>
          {v.dots.map((d, i) => (
            <span key={i} style={css(d.txt)}>{d.label}</span>
          ))}
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'Inter', system-ui, sans-serif", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                until <b>{v.nextLabel} off</b>
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'Inter', system-ui, sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#1E2A4A" }}>All steps done! 7% off</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#1E2A4A" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-stepper" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-stepper" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
