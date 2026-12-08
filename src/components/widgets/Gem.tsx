"use client";

import { useId } from "react";
import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Pt, type Ray, type WidgetProps } from "./kit";
import "./Gem.css";

/** Gem polishing unlock. Ported from design-source/Gem.dc.html. */

function rv(K: Kit) {
  const { f, t, shown, max, tiers, next, current, b, age, pa, clamp, out3, bursting, popOf, confettiAt, common } = K;
  const r2 = (i: number, k: number) => {
    const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
    return v - Math.floor(v);
  };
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
  const L: Pt = [46, 64],
    a: Pt = [76, 20],
    T: Pt = [106, 20],
    bb: Pt = [136, 20],
    R: Pt = [166, 64],
    m1: Pt = [86, 64],
    mid: Pt = [106, 64],
    m2: Pt = [126, 64],
    P: Pt = [106, 150];
  const polys: Record<number, Pt[]> = { 1: [L, m1, P], 2: [m2, R, P], 3: [m1, m2, P], 4: [L, a, m1], 5: [bb, R, m2], 6: [a, T, mid, m1], 7: [T, bb, m2, mid] };
  const heat = ["#2E6BFF", "#5B5CF0", "#8D4FE6", "#C04BC2", "#E8478E", "#F0463C", "#D81F2A"];
  const pathOf = (ps: Pt[]) => "M" + ps.map((p) => f(p[0]) + " " + f(p[1])).join(" L") + " Z";
  const cen = (ps: Pt[]): Pt => [ps.reduce((s, p) => s + p[0], 0) / ps.length, ps.reduce((s, p) => s + p[1], 0) / ps.length];
  const maxed = !next;
  const facets = tiers.map((x) => {
    const i = x.pct,
      ps = polys[i],
      c = cen(ps),
      p = tierP(x),
      isR = shown >= x.amount;
    const shrink = ps.map((q): Pt => [c[0] + (q[0] - c[0]) * 0.45 - 3, c[1] + (q[1] - c[1]) * 0.45 - 3]);
    const fl = bursting(i) ? Math.max(0, 1 - age / 450) * 0.85 : 0;
    const ly = i === 3 ? c[1] + 6 : c[1];
    return {
      d: pathOf(ps),
      c: heat[i - 1],
      o: isR ? 1 : (0.15 + 0.55 * p).toFixed(3),
      shine: pathOf(shrink),
      so: isR ? (maxed ? 0.32 + 0.12 * Math.sin(t * 0.004 + i) : 0.26).toFixed(3) : (0.12 * p).toFixed(3),
      flash: fl.toFixed(3),
      eo: isR ? 0.55 : 0.18,
      label: i + "%",
      rays: sparks(i, c[0], c[1], 8, 10, 22, ["#FFFFFF", "#E0B85A", heat[i - 1]]),
      txt: lbl(i, c[0] - 15, ly - 6, "width: 30px; text-align: center; font-family: 'DM Sans', system-ui, sans-serif; font-weight: 700; font-size: 9px; line-height: 12px; text-shadow: 0 1px 2px rgba(0,0,0,0.6)", "color: #FFFFFF; font-size: 11px", "color: rgba(255,255,255,0.78)", "color: #F3E9D2", "center"),
    };
  });
  let grit = "",
    grit2 = "";
  for (let j = 0; j < 90; j++) {
    const x = 46 + r2(j, 1) * 120,
      y = 20 + r2(j, 2) * 130,
      r = 0.8 + r2(j, 3) * 1.6;
    const s = "M" + f(x - r) + " " + f(y) + " a" + f(r) + " " + f(r) + " 0 1 0 " + f(2 * r) + " 0 a" + f(r) + " " + f(r) + " 0 1 0 " + f(-2 * r) + " 0 ";
    if (j % 2) grit += s;
    else grit2 += s;
  }
  let sweep = "";
  const sw = b && age < 800 ? age / 800 : maxed ? ((t % 2600) / 2600) * 1.4 - 0.2 : -1;
  if (sw >= -0.2 && sw <= 1.2) {
    const x = 20 + sw * 180;
    sweep = "M" + f(x) + " 10 L" + f(x + 16) + " 10 L" + f(x - 44) + " 160 L" + f(x - 60) + " 160 Z";
  }
  let wheel = "translate(106 80)",
    wheelO: string | number = 0,
    spin = "rotate(0)";
  const dust: { x: string; y: string; r: string; o: string }[] = [];
  if (next) {
    const c = cen(polys[next.pct]),
      moving = Math.abs(K.cart - shown) > 0.5;
    const wx = c[0] + 13 + Math.sin(t * 0.006) * 4,
      wy = c[1] - 13 + Math.cos(t * 0.004) * 3;
    wheel = "translate(" + f(wx) + " " + f(wy) + ")";
    wheelO = (b && age < 400 ? clamp(age / 400) : 1).toFixed(3);
    spin = "rotate(" + f(moving ? t * 0.9 : t * 0.15) + ")";
    if (moving)
      for (let j = 0; j < 7; j++) {
        const q = (t * 0.002 + j / 7) % 1,
          ang = j * 2.1 + 0.6;
        dust.push({ x: f(wx + Math.cos(ang) * (13 + q * 18)), y: f(wy + Math.sin(ang) * (13 + q * 18) + q * q * 10), r: (1.4 - q).toFixed(2), o: (1 - q).toFixed(2) });
      }
  }
  const glints: { d: string; o: string }[] = [];
  if (maxed)
    [[60, 26], [154, 38], [140, 112], [72, 104], [106, 8], [176, 74]].forEach(([x, y], j) => {
      const s = Math.max(0, Math.sin(t * 0.004 + j * 1.3)) * 7;
      if (s > 0.3)
        glints.push({
          d: "M" + f(x) + " " + f(y - s) + " Q" + f(x) + " " + f(y) + " " + f(x + s) + " " + f(y) + " Q" + f(x) + " " + f(y) + " " + f(x) + " " + f(y + s) + " Q" + f(x) + " " + f(y) + " " + f(x - s) + " " + f(y) + " Q" + f(x) + " " + f(y) + " " + f(x) + " " + f(y - s) + " Z",
          o: (s / 7).toFixed(2),
        });
    });
  const hc = K.heatColor(fr);
  return {
    ...common,
    facets,
    grit,
    grit2,
    sweep,
    wheel,
    wheelO,
    spin,
    dust,
    glints,
    haloR: f(60 + 14 * fr + (maxed ? Math.sin(t * 0.003) * 4 : 0)),
    haloC: hc,
    haloO: (0.06 + 0.16 * fr).toFixed(3),
    confetti: confettiAt(10, 224, 60, 55, ["#E0B85A", "#FFFFFF", "#2E6BFF", "#E8478E", "#D81F2A"]),
  };
}

export default function Gem(props: WidgetProps) {
  const uid = useId().replace(/:/g, "");
  const clipId = "gem-clip-" + uid;
  const K = useWidgetKit(props);
  const v = rv(K);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #0E0F1C; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 14, background: "#191B30", boxShadow: "0 18px 40px rgba(0,0,0,0.55), inset 0 0 0 1px rgba(224,184,90,0.35)", color: "#F3E9D2" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontWeight: 700, fontSize: 28, lineHeight: 1, color: "#E0B85A", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>A facet polished per $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#F3E9D2" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 176 }}>
          <svg width="212" height="176" viewBox="0 0 212 176" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <defs>
              <clipPath id={clipId}>
                <path d="M46 64 L76 20 L136 20 L166 64 L106 150 Z" />
              </clipPath>
            </defs>
            <ellipse cx="106" cy="160" rx="64" ry="9" fill="#2A1F3D" />
            <ellipse cx="106" cy="157" rx="52" ry="6" fill="#4A2C5E" />
            <circle cx="106" cy="80" r={v.haloR} fill={v.haloC} fillOpacity={v.haloO} />
            <path d="M46 64 L76 20 L136 20 L166 64 L106 150 Z" fill="#77736F" />
            <g clipPath={`url(#${clipId})`}>
              <path d={v.grit} fill="#4F4B48" />
              <path d={v.grit2} fill="#9C9792" />
              {v.facets.map((q, i) => (
                <g key={i}>
                  <path d={q.d} fill={q.c} fillOpacity={q.o} />
                  <path d={q.shine} fill="#FFFFFF" fillOpacity={q.so} />
                  <path d={q.d} fill="#FFFFFF" fillOpacity={q.flash} />
                </g>
              ))}
              <path d={v.sweep} fill="#FFFFFF" fillOpacity="0.45" />
            </g>
            {v.facets.map((q, i) => (
              <path key={i} d={q.d} fill="none" stroke="#FFFFFF" strokeOpacity={q.eo} strokeWidth="1" strokeLinejoin="round" />
            ))}
            <path d="M46 64 L76 20 L136 20 L166 64 L106 150 Z" fill="none" stroke="#0B0C16" strokeWidth="1.6" strokeLinejoin="round" />
            <g transform={v.wheel} opacity={v.wheelO}>
              <circle r="13" fill="#D7DBE4" stroke="#0B0C16" strokeWidth="1.4" />
              <circle r="9" fill="none" stroke="#A3A9B8" strokeWidth="1" />
              <path d="M-12 0 H12 M0 -12 V12 M-8.5 -8.5 L8.5 8.5 M8.5 -8.5 L-8.5 8.5" stroke="#8A90A0" strokeWidth="1" transform={v.spin} />
              <circle r="2.6" fill="#E0B85A" stroke="#0B0C16" strokeWidth="1" />
              <path d="M0 -13 L0 -24" stroke="#C9CED8" strokeWidth="3" strokeLinecap="round" />
            </g>
            {v.dust.map((d, i) => (
              <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="#F3E9D2" fillOpacity={d.o} />
            ))}
            {v.glints.map((g, i) => (
              <path key={i} d={g.d} fill="#FFFFFF" fillOpacity={g.o} />
            ))}
            {v.facets.map((q, i) => (
              <g key={i}>
                {q.rays.map((r, j) => (
                  <path key={j} d={r.d} stroke={r.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={r.o} />
                ))}
              </g>
            ))}
          </svg>
          {v.facets.map((q, i) => (
            <span key={i} style={css(q.txt)}>{q.label}</span>
          ))}
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                polishes the <b style={{ color: "#E0B85A" }}>{v.nextLabel}</b> facet
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#E0B85A" }}>Flawless! 7% off</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#F3E9D2" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-gem" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-gem" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
