"use client";

import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Ray, type WidgetProps } from "./kit";
import "./Balloon.css";

/** Hot-air balloon unlock. Ported from design-source/Balloon.dc.html. */

function rv(K: Kit) {
  const { f, t, shown, max, tiers, next, current, b, age, pa, clamp, out3, bursting, popOf, confettiAt, common } = K;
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
  const mix = (a: number[], c: number[], k: number) => "#" + a.map((v, j) => Math.round(v + (c[j] - v) * k).toString(16).padStart(2, "0")).join("");
  const sky = "linear-gradient(180deg, " + mix([127, 178, 229], [240, 138, 98], fr) + " 0%, " + mix([214, 236, 248], [253, 214, 160], fr) + " 100%)";
  const yOf = (v: number) => 174 - v * 88;
  const lift = b && age < 600 ? -4 * Math.sin((Math.PI * age) / 600) : 0;
  const bx = 112 + Math.sin(t * 0.0012) * 6,
    by = yOf(fr) - 7 + Math.sin(t * 0.002) * 1.5 + lift;
  const tf = "translate(" + f(bx) + " " + f(by) + ") rotate(" + f(Math.sin(t * 0.0012 + 1) * 2) + ") scale(0.8)";
  const fl = 0.85 + 0.15 * Math.sin(t * 0.04);
  const big = b && age < 600 ? 1 + 1.4 * Math.sin((Math.PI * age) / 600) : Math.abs(K.cart - shown) > 1 ? 0.7 : 0.35;
  const flame = "M-3 -10 Q0 " + f(-10 - 9 * big * fl) + " 3 -10 Z",
    flameIn = "M-1.5 -10 Q0 " + f(-10 - 5 * big * fl) + " 1.5 -10 Z";
  const bag = (x: number, y: number) =>
    "M" + f(x - 2.4) + " " + f(y) + " Q" + f(x) + " " + f(y - 1.4) + " " + f(x + 2.4) + " " + f(y) + " L" + f(x + 2) + " " + f(y + 4.5) + " Q" + f(x) + " " + f(y + 5.5) + " " + f(x - 2) + " " + f(y + 4.5) + " Z";
  const bx0 = (k: number) => -15 + k * 5;
  const bags = tiers
    .filter((x) => shown < x.amount)
    .map((x) => {
      const k = x.pct - 1,
        sw = Math.sin(t * 0.004 + k) * 0.6;
      return { rope: "M" + f(bx0(k) * 0.55) + " 7 L" + f(bx0(k) + sw) + " 12", d: bag(bx0(k) + sw, 12) };
    });
  const drops: { d: string; o: string }[] = [];
  if (b && age < 900) {
    const k = b.tier - 1,
      p = age / 1000;
    drops.push({ d: bag(bx + bx0(k), by + 10 + 300 * p * p), o: (1 - clamp(age / 900)).toFixed(3) });
  }
  const burst = b && age < 800 ? sparks(b.tier, 0, -50, 10, 46, 62, ["#FFFFFF", "#F2B33D"], 80) : [];
  const ticks = tiers.map((x) => {
    const i = x.pct,
      y = yOf(i / 7),
      isR = shown >= x.amount;
    return {
      d: "M186 " + f(y) + " L194 " + f(y),
      o: isR ? 0.9 : 0.3,
      label: i + "%",
      txt: lbl(i, 160, y - 6, "font-size: 9px; font-weight: 700; line-height: 12px; padding: 0 4px; border-radius: 7px", "background: #2B2433; color: #FFF7EA", "color: #2B2433", "color: #2B2433", "right center"),
    };
  });
  const drift = fr * 70;
  const cloud = (x: number, y: number, s: number) =>
    "M" + f(x) + " " + f(y) + " q" + f(4 * s) + " " + f(-9 * s) + " " + f(12 * s) + " " + f(-5 * s) + " q" + f(6 * s) + " " + f(-9 * s) + " " + f(15 * s) + " " + f(-1 * s) + " q" + f(9 * s) + " " + f(-2 * s) + " " + f(9 * s) + " " + f(6 * s) + " Z";
  const cloudDefs: [number, number, number, number][] = [
    [30, 70, 1.1, 0.0009],
    [150, 46, 0.8, 0.0006],
    [80, 118, 1.3, 0.0012],
  ];
  const clouds = cloudDefs.map((c, i) => {
    let x = (c[0] - t * c[3] * 10) % 260;
    if (x < -50) x += 260;
    return { d: cloud(x, c[1] + drift * (0.4 + i * 0.3), c[2]), o: (0.7 + 0.1 * i).toFixed(2) };
  });
  const hy = 176 + drift * 1.2;
  const hills = "M0 " + f(hy) + " Q50 " + f(hy - 14) + " 110 " + f(hy - 4) + " T212 " + f(hy - 8) + " L212 200 L0 200 Z";
  const hills2 = "M0 " + f(hy + 12) + " Q70 " + f(hy) + " 140 " + f(hy + 10) + " T212 " + f(hy + 6) + " L212 200 L0 200 Z";
  return {
    ...common,
    sky,
    tf,
    flame,
    flameIn,
    bags,
    drops,
    burst,
    ticks,
    clouds,
    hills,
    hills2,
    sunY: f(40 + (1 - fr) * 30),
    sunO: (0.4 + 0.6 * fr).toFixed(2),
    confetti: confettiAt(10, 224, 70, 60, ["#D9452E", "#2F6E8E", "#F2B33D", "#FFF3DD", "#8DBF7B"]),
  };
}

export default function Balloon(props: WidgetProps) {
  const K = useWidgetKit(props);
  const v = rv(K);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #F2E6D2; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 20, background: "#FFF7EA", boxShadow: "0 18px 40px rgba(60,40,20,0.22)", color: "#2B2433" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Young Serif', Georgia, serif", fontSize: 30, lineHeight: 1, color: "#2B2433", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>One sandbag per $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#2B2433" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 192, borderRadius: 12, overflow: "hidden", background: v.sky }}>
          <svg width="212" height="192" viewBox="0 0 212 192" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0 }}>
            <circle cx="44" cy={v.sunY} r="16" fill="#FFD27A" fillOpacity={v.sunO} />
            {v.clouds.map((c, i) => (
              <path key={i} d={c.d} fill="#FFFFFF" fillOpacity={c.o} />
            ))}
            <path d={v.hills} fill="#8DBF7B" />
            <path d={v.hills2} fill="#6FA866" />
            <path d="M190 82 L190 176" stroke="#2B2433" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="2 3" />
            {v.ticks.map((k, i) => (
              <path key={i} d={k.d} stroke="#2B2433" strokeOpacity={k.o} strokeWidth="1.4" />
            ))}
            {v.drops.map((q, i) => (
              <path key={i} d={q.d} fill="#B78A55" stroke="#2B2433" strokeWidth="0.8" fillOpacity={q.o} strokeOpacity={q.o} />
            ))}
            <g transform={v.tf}>
              {v.burst.map((r, i) => (
                <path key={i} d={r.d} stroke={r.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={r.o} />
              ))}
              <path d="M-11 -18 L-8 -4 M11 -18 L8 -4 M-4 -16 L-3 -4 M4 -16 L3 -4" stroke="#2B2433" strokeWidth="0.9" />
              <path d={v.flame} fill="#FFB347" />
              <path d={v.flameIn} fill="#FFF1B8" />
              <path d="M0 -14 C-34 -30 -40 -68 -22 -84 C-10 -95 10 -95 22 -84 C40 -68 34 -30 0 -14 Z" fill="#D9452E" stroke="#2B2433" strokeWidth="1.4" />
              <path d="M0 -14 C-20 -32 -24 -68 -13 -86 C-6 -94 6 -94 13 -86 C24 -68 20 -32 0 -14 Z" fill="#FFF3DD" />
              <path d="M0 -14 C-7 -34 -8 -68 -4 -90 C-2 -92 2 -92 4 -90 C8 -68 7 -34 0 -14 Z" fill="#2F6E8E" />
              <path d="M-30 -52 Q0 -44 30 -52" stroke="#2B2433" strokeWidth="1" fill="none" strokeOpacity="0.5" />
              <path d="M-13 -20 Q0 -16 13 -20 L11 -15 Q0 -12 -11 -15 Z" fill="#F2B33D" stroke="#2B2433" strokeWidth="1" />
              <path d="M-9 -4 L9 -4 L8 7 L-8 7 Z" fill="#B07A45" stroke="#2B2433" strokeWidth="1.2" />
              <path d="M-8 0 L8 0 M-8 3.5 L8 3.5" stroke="#2B2433" strokeOpacity="0.4" strokeWidth="0.7" />
              {v.bags.map((g, i) => (
                <g key={i}>
                  <path d={g.rope} stroke="#2B2433" strokeWidth="0.6" />
                  <path d={g.d} fill="#B78A55" stroke="#2B2433" strokeWidth="0.8" />
                </g>
              ))}
            </g>
          </svg>
          {v.ticks.map((k, i) => (
            <span key={i} style={css(k.txt)}>{k.label}</span>
          ))}
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'Young Serif', Georgia, serif", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                to drop a sandbag and rise to <b style={{ color: "#D9452E" }}>{v.nextLabel} off</b>
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'Young Serif', Georgia, serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#D9452E" }}>Top of the sky. Maxed out</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#2B2433" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-balloon" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-balloon" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
