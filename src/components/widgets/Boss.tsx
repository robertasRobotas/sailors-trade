"use client";

import { useId } from "react";
import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Ray, type WidgetProps } from "./kit";
import "./Boss.css";

/** Boss gate unlock. Ported from design-source/Boss.dc.html. */

function rv(K: Kit) {
  const { f, t, shown, max, tiers, next, current, b, age, pa, clamp, out3, bursting, popOf, confettiAt, common } = K;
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
  const SY = (k: number) => 146 - k * 18;
  const mA = current === 7 ? (b && b.tier === 7 ? age : 1e9) : -1,
    open = mA >= 0 ? out3(clamp((mA - 400) / 900)) : 0;
  const quake = b && age < 400 ? Math.sin(age * 0.09) * 2 * (1 - age / 400) : 0;
  const seals = tiers.map((x) => {
    const i = x.pct,
      k = i - 1,
      isR = shown >= x.amount,
      isN = !!(next && next.pct === i),
      p = isN ? tierP(x) : 0,
      y = SY(k);
    const ph = (t % 1200) / 1200;
    let crack = isR ? "M-6 -4 L-1 0 L-3 5 M5 -5 L1 -1 L4 4 M0 -8 L0 -3" : "";
    if (isN && p > 0.3) crack = "M-6 -4 L-1 0 L-3 5" + (p > 0.65 ? " M5 -5 L1 -1 L4 4" : "");
    const shards: { d: string; o: string }[] = [];
    if (bursting(i) && age < 900)
      for (let j = 0; j < 6; j++) {
        const a = (j / 6) * Math.PI * 2 + 0.4,
          q = age / 900,
          d = 4 + 30 * out3(q),
          x0 = 106 + Math.cos(a) * d,
          y0 = y + Math.sin(a) * d + 30 * q * q;
        shards.push({ d: "M" + f(x0) + " " + f(y0) + " l3 -2 l1 4 Z", o: (1 - q).toFixed(2) });
      }
    return {
      tf: "translate(" + f(106 + quake) + " " + y + ")",
      o: (isR ? 0.5 : 1) * (1 - open),
      c: isN || isR ? "#FF4D3D" : "#8C8496",
      ring: isN ? f(10 + 6 * ph) : 0,
      ringO: isN ? ((1 - ph) * p).toFixed(2) : 0,
      crack,
      shards,
      rays: sparks(i, 106, y, 10, 8, 20, ["#FF4D3D", "#FFB13D", "#E9E2D6"]),
      label: i + "%",
      txt: lbl(i, 64, y - 7, "width: 30px; text-align: right; font-family: Metal Mania, Impact, serif; font-size: 12px; line-height: 14px; opacity: " + (1 - open).toFixed(2), "color: #FF4D3D; font-size: 14px", "color: #E9E2D6", "color: #A49CB0", "right center"),
    };
  });
  const breath = 0.6 + 0.4 * Math.sin(t * 0.003);
  return {
    ...common,
    seals,
    doorL: "translate(" + f(-64 * open + quake) + " 0)",
    doorR: "translate(" + f(64 * open + quake) + " 0)",
    redO: (0.06 * fr + 0.12 * open * breath).toFixed(3),
    bossO: open.toFixed(2),
    bossTf: "translate(0 " + f(10 * (1 - open)) + ")",
    confetti: confettiAt(10, 224, 60, 55, ["#FF4D3D", "#FFB13D", "#E9E2D6", "#8C8496", "#7CFF6B"]),
  };
}

export default function Boss(props: WidgetProps) {
  const uid = useId().replace(/:/g, "");
  const archId = "arch-" + uid;
  const K = useWidgetKit(props);
  const v = rv(K);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #0C0A10; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 12, background: "linear-gradient(180deg, #1F1B26 0%, #121016 100%)", boxShadow: "inset 0 0 0 1px rgba(255,77,61,0.2), 0 20px 44px rgba(0,0,0,0.6)", color: "#E9E2D6" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Metal Mania', Impact, serif", fontSize: 30, lineHeight: 1, color: "#FF4D3D", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>Break a seal per $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#E9E2D6" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 176 }}>
          <svg width="212" height="176" viewBox="0 0 212 176" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <clipPath id={archId}>
              <path d="M44 170 L44 50 Q44 14 106 14 Q168 14 168 50 L168 170 Z" />
            </clipPath>
            <path d="M30 172 L30 46 Q30 2 106 2 Q182 2 182 46 L182 172 Z" fill="#4A4552" stroke="#0C0A10" strokeWidth="1.6" />
            <path d="M36 60 h-6 M36 90 h-6 M36 120 h-6 M36 150 h-6 M176 60 h6 M176 90 h6 M176 120 h6 M176 150 h6" stroke="#0C0A10" strokeWidth="1.2" />
            <g clipPath={`url(#${archId})`}>
              <rect x="40" y="10" width="132" height="166" fill="#07060A" />
              <rect x="40" y="10" width="132" height="166" fill="#FF2A1A" fillOpacity={v.redO} />
              <g opacity={v.bossO} transform={v.bossTf}>
                <path d="M70 120 Q70 70 106 66 Q142 70 142 120 L150 176 L62 176 Z" fill="#1A0E12" />
                <path d="M80 76 Q66 52 58 40 Q78 52 90 68 Z M132 76 Q146 52 154 40 Q134 52 122 68 Z" fill="#1A0E12" stroke="#3A1E24" strokeWidth="1" />
                <path d="M88 96 L100 100 L88 103 Z M124 96 L112 100 L124 103 Z" fill="#FF3B2A" />
                <circle cx="94" cy="100" r="8" fill="#FF3B2A" fillOpacity="0.25" />
                <circle cx="118" cy="100" r="8" fill="#FF3B2A" fillOpacity="0.25" />
              </g>
              <g transform={v.doorL}>
                <rect x="40" y="10" width="66" height="166" fill="#5B5563" stroke="#0C0A10" strokeWidth="1.4" />
                <path d="M40 40 h66 M40 76 h66 M40 112 h66 M40 148 h66 M62 10 v166 M84 10 v166" stroke="#3F3A47" strokeWidth="1.2" />
                <circle cx="94" cy="96" r="3" fill="#2A2630" />
              </g>
              <g transform={v.doorR}>
                <rect x="106" y="10" width="66" height="166" fill="#5B5563" stroke="#0C0A10" strokeWidth="1.4" />
                <path d="M106 40 h66 M106 76 h66 M106 112 h66 M106 148 h66 M128 10 v166 M150 10 v166" stroke="#3F3A47" strokeWidth="1.2" />
                <circle cx="118" cy="96" r="3" fill="#2A2630" />
              </g>
            </g>
            <path d="M44 170 L44 50 Q44 14 106 14 Q168 14 168 50 L168 170" fill="none" stroke="#0C0A10" strokeWidth="2" />
            {v.seals.map((s, i) => (
              <g key={i}>
                <g transform={s.tf} opacity={s.o}>
                  <circle cx="0" cy="0" r={s.ring} fill="none" stroke="#FF4D3D" strokeWidth="1.5" strokeOpacity={s.ringO} />
                  <circle cx="0" cy="0" r="8" fill="#2A2630" stroke={s.c} strokeWidth="2" />
                  <path d="M0 -5 L4 3 L-4 3 Z" fill="none" stroke={s.c} strokeWidth="1.3" />
                  <path d={s.crack} stroke="#FF4D3D" strokeWidth="1.2" />
                </g>
                {s.shards.map((q, j) => (
                  <path key={j} d={q.d} fill="#5B5563" stroke="#FF4D3D" strokeWidth="0.6" fillOpacity={q.o} strokeOpacity={q.o} />
                ))}
                {s.rays.map((r, j) => (
                  <path key={j} d={r.d} stroke={r.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={r.o} />
                ))}
              </g>
            ))}
          </svg>
          {v.seals.map((s, i) => (
            <span key={i} style={css(s.txt)}>{s.label}</span>
          ))}
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                breaks seal <b style={{ color: "#FF4D3D" }}>{v.nextLabel}</b>
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#FF4D3D" }}>Boss unlocked! 7% off</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#E9E2D6" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-boss" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-boss" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
