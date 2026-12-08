"use client";

import { useId } from "react";
import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Ray, type WidgetProps } from "./kit";
import "./House.css";

/** House-building unlock. Ported from design-source/House.dc.html. */

function rv(K: Kit) {
  const { f, t, shown, next, current, b, age, pa, clamp, out3, bursting, popOf, confettiAt, common } = K;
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
  const BB = [
      [46, 138, 120, 12],
      [52, 80, 108, 58],
      [96, 106, 20, 32],
      [62, 92, 88, 22],
      [40, 32, 132, 50],
      [133, 36, 20, 34],
      [8, 128, 196, 30],
    ],
    LB = [
      [136, 154],
      [20, 98],
      [97, 108],
      [130, 116],
      [94, 60],
      [156, 34],
      [64, 154],
    ];
  /** Per-step values keyed cy0..cy6, ch0..ch6, gO0..gO6, tf0..tf6 (as in the source). */
  const out: Record<string, string | number> = {};
  const fx = BB.map((bb, k) => {
    const i = k + 1,
      isR = shown >= i * 1000,
      isN = !!(next && next.pct === i),
      p = isR ? 1 : isN ? tierP({ amount: i * 1000 }) : 0;
    const h = (bb[3] + 8) * p;
    out["cy" + k] = f(bb[1] + bb[3] + 4 - h);
    out["ch" + k] = f(h);
    out["gO" + k] = isR ? 0 : isN ? (0.5 + 0.5 * pa).toFixed(2) : 0.45;
    const cxp = bb[0] + bb[2] / 2,
      byp = bb[1] + bb[3],
      s = bursting(i) ? 1 + 0.08 * Math.sin(Math.PI * clamp(age / 400)) : 1;
    out["tf" + k] = "translate(" + f(cxp) + " " + f(byp) + ") scale(" + s.toFixed(3) + ") translate(" + f(-cxp) + " " + f(-byp) + ")";
    return {
      rays: sparks(i, cxp, bb[1] + bb[3] / 2, 10, Math.min(bb[2], 60) / 2, Math.min(bb[2], 60) / 2 + 12, ["#C8553D", "#3D7CC9", "#F2C14E"]),
      label: i + "%",
      txt: lbl(i, LB[k][0], LB[k][1], "font-family: Bricolage Grotesque, system-ui, sans-serif; font-weight: 800; font-size: 9px; line-height: 12px; padding: 0 4px; border-radius: 6px; background: rgba(255,255,255,0.9); box-shadow: 0 0 0 1px rgba(36,52,74,0.15)", "color: #C8553D; font-size: 11px", "color: #24344A", "color: #3D7CC9"),
    };
  });
  const mA = current === 7 ? (b && b.tier === 7 ? age : 1e9) : -1,
    lit = mA >= 0 ? clamp((mA - 300) / 400) : 0;
  const smoke =
    mA >= 0
      ? Array.from({ length: 5 }, (_, j) => {
          const ph = (t * 0.0005 + j / 5) % 1;
          return { x: f(143 + Math.sin(ph * 6 + j) * 5 + ph * 14), y: f(34 - ph * 40), r: f(3 + ph * 6), o: ((1 - ph) * 0.6 * lit).toFixed(2) };
        })
      : [];
  return {
    ...common,
    out,
    fx,
    smoke,
    glass: lit > 0.5 ? "#FFD36E" : "#BFE0F5",
    haloR: f(70 * lit),
    haloO: (0.12 * lit).toFixed(3),
    confetti: confettiAt(10, 224, 60, 55, ["#C8553D", "#3D7CC9", "#F2C14E", "#7FB069", "#F6E7CB"]),
  };
}

export default function House(props: WidgetProps) {
  const uid = useId().replace(/:/g, "");
  const cp = (k: number) => "hse-cp" + k + "-" + uid;
  const K = useWidgetKit(props);
  const v = rv(K);
  const o = v.out;
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #DDE7EE; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";
  const guide = { fill: "none", stroke: "#3D7CC9", strokeWidth: 1, strokeDasharray: "3 2.5" };

  return (
    <div style={css(rootStyle)}>
      <div
        style={{
          position: "relative",
          boxSizing: "border-box",
          width: 240,
          padding: "12px 14px 12px",
          display: "flex",
          flexDirection: "column",
          gap: 4,
          borderRadius: 16,
          background: "#FFFFFF",
          backgroundImage: "linear-gradient(rgba(61,124,201,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(61,124,201,0.06) 1px, transparent 1px)",
          backgroundSize: "12px 12px",
          boxShadow: "0 16px 36px rgba(36,52,74,0.16), inset 0 0 0 1px rgba(36,52,74,0.08)",
          color: "#24344A",
        }}
      >
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Bricolage Grotesque', system-ui, sans-serif", fontSize: 30, lineHeight: 1, color: "#24344A", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>Build a home, $1,000 a step</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#24344A" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 172 }}>
          <svg width="212" height="172" viewBox="0 0 212 172" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            {v.smoke.map((s, i) => (
              <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#B9C3CE" fillOpacity={s.o} />
            ))}
            <circle cx="106" cy="110" r={v.haloR} fill="#FFD36E" fillOpacity={v.haloO} />
            <path d="M46 138 h120 v12 h-120 Z" {...guide} strokeOpacity={o.gO0} />
            <clipPath id={cp(0)}>
              <rect x="42" y={o.cy0} width="128" height={o.ch0} />
            </clipPath>
            <g clipPath={`url(#${cp(0)})`} transform={String(o.tf0)}>
              <path d="M46 138 h120 v12 h-120 Z" fill="#9AA3AD" stroke="#24344A" strokeWidth="1.4" />
              <path d="M66 138 v12 M90 138 v12 M118 138 v12 M144 138 v12" stroke="#24344A" strokeOpacity="0.35" />
            </g>
            <path d="M52 80 h108 v58 h-108 Z" {...guide} strokeOpacity={o.gO1} />
            <clipPath id={cp(1)}>
              <rect x="48" y={o.cy1} width="116" height={o.ch1} />
            </clipPath>
            <g clipPath={`url(#${cp(1)})`} transform={String(o.tf1)}>
              <path d="M52 80 h108 v58 h-108 Z" fill="#F6E7CB" stroke="#24344A" strokeWidth="1.4" />
            </g>
            <path d="M96 106 h20 v32 h-20 Z" {...guide} strokeOpacity={o.gO2} />
            <clipPath id={cp(2)}>
              <rect x="92" y={o.cy2} width="28" height={o.ch2} />
            </clipPath>
            <g clipPath={`url(#${cp(2)})`} transform={String(o.tf2)}>
              <path d="M96 106 h20 v32 h-20 Z" fill="#8B5A3C" stroke="#24344A" strokeWidth="1.4" />
              <circle cx="111" cy="123" r="1.6" fill="#F2C14E" />
            </g>
            <path d="M62 92 h24 v22 h-24 Z M126 92 h24 v22 h-24 Z" {...guide} strokeOpacity={o.gO3} />
            <clipPath id={cp(3)}>
              <rect x="58" y={o.cy3} width="96" height={o.ch3} />
            </clipPath>
            <g clipPath={`url(#${cp(3)})`} transform={String(o.tf3)}>
              <path d="M62 92 h24 v22 h-24 Z M126 92 h24 v22 h-24 Z" fill={v.glass} stroke="#24344A" strokeWidth="1.4" />
              <path d="M74 92 v22 M62 103 h24 M138 92 v22 M126 103 h24" stroke="#24344A" strokeWidth="1.2" />
            </g>
            <path d="M40 82 L106 32 L172 82 Z" {...guide} strokeOpacity={o.gO4} />
            <clipPath id={cp(4)}>
              <rect x="36" y={o.cy4} width="140" height={o.ch4} />
            </clipPath>
            <g clipPath={`url(#${cp(4)})`} transform={String(o.tf4)}>
              <path d="M40 82 L106 32 L172 82 Z" fill="#C8553D" stroke="#24344A" strokeWidth="1.4" strokeLinejoin="round" />
              <path d="M60 70 L152 70 M80 56 L132 56" stroke="#24344A" strokeOpacity="0.25" />
            </g>
            <path d="M136 40 h14 v30 h-14 Z" {...guide} strokeOpacity={o.gO5} />
            <clipPath id={cp(5)}>
              <rect x="129" y={o.cy5} width="28" height={o.ch5} />
            </clipPath>
            <g clipPath={`url(#${cp(5)})`} transform={String(o.tf5)}>
              <path d="M136 40 h14 v26 h-14 Z" fill="#A8432E" stroke="#24344A" strokeWidth="1.4" />
              <path d="M133 36 h20 v6 h-20 Z" fill="#7E3122" stroke="#24344A" strokeWidth="1.2" />
            </g>
            <path d="M16 150 h180" {...guide} strokeOpacity={o.gO6} />
            <clipPath id={cp(6)}>
              <rect x="4" y={o.cy6} width="204" height={o.ch6} />
            </clipPath>
            <g clipPath={`url(#${cp(6)})`} transform={String(o.tf6)}>
              <path d="M8 150 L204 150 L204 158 L8 158 Z" fill="#7FB069" />
              <circle cx="30" cy="140" r="11" fill="#5E9A4E" stroke="#24344A" strokeWidth="1.2" />
              <circle cx="182" cy="140" r="11" fill="#5E9A4E" stroke="#24344A" strokeWidth="1.2" />
              <circle cx="24" cy="136" r="2" fill="#F28FAD" />
              <circle cx="35" cy="142" r="2" fill="#F2C14E" />
              <circle cx="178" cy="135" r="2" fill="#F2C14E" />
              <circle cx="188" cy="143" r="2" fill="#F28FAD" />
            </g>
            {v.fx.map((q, i) => (
              <g key={i}>
                {q.rays.map((r, j) => (
                  <path key={j} d={r.d} stroke={r.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={r.o} />
                ))}
              </g>
            ))}
          </svg>
          {v.fx.map((q, i) => (
            <span key={i} style={css(q.txt)}>{q.label}</span>
          ))}
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                adds the <b style={{ color: "#C8553D" }}>{v.nextLabel}</b> step
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#C8553D" }}>Home sweet home! 7% off</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#24344A" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-house" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-house" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
