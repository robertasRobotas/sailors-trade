"use client";

import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Ray, type WidgetProps } from "./kit";
import "./Pills.css";

/** Health · Pill boxes + heart monitor unlock. Ported from design-source/Pills.dc.html. */

function rv(K: Kit) {
  const { f, t, shown, max, tiers, next, current, b, age, pa, clamp, out3, back, bursting, popOf, confettiAt, common, heatColor } = K;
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
  const X = (k: number) => k * 30.67;
  const boxes = tiers.map((x) => {
    const i = x.pct,
      k = i - 1,
      isR = shown >= x.amount,
      isN = !!(next && next.pct === i),
      p = isN ? tierP(x) : 0;
    let ang = 0;
    if (isR) ang = bursting(i) ? -100 * back(clamp(age / 450)) : -100;
    else if (isN) ang = -p * 10 - (p > 0.7 ? (Math.abs(Math.sin(t * 0.03)) * 6 * (p - 0.7)) / 0.3 : 0);
    const c = heatColor(k / 6),
      pr = isR ? (bursting(i) ? out3(clamp((age - 120) / 400)) : 1) : 0;
    return {
      x: f(X(k)),
      lid: "rotate(" + f(ang) + " " + f(X(k) + 1) + " 34)",
      body: isR ? "#F4FAF9" : "#FFFFFF",
      lidC: c,
      pill: "translate(" + f(X(k) + 14) + " " + f(42 - 8 * pr) + ") rotate(" + f(-20 + k * 7) + ") scale(" + pr.toFixed(3) + ")",
      c,
      rays: sparks(i, X(k) + 14, 34, 9, 10, 20, [c, "#17324D", "#7FE3C3"]),
      label: i + "%",
      txt: lbl(i, X(k), 51, "width: 28px; text-align: center; font-family: Nunito, system-ui, sans-serif; font-weight: 900; font-size: 11px; line-height: 14px", "color: #E04F5F; font-size: 13px", "color: #17324D", "color: #9AB0C2"),
    };
  });
  const beat = 64 - current * 5,
    off = (t * 0.05) % beat;
  const yb = 116,
    pts: string[] = [];
  for (let xx = 0; xx <= 212; xx += 2) {
    const ph = ((xx + off) % beat) / beat;
    let y = yb;
    if (ph > 0.4 && ph < 0.45) y = yb - 3 * Math.sin(((ph - 0.4) / 0.05) * Math.PI);
    else if (ph >= 0.5 && ph < 0.53) y = yb + (4 * (ph - 0.5)) / 0.03;
    else if (ph >= 0.53 && ph < 0.58) y = yb + 4 - (26 * (ph - 0.53)) / 0.05;
    else if (ph >= 0.58 && ph < 0.63) y = yb - 22 + (28 * (ph - 0.58)) / 0.05;
    else if (ph >= 0.63 && ph < 0.66) y = yb + 6 - (6 * (ph - 0.63)) / 0.03;
    else if (ph > 0.75 && ph < 0.85) y = yb - 4 * Math.sin(((ph - 0.75) / 0.1) * Math.PI);
    pts.push(xx + " " + f(y));
  }
  const last = pts[pts.length - 1].split(" ");
  const mA = current === 7 ? (b && b.tier === 7 ? age : 1e9) : -1;
  const hb = 1 + 0.25 * Math.pow(Math.max(0, Math.sin(t * 0.008)), 8);
  const heart = "translate(16 98) scale(" + ((mA >= 0 ? 1.4 * back(clamp(mA / 500)) : 0.9) * hb).toFixed(3) + ")";
  return {
    ...common,
    boxes,
    ecg: "M" + pts.join(" L"),
    heat: heatColor(fr),
    dotX: last[0],
    dotY: last[1],
    heart,
    bpm: 62 + current * 9,
    confetti: confettiAt(10, 224, 60, 55, ["#E04F5F", "#7FE3C3", "#4A8CFF", "#F2C14E", "#FFFFFF"]),
  };
}

export default function Pills(props: WidgetProps) {
  const K = useWidgetKit(props);
  const v = rv(K);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #E3F1EE; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 20, background: "#FFFFFF", boxShadow: "0 16px 36px rgba(23,50,77,0.14), inset 0 0 0 1px rgba(23,50,77,0.07)", color: "#17324D" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Nunito', system-ui, sans-serif", fontSize: 30, lineHeight: 1, color: "#17324D", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>A daily dose per $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#17324D" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 150 }}>
          <svg width="212" height="150" viewBox="0 0 212 150" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            {v.boxes.map((x, i) => (
              <g key={i}>
                <g transform={x.pill}>
                  <rect x="-7" y="-3.5" width="14" height="7" rx="3.5" fill="#FFFFFF" stroke="#17324D" strokeWidth="1" />
                  <path d="M-7 0 a3.5 3.5 0 0 1 3.5 -3.5 h3.5 v7 h-3.5 a3.5 3.5 0 0 1 -3.5 -3.5 Z" fill={x.c} />
                </g>
                <rect x={x.x} y="40" width="28" height="36" rx="5" fill={x.body} stroke="#17324D" strokeWidth="1.4" />
                <g transform={x.lid}>
                  <rect x={x.x} y="32" width="28" height="9" rx="3" fill={x.lidC} stroke="#17324D" strokeWidth="1.4" />
                </g>
                {x.rays.map((r, j) => (
                  <path key={j} d={r.d} stroke={r.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={r.o} />
                ))}
              </g>
            ))}
            <rect x="0" y="84" width="212" height="58" rx="10" fill="#0F2233" />
            <path d="M0 99 h212 M0 113 h212 M0 127 h212 M30 84 v58 M60 84 v58 M90 84 v58 M120 84 v58 M150 84 v58 M180 84 v58" stroke="#1F3A52" strokeWidth="0.8" />
            <path d={v.ecg} stroke={v.heat} strokeWidth="4" strokeOpacity="0.25" fill="none" strokeLinejoin="round" />
            <path d={v.ecg} stroke={v.heat} strokeWidth="1.8" fill="none" strokeLinejoin="round" />
            <circle cx={v.dotX} cy={v.dotY} r="2.6" fill="#FFFFFF" />
            <g transform={v.heart}>
              <path d="M0 4 C-8 -2 -6 -9 0 -5 C6 -9 8 -2 0 4 Z" fill="#E04F5F" />
            </g>
          </svg>
          <span style={{ position: "absolute", right: 8, top: 87, fontFamily: "Nunito, system-ui, sans-serif", fontWeight: 900, fontSize: 10, color: "#7FE3C3", letterSpacing: "0.5px" }}>{v.bpm} BPM</span>
          {v.boxes.map((x, i) => (
            <span key={i} style={css(x.txt)}>{x.label}</span>
          ))}
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                opens the <b style={{ color: "#E04F5F" }}>{v.nextLabel}</b> dose
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#E04F5F" }}>Feeling great! 7% off</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#17324D" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-pills" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-pills" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
