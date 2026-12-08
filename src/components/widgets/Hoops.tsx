"use client";

import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Ray, type WidgetProps } from "./kit";
import "./Hoops.css";

/** Basketball hoops unlock. Ported from design-source/Hoops.dc.html. */

function rv(K: Kit, heatColor: (x: number) => string) {
  const { f, t, shown, max, tiers, next, current, b, age, pa, clamp, out3, bursting, popOf, confettiAt, common } = K;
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
  const fr = clamp(shown / max);
  const seg = Math.min(7, shown / 1000),
    k0 = Math.floor(seg),
    p = seg - k0;
  const rim = [178, 40];
  let bx = 30 + 0,
    by = 120,
    swish = 0;
  const trail: { x: string; y: string; r: string; o: string }[] = [];
  const shot = (a: number, x0: number) => {
    const q = clamp(a / 650),
      e = q;
    const x = x0 + (rim[0] - x0) * e,
      y = 120 + (rim[1] - 8 - 120) * e - 46 * Math.sin(Math.PI * e);
    return [x, y, q];
  };
  const sx = 40;
  if (b && age < 650) {
    const s = shot(age, sx);
    bx = s[0];
    by = s[1];
    for (let j = 1; j < 5; j++) {
      const s2 = shot(age - j * 35, sx);
      trail.push({ x: f(s2[0]), y: f(s2[1]), r: f(7 - j), o: (0.25 - j * 0.05).toFixed(2) });
    }
  } else if (b && age < 1100) {
    const q = (age - 650) / 450;
    bx = rim[0];
    by = rim[1] - 4 + 100 * q * q;
    swish = Math.sin(Math.PI * clamp((age - 620) / 300));
    if (by > 130) by = 130 - Math.abs(Math.sin(q * 9)) * 8 * (1 - q);
  } else {
    const dr = Math.abs(Math.sin(t * (0.006 + p * 0.008)));
    bx = sx + p * 30;
    by = 130 - dr * (14 + p * 10);
  }
  const net =
    "M166 40 L170 " + f(54 + swish * 5) + " L176 40 L178 " + f(56 + swish * 6) + " L184 40 L186 " + f(54 + swish * 5) + " L190 40 M170 " + f(54 + swish * 5) + " L178 " + f(56 + swish * 6) + " L186 " + f(54 + swish * 5) + " M168 47 L188 47";
  const burst = b && age > 600 && age < 1300 ? sparks(b.tier, 178, 44, 12, 14, 26, ["#F26B1D", "#F5F1E8", "#FFD23F"], 600) : [];
  const ticks = tiers.map((x) => {
    const i = x.pct;
    return {
      label: i + "%",
      txt: lbl(i, (i - 1) * 30.3, 152, "width: 30px; text-align: center; font-family: Teko, Impact, sans-serif; font-weight: 700; font-size: 13px; line-height: 14px", "color: #FFD23F; font-size: 15px", "color: #3A1A08", "color: #3A1A08"),
    };
  });
  const pts = current * 2 + (b && age < 650 ? -2 : 0);
  const flick = b && age > 650 && age < 1000 ? (Math.floor(age / 80) % 2 ? 0.3 : 1) : 1;
  return {
    ...common,
    ball: "translate(" + f(bx) + " " + f(by) + ") rotate(" + f(t * 0.4) + ")",
    trail,
    net,
    burst,
    ticks,
    powW: f(212 * fr),
    heat: heatColor(fr),
    score: String(Math.max(0, pts)).padStart(2, "0"),
    scoreTxt: "position: absolute; left: 6px; top: 14px; font-family: Orbitron, monospace; font-weight: 800; font-size: 18px; line-height: 22px; color: #FFD23F; opacity: " + flick,
    confetti: confettiAt(10, 224, 60, 55, ["#F26B1D", "#FFD23F", "#F5F1E8", "#4A8CFF", "#E2401B"]),
  };
}

export default function Hoops(props: WidgetProps) {
  const K = useWidgetKit(props);
  const v = rv(K, K.heatColor);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #1B2230; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";
  const orb = { position: "absolute", fontFamily: "Orbitron, monospace", fontWeight: 800 } as const;

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 14, background: "linear-gradient(180deg, #222B3C 0%, #1A2130 100%)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.07), 0 18px 40px rgba(0,0,0,0.5)", color: "#F5F1E8" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Teko', Impact, sans-serif", fontSize: 40, lineHeight: 1, color: "#F26B1D", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>A bucket per $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#F5F1E8" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 168 }}>
          <svg width="212" height="168" viewBox="0 0 212 168" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <rect x="0" y="0" width="92" height="40" rx="6" fill="#0D1118" stroke="#3A4560" strokeWidth="1" />
            <path d="M0 138 L212 138 L212 168 L0 168 Z" fill="#C98A4B" />
            <path d="M0 138 L212 138" stroke="#F5F1E8" strokeOpacity="0.5" strokeWidth="1.5" />
            <path d="M0 152 h212 M0 160 h212" stroke="#A86F37" strokeWidth="0.8" />
            <path d="M150 50 Q190 40 200 60" stroke="#F5F1E8" strokeOpacity="0" fill="none" />
            <rect x="196" y="20" width="4" height="118" fill="#9AA3B5" />
            <rect x="168" y="14" width="40" height="30" rx="2" fill="#F5F1E8" fillOpacity="0.92" stroke="#9AA3B5" strokeWidth="1.5" />
            <rect x="178" y="22" width="18" height="13" fill="none" stroke="#F26B1D" strokeWidth="1.5" />
            <path d={v.net} stroke="#F5F1E8" strokeWidth="1" fill="none" strokeOpacity="0.85" />
            {v.trail.map((q, i) => (
              <circle key={i} cx={q.x} cy={q.y} r={q.r} fill="#F26B1D" fillOpacity={q.o} />
            ))}
            <g transform={v.ball}>
              <circle cx="0" cy="0" r="8" fill="#F26B1D" stroke="#3A1A08" strokeWidth="1.3" />
              <path d="M-8 0 H8 M0 -8 V8 M-5.5 -5.5 Q0 0 -5.5 5.5 M5.5 -5.5 Q0 0 5.5 5.5" stroke="#3A1A08" strokeWidth="0.9" fill="none" />
            </g>
            <path d="M166 40 L190 40" stroke="#E2401B" strokeWidth="2.6" strokeLinecap="round" />
            {v.burst.map((r, i) => (
              <path key={i} d={r.d} stroke={r.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={r.o} />
            ))}
            <rect x="0" y="146" width="212" height="6" rx="3" fill="#7A5230" />
            <rect x="0" y="146" width={v.powW} height="6" rx="3" fill={v.heat} />
          </svg>
          <span style={{ ...orb, left: 6, top: 4, fontSize: 8, letterSpacing: "1px", color: "#8A96B0" }}>HOME</span>
          <span style={css(v.scoreTxt)}>{v.score}</span>
          <span style={{ ...orb, left: 54, top: 4, fontSize: 8, letterSpacing: "1px", color: "#8A96B0" }}>OFF</span>
          <span style={{ ...orb, left: 50, top: 14, fontSize: 18, lineHeight: "22px", color: "#FF3B30" }}>{v.currentLabel}</span>
          {v.ticks.map((s, i) => (
            <span key={i} style={css(s.txt)}>{s.label}</span>
          ))}
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                for the <b style={{ color: "#F26B1D" }}>{v.nextLabel}</b> shot
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#F26B1D" }}>Buzzer beater! 7% off</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#F5F1E8" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-hoops" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-hoops" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
