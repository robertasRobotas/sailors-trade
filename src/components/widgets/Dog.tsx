"use client";

import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Ray, type WidgetProps } from "./kit";
import "./Dog.css";

/** Dog bowl unlock. Ported from design-source/Dog.dc.html. */

function rv(K: Kit) {
  const { f, t, shown, tiers, next, current, b, age, pa, clamp, out3, back, bursting, popOf, confettiAt, common } = K;
  const r2 = (i: number, k: number) => {
    const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
    return v - Math.floor(v);
  };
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
  const mA = current === 7 ? (b && b.tier === 7 ? age : 1e9) : -1;
  const n = Math.floor((Math.min(7000, shown) / 1000) * 6);
  const rows = [11, 10, 9, 7, 5, 3, 2],
    kib: { x: string; y: string; c: string }[] = [];
  let idx = 0;
  for (let r = 0; r < rows.length && idx < n; r++) {
    const w = 70 - r * 9;
    for (let j = 0; j < rows[r] && idx < n; j++, idx++) {
      const xx = 68 - w / 2 + ((j + 0.5) * w) / rows[r] + (r2(idx, 3) - 0.5) * 2,
        yy = 108 - r * 5 + (r2(idx, 4) - 0.5) * 2;
      kib.push({ x: f(xx), y: f(yy), c: ["#9C5A2B", "#B8743A", "#7E4521"][idx % 3] });
    }
  }
  const falling: { x: string; y: string; c: string }[] = [];
  if (b && age < 900)
    for (let j = 0; j < 6; j++) {
      const q = clamp((age - j * 70) / 500);
      if (q > 0 && q < 1) falling.push({ x: f(56 + j * 5 + Math.sin(j) * 4), y: f(10 + 96 * q * q), c: ["#9C5A2B", "#B8743A", "#7E4521"][j % 3] });
    }
  const exc = b && age < 1200 ? 1 : 0,
    jump = mA >= 0 ? Math.abs(Math.sin(t * 0.008)) * 10 : exc ? Math.abs(Math.sin(age * 0.012)) * 5 * (1 - age / 1200) : 0;
  const dog = "translate(192 " + f(134 - jump) + ")";
  const sp = 0.008 + current * 0.006 + exc * 0.02,
    wag = Math.sin(t * sp) * (12 + current * 4);
  const tail = "translate(-2 -14) rotate(" + f(wag) + ")";
  const look = current > 0 ? 6 : 0;
  const head = "translate(-30 -44) rotate(" + f(-look + Math.sin(t * 0.003) * 2) + ")";
  const ear = "rotate(" + f(Math.sin(t * sp * 0.7) * 6 - jump * 1.2) + " 6 -10)";
  const blink = t % 3600 < 120;
  const happy = exc || mA >= 0 || current >= 4;
  const tongue = happy ? "M-12 11 Q-12 " + f(19 + Math.sin(t * 0.02) * 1.5) + " -8 " + f(19 + Math.sin(t * 0.02) * 1.5) + " Q-5 17 -6 11 Z" : "";
  const hs = mA >= 0 ? back(clamp(mA / 500)) * (1 + 0.08 * Math.sin(t * 0.01)) : 0,
    hx = 150,
    hy = 60 - jump;
  const heart =
    hs > 0
      ? "M" + hx + " " + f(hy + 6 * hs) + " c" + f(-12 * hs) + " " + f(-9 * hs) + " " + f(-9 * hs) + " " + f(-20 * hs) + " 0 " + f(-14 * hs) + " c" + f(9 * hs) + " " + f(-6 * hs) + " " + f(12 * hs) + " " + f(5 * hs) + " 0 " + f(14 * hs) + " Z"
      : "";
  const burst = b ? sparks(b.tier, 68, 100, 10, 30, 42, ["#E2683C", "#9C5A2B", "#F2C14E"], 400) : [];
  const paws = tiers.map((x) => {
    const i = x.pct,
      k = i - 1,
      isR = shown >= x.amount,
      isN = !!(next && next.pct === i),
      xx = 15 + k * 30.3;
    return {
      tf: "translate(" + f(xx - 9) + " 160) rotate(" + (k % 2 ? 10 : -10) + ") scale(" + (0.75 * popOf(i)).toFixed(3) + ")",
      c: isR ? K.heatColor(k / 6) : "#3D2A1E",
      o: isR ? 1 : isN ? (0.15 + 0.25 * pa).toFixed(2) : 0.12,
      label: i + "%",
      txt: lbl(i, xx - 4, 131, "font-family: 'Baloo 2', system-ui, sans-serif; font-weight: 800; font-size: 10px; line-height: 12px", "color: #E2683C; font-size: 12px", "color: #3D2A1E", "color: #3D2A1E", "left center"),
    };
  });
  return {
    ...common,
    dog,
    tail,
    head,
    ear,
    eyeH: blink ? 0.4 : 2.6,
    tongue,
    kib,
    falling,
    burst,
    paws,
    heart,
    heartO: hs > 0 ? 1 : 0,
    confetti: confettiAt(10, 224, 60, 55, ["#E2683C", "#F2C14E", "#9C5A2B", "#F0508A", "#4A8CFF"]),
  };
}

export default function Dog(props: WidgetProps) {
  const K = useWidgetKit(props);
  const v = rv(K);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #FDEBD3; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 22, background: "#FFFBF4", boxShadow: "0 16px 36px rgba(110,60,20,0.18), inset 0 0 0 1px rgba(61,42,30,0.08)", color: "#3D2A1E" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Baloo 2', system-ui, sans-serif", fontSize: 32, lineHeight: 1, color: "#E2683C", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>A scoop per $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#3D2A1E" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 150 }}>
          <svg width="212" height="150" viewBox="0 22 212 150" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <ellipse cx="106" cy="140" rx="104" ry="6" fill="#3D2A1E" fillOpacity="0.08" />
            <g transform={v.dog}>
              <g transform={v.tail}>
                <path d="M0 0 Q14 -6 16 -24" stroke="#C98B4E" strokeWidth="7" strokeLinecap="round" fill="none" />
              </g>
              <ellipse cx="0" cy="0" rx="23" ry="20" fill="#D9A066" stroke="#3D2A1E" strokeWidth="1.5" transform="translate(-20 -16)" />
              <path d="M-38 -6 L-38 10 M-28 -2 L-28 10" stroke="#3D2A1E" strokeWidth="7" strokeLinecap="round" />
              <path d="M-38 -6 L-38 10 M-28 -2 L-28 10" stroke="#D9A066" strokeWidth="4.4" strokeLinecap="round" />
              <ellipse cx="-24" cy="-14" rx="9" ry="8" fill="#F2D3A8" />
              <g transform={v.head}>
                <circle cx="0" cy="0" r="16" fill="#D9A066" stroke="#3D2A1E" strokeWidth="1.5" />
                <ellipse cx="-13" cy="6" rx="10" ry="7.5" fill="#F2D3A8" stroke="#3D2A1E" strokeWidth="1.4" />
                <ellipse cx="-21" cy="3" rx="3.4" ry="2.6" fill="#3D2A1E" />
                <path d={v.tongue} fill="#F07C8E" stroke="#3D2A1E" strokeWidth="1" />
                <path d="M-16 11 Q-11 13 -7 10" stroke="#3D2A1E" strokeWidth="1.2" fill="none" strokeLinecap="round" />
                <ellipse cx="-6" cy="-4" rx="2.2" ry={v.eyeH} fill="#3D2A1E" />
                <g transform={v.ear}>
                  <path d="M4 -12 Q16 -14 14 6 Q10 12 5 6 Z" fill="#9C6234" stroke="#3D2A1E" strokeWidth="1.4" />
                </g>
              </g>
            </g>
            <path d={v.heart} fill="#F0508A" fillOpacity={v.heartO} />
            {v.falling.map((q, i) => (
              <circle key={i} cx={q.x} cy={q.y} r="3.2" fill={q.c} stroke="#3D2A1E" strokeWidth="0.8" />
            ))}
            {v.kib.map((q, i) => (
              <circle key={i} cx={q.x} cy={q.y} r="3.4" fill={q.c} stroke="#3D2A1E" strokeWidth="0.8" />
            ))}
            <path d="M28 112 L108 112 L100 138 L36 138 Z" fill="#E2683C" stroke="#3D2A1E" strokeWidth="1.6" strokeLinejoin="round" />
            <rect x="24" y="108" width="88" height="7" rx="3.5" fill="#F08A5D" stroke="#3D2A1E" strokeWidth="1.5" />
            <path d="M58 122 q3 -4 6 0 q3 -4 6 0 l-6 7 Z" fill="#FFFBF4" fillOpacity="0.8" />
            {v.burst.map((r, i) => (
              <path key={i} d={r.d} stroke={r.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={r.o} />
            ))}
            {v.paws.map((p, i) => (
              <g key={i} transform={p.tf}>
                <ellipse cx="0" cy="2" rx="5" ry="4.2" fill={p.c} fillOpacity={p.o} />
                <circle cx="-5" cy="-4" r="2" fill={p.c} fillOpacity={p.o} />
                <circle cx="-1.8" cy="-6.5" r="2" fill={p.c} fillOpacity={p.o} />
                <circle cx="1.8" cy="-6.5" r="2" fill={p.c} fillOpacity={p.o} />
                <circle cx="5" cy="-4" r="2" fill={p.c} fillOpacity={p.o} />
              </g>
            ))}
          </svg>
          {v.paws.map((p, i) => (
            <span key={i} style={css(p.txt)}>{p.label}</span>
          ))}
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                adds the <b style={{ color: "#E2683C" }}>{v.nextLabel}</b> scoop
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#E2683C" }}>Good boy! 7% off</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#3D2A1E" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-dog" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-dog" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
