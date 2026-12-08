"use client";

import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Ray, type WidgetProps } from "./kit";
import "./Barbell.css";

/** Barbell plate-loading unlock. Ported from design-source/Barbell.dc.html. */

function rv(K: Kit, heatColor: (x: number) => string) {
  const { f, t, shown, tiers, next, current, b, age, pa, clamp, out3, bursting, popOf, confettiAt, common } = K;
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
  const W = 5.5;
  const mA = current === 7 ? (b && b.tier === 7 ? age : 1e9) : -1;
  const lift = mA >= 0 ? (mA > 1e8 ? 1 : out3(clamp((mA - 200) / 700))) : 0;
  const strain = b && age < 500 && b.tier < 7 ? Math.sin(age * 0.06) * 1.5 * (1 - age / 500) : 0;
  const by = 92 - 60 * lift + (mA > 1e8 ? Math.sin(t * 0.004) * 2 : 0);
  const bar = "translate(106 " + f(by + strain) + ")";
  const plates: { x: string; y: string; w: number; h: number; c: string; o: string; dash: string; so: number }[] = [];
  const tags: { label: string; txt: string }[] = [];
  tiers.forEach((x) => {
    const i = x.pct,
      k = i - 1,
      isR = shown >= x.amount,
      isN = !!(next && next.pct === i),
      p = isN ? tierP(x) : 0;
    const h = [56, 50, 44, 38, 32, 26, 20][k],
      offs = 50 + k * (W + 1);
    let slide = 0,
      o = 0.0,
      dash = "2 2",
      so = 0.35,
      c = "#3A3E48";
    if (isR) {
      o = 1;
      dash = "none";
      so = 1;
      c = heatColor(k / 6);
      if (bursting(i) && age < 260) slide = 30 * (1 - out3(age / 260));
    } else if (isN) {
      o = 0.25 + 0.55 * p;
      c = heatColor(k / 6);
      slide = 34 * (1 - p);
      so = 0.6;
    } else {
      o = 0;
    }
    [-1, 1].forEach((sd) => plates.push({ x: f(sd > 0 ? offs + slide : -offs - slide - W), y: f(-h / 2), w: W, h, c, o: o.toFixed(2), dash, so }));
    tags.push({
      label: i + "%",
      txt: lbl(i, 15 + k * 30.3 - 15, 135, "width: 30px; text-align: center; font-family: Anton, Impact, sans-serif; font-size: 10px; line-height: 12px; letter-spacing: 0.3px", "color: #D7FF3A; font-size: 12px", "color: #F2F2EE", "color: #8A8F99"),
    });
  });
  const burst = b && b.tier < 7 ? sparks(b.tier, 106 + 50 + (b.tier - 1) * 6.5, by, 8, 30, 42, ["#D7FF3A", "#F2F2EE"]) : b ? sparks(7, 106, by, 14, 50, 70, ["#D7FF3A", "#F2F2EE", "#FF5A36"]) : [];
  return {
    ...common,
    bar,
    plates,
    tags,
    burst,
    shadowW: f(100 - 30 * lift),
    arms: "translate(106 " + f(by) + ")",
    armsO: 0,
    confetti: confettiAt(10, 224, 60, 55, ["#D7FF3A", "#FF5A36", "#4A8CFF", "#F2F2EE", "#9B6BFF"]),
  };
}

export default function Barbell(props: WidgetProps) {
  const K = useWidgetKit(props);
  const v = rv(K, K.heatColor);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #15161A; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 14, background: "#1E2026", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.08), 0 18px 40px rgba(0,0,0,0.55)", color: "#F2F2EE" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Anton', Impact, sans-serif", fontSize: 34, lineHeight: 1, color: "#D7FF3A", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>Load a plate per $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#F2F2EE" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 150 }}>
          <svg width="212" height="150" viewBox="0 0 212 150" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <rect x="0" y="132" width="212" height="18" rx="3" fill="#2B2E36" />
            <path d="M0 132 h212" stroke="#3A3E48" strokeWidth="1" />
            <ellipse cx="106" cy="134" rx={v.shadowW} ry="3" fill="#000000" fillOpacity="0.4" />
            <g transform={v.bar}>
              <rect x="-104" y="-2.5" width="208" height="5" rx="2.5" fill="#C9CCD3" />
              <path d="M-20 -2.5 v5 M-14 -2.5 v5 M-8 -2.5 v5 M8 -2.5 v5 M14 -2.5 v5 M20 -2.5 v5" stroke="#8A8F99" strokeWidth="1" />
              <rect x="-49" y="-6" width="6" height="12" rx="1" fill="#9AA0AA" />
              <rect x="43" y="-6" width="6" height="12" rx="1" fill="#9AA0AA" />
              {v.plates.map((p, i) => (
                <rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} rx="2" fill={p.c} fillOpacity={p.o} stroke="#0E0F12" strokeWidth="1" strokeDasharray={p.dash} strokeOpacity={p.so} />
              ))}
            </g>
            {v.burst.map((r, i) => (
              <path key={i} d={r.d} stroke={r.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={r.o} />
            ))}
            <g transform={v.arms} opacity={v.armsO}>
              <path d="M-60 0 Q-70 40 -40 70 M60 0 Q70 40 40 70" stroke="#E0A47A" strokeWidth="9" strokeLinecap="round" fill="none" />
            </g>
          </svg>
          {v.tags.map((s, i) => (
            <span key={i} style={css(s.txt)}>{s.label}</span>
          ))}
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                loads the <b style={{ color: "#D7FF3A" }}>{v.nextLabel}</b> plate
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#D7FF3A" }}>New PR! 7% off</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#F2F2EE" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-barbell" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-barbell" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
