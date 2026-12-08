"use client";

import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Ray, type WidgetProps } from "./kit";
import "./Roast.css";

/** Coffee roaster unlock. Ported from design-source/Roast.dc.html. */

function rv(K: Kit) {
  const { f, t, shown, max, tiers, next, current, b, age, pa, clamp, out3, bursting, popOf, confettiAt, common } = K;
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
  const R = [[143, 163, 74], [201, 165, 106], [176, 122, 66], [138, 86, 48], [107, 62, 34], [74, 42, 24], [46, 26, 16]];
  const hex = (c: number[]) => "#" + c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
  const roastAt = (v: number) => {
    const x = clamp(v) * 6,
      i = Math.min(5, Math.floor(x)),
      q = x - i;
    return hex(R[i].map((c, j) => c + (R[i + 1][j] - c) * q));
  };
  const col = roastAt(fr);
  const spin = t * 0.0025;
  const beans = Array.from({ length: 16 }, (_, j) => {
    const r = 12 + r2(j, 1) * 24,
      a = j * 2.4 + spin * (0.8 + r2(j, 2) * 0.4),
      x = 106 + Math.cos(a) * r,
      y = 74 + Math.sin(a) * r * 0.9 + 6;
    return { tf: "translate(" + f(x) + " " + f(y) + ") rotate(" + f(a * 57 + j * 40) + ")", c: col, shine: (0.1 + 0.5 * fr).toFixed(2) };
  });
  const fl = 3 + 8 * fr,
    fx = Math.sin(t * 0.03);
  let flame = "",
    flame2 = "";
  for (let j = 0; j < 5; j++) {
    const x = 66 + j * 20,
      h = fl * (0.8 + 0.3 * Math.sin(t * 0.04 + j * 2));
    flame += "M" + (x - 5) + " 139 Q" + f(x - 4 + fx) + " " + f(139 - h * 0.6) + " " + f(x + fx) + " " + f(139 - h) + " Q" + f(x + 4 + fx) + " " + f(139 - h * 0.6) + " " + (x + 5) + " 139 Z ";
    flame2 += "M" + (x - 2) + " 139 Q" + f(x + fx * 0.5) + " " + f(139 - h * 0.5) + " " + (x + 2) + " 139 Z ";
  }
  const SX = (k: number) => k * 30.67;
  const sw = tiers.map((x) => {
    const i = x.pct,
      k = i - 1,
      isN = !!(next && next.pct === i);
    return {
      x: f(SX(k)),
      c: hex(R[k]),
      w: isN ? 2 : 1,
      label: i + "%",
      txt: lbl(i, SX(k), 143, "width: 28px; text-align: center; font-family: Bitter, Georgia, serif; font-weight: 800; font-size: 9px; line-height: 11px", "color: #B5532E; font-size: 11px", "color: #2E1E14", "color: #B3A493"),
    };
  });
  const mx = fr * (212 - 28) + 14,
    mark = "M" + f(mx - 5) + " 150 L" + f(mx + 5) + " 150 L" + f(mx) + " 155 Z";
  const burst = b ? sparks(b.tier, 106, 74, 12, 30, 44, [roastAt(b.tier / 7), "#FFD36E", "#FBF6EE"]) : [];
  const mA = current === 7 ? (b && b.tier === 7 ? age : 1e9) : -1;
  const smoke =
    mA >= 0 || current >= 4
      ? Array.from({ length: 4 }, (_, j) => {
          const ph = (t * 0.0005 + j / 4) % 1;
          return { x: f(156 + Math.sin(ph * 5 + j) * 4 + ph * 8), y: f(2 - ph * 26), r: f(3 + ph * 7), o: (Math.sin(Math.PI * ph) * (mA >= 0 ? 0.5 : 0.25)).toFixed(2) };
        })
      : [];
  return {
    ...common,
    beans,
    glowO: (0.08 + 0.18 * fr).toFixed(2),
    flame,
    flame2,
    sw,
    mark,
    burst,
    smoke,
    confetti: confettiAt(10, 224, 60, 55, ["#B5532E", "#6B3E22", "#C9A56A", "#FFD36E", "#8FA34A"]),
  };
}

export default function Roast(props: WidgetProps) {
  const K = useWidgetKit(props);
  const v = rv(K);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #EDE3D6; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 16, background: "#FBF6EE", boxShadow: "0 16px 36px rgba(70,40,20,0.18), inset 0 0 0 1px rgba(46,30,20,0.08)", color: "#2E1E14" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Bitter', Georgia, serif", fontSize: 30, lineHeight: 1, color: "#2E1E14", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>Roast deeper per $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#2E1E14" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 180 }}>
          <svg width="212" height="180" viewBox="0 0 212 180" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            {v.smoke.map((w, i) => (
              <circle key={i} cx={w.x} cy={w.y} r={w.r} fill="#9C8F84" fillOpacity={w.o} />
            ))}
            <rect x="150" y="2" width="12" height="40" fill="#3A3330" stroke="#2E1E14" strokeWidth="1.4" />
            <rect x="40" y="24" width="132" height="102" rx="14" fill="#3A3330" stroke="#2E1E14" strokeWidth="1.6" />
            <circle cx="106" cy="74" r="46" fill="#1E1916" stroke="#B9A68F" strokeWidth="5" />
            <circle cx="106" cy="74" r="46" fill="none" stroke="#2E1E14" strokeWidth="1.4" />
            <circle cx="106" cy="74" r="40" fill="#FF8A3D" fillOpacity={v.glowO} />
            {v.beans.map((q, i) => (
              <g key={i} transform={q.tf}>
                <ellipse cx="0" cy="0" rx="6" ry="4.2" fill={q.c} stroke="#1A0F08" strokeWidth="0.8" />
                <path d="M-4.5 0.5 Q0 -2 4.5 0.5" stroke="#1A0F08" strokeWidth="0.9" fill="none" strokeOpacity="0.7" />
                <ellipse cx="-2" cy="-1.6" rx="1.8" ry="0.8" fill="#FFFFFF" fillOpacity={q.shine} />
              </g>
            ))}
            <path d="M68 52 Q80 38 98 34" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="4" strokeLinecap="round" fill="none" />
            {v.burst.map((r, i) => (
              <path key={i} d={r.d} stroke={r.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={r.o} />
            ))}
            <path d={v.flame} fill="#FF8A3D" />
            <path d={v.flame2} fill="#FFD36E" />
            <rect x="50" y="139" width="112" height="3" fill="#2E1E14" />
            {v.sw.map((s, i) => (
              <rect key={i} x={s.x} y="154" width="28" height="12" rx="3" fill={s.c} stroke="#2E1E14" strokeWidth={s.w} />
            ))}
            <path d={v.mark} fill="#2E1E14" />
          </svg>
          <span style={{ position: "absolute", left: 0, top: 168, fontFamily: "Bitter, Georgia, serif", fontSize: 8, fontWeight: 800, letterSpacing: "1px", color: "#8A7A6A" }}>LIGHT</span>
          <span style={{ position: "absolute", right: 0, top: 168, fontFamily: "Bitter, Georgia, serif", fontSize: 8, fontWeight: 800, letterSpacing: "1px", color: "#8A7A6A" }}>DARK</span>
          {v.sw.map((s, i) => (
            <span key={i} style={css(s.txt)}>{s.label}</span>
          ))}
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                to roast level <b style={{ color: "#B5532E" }}>{v.nextLabel}</b>
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#B5532E" }}>Perfect roast! 7% off</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#2E1E14" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-roast" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-roast" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
