"use client";

import { useId } from "react";
import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Ray, type WidgetProps } from "./kit";
import "./Candy.css";

/** Food pack · Candy machine unlock. Ported from design-source/Candy.dc.html. */

function rv(K: Kit, heatColor: (x: number) => string) {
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
  const heat = ["#4A8CFF", "#7A6CF0", "#A35FE0", "#D85AB0", "#F0508A", "#F0603C", "#FFC93C"];
  const dark = ["#2C5DC0", "#4F43B8", "#7334AE", "#A13784", "#C02F66", "#BE3E20", "#C9901A"];
  const geo = (i: number) =>
    i <= 4 ? { x: 22 + (i - 1) * 32, y: 10, w: 32, sh: 54 } : i < 7 ? { x: 22 + (i - 5) * 32, y: 62, w: 32, sh: 106 } : { x: 86, y: 62, w: 64, sh: 106 };
  const shape = (i: number): { d: string; d2: string; hl: string; c2?: string } => {
    const k = i === 7 ? 0 : (i - 1) % 3;
    if (i === 7) return { d: "M-17 -7 h34 v14 h-34 Z", d2: "M-20 -9 h6 v18 h-6 Z M14 -9 h6 v18 h-6 Z", hl: "M-12 -3 h18", c2: "#B8862A" };
    if (k === 0) return { d: "M-7 0 a7 6 0 1 0 14 0 a7 6 0 1 0 -14 0", d2: "M-6 0 L-13 -5 L-13 5 Z M6 0 L13 -5 L13 5 Z", hl: "M-3 -3 q2 -1.5 4 -1" };
    if (k === 1) return { d: "M-8 -4 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0", d2: "M-1 3 h2 v12 h-2 Z", hl: "M-4 -6 q3 -3 6 -1", c2: "#FFFFFF" };
    return { d: "M-9 4 Q-9 -10 0 -10 Q9 -10 9 4 Z", d2: "M-10 3 h20 v3 h-20 Z", hl: "M-5 -3 q2 -4 5 -4" };
  };
  const tray = (i: number) => ({ x: 38 + (i - 1) * 16, y: 154 - (i % 2) * 3, r: (r2(i, 3) - 0.5) * 60 });
  const slots: { x: number; y: number; w: number; coil: string; glow: string; go: string | number; rays: Ray[]; label: string; txt: string }[] = [];
  const candy: { d: string; d2: string; hl: string; c: string; c2: string; tf: string }[] = [];
  const keys: { x: number; y: number; c: string }[] = [];
  tiers.forEach((x) => {
    const i = x.pct,
      g = geo(i),
      p = tierP(x),
      isR = shown >= x.amount,
      isN = !!(next && next.pct === i);
    const cx = g.x + g.w / 2,
      rest = g.sh - (i === 7 ? 15 : 14);
    let coil = "";
    const n = i === 7 ? 7 : 3.5,
      ph = p * Math.PI * 2 * 1.5;
    for (let j = 0; j <= 28; j++) {
      const u = j / 28,
        xx = g.x + 4 + u * (g.w - 8),
        yy = g.sh - 5 + 3.6 * Math.sin(ph + u * Math.PI * 2 * n);
      coil += (j ? " L" : "M") + f(xx) + " " + f(yy);
    }
    slots.push({
      x: g.x + 1,
      y: g.y,
      w: g.w - 2,
      coil,
      glow: isN ? "#FFC93C" : "#FFFFFF",
      go: isN ? (0.08 + 0.12 * pa * (0.6 + 0.4 * Math.sin(t * 0.008))).toFixed(3) : 0,
      rays: sparks(i, cx, 146, 9, 8, 22, [heat[i - 1], "#FFC93C", "#FFFFFF"], 300),
      label: i + "%",
      txt: lbl(i, g.x, g.sh - 0.5, "width: " + g.w + "px; text-align: center; font-family: Bungee, system-ui, sans-serif; font-size: 8px; line-height: 10px", "color: #FFC93C; font-size: 9px", "color: #8F9BC0", "color: #FFFFFF", "center"),
    });
    const sh = shape(i);
    let cxN = cx,
      cyN = rest,
      sc = 1.35 + 0.2 * out3(p),
      rot = 0;
    if (!isR) {
      cyN = rest + 2 * p;
      rot = Math.sin(p * Math.PI * 6) * 3 * p;
    } else {
      const tr = tray(i),
        dropA = b && b.tier === i ? age : 1e9,
        d = clamp(dropA / 520),
        dd = d * d;
      if (d < 1) {
        cxN = cx + (tr.x - cx) * d;
        cyN = rest + (tr.y - rest) * dd;
        rot = tr.r * d;
        sc = 1.55 - 0.6 * d;
      } else {
        cxN = tr.x;
        cyN = tr.y;
        rot = tr.r;
        sc = 0.9;
        if (i === 7) {
          cxN = 88;
          cyN = 150;
          rot = -6;
        }
      }
    }
    candy.push({ ...sh, c: heat[i - 1], c2: sh.c2 || dark[i - 1], tf: "translate(" + f(cxN) + " " + f(cyN) + ") rotate(" + f(rot) + ") scale(" + sc.toFixed(3) + ")" });
  });
  for (let r = 0; r < 4; r++)
    for (let c = 0; c < 3; c++) {
      const id = r * 3 + c,
        on = b && age < 500 && (id + Math.floor(age / 80)) % 4 === 0;
      keys.push({ x: 166 + c * 10, y: 40 + r * 10, c: on ? "#FFC93C" : "#F4F1FA" });
    }
  const shk = b && age < 320 ? Math.sin(age * 0.09) * 2.2 * (1 - age / 320) : 0;
  const maxed = !next,
    lamp = maxed ? (Math.floor(t / 220) % 2 ? "#FFC93C" : "#FF4F8B") : heatColor(fr);
  return {
    ...common,
    slots,
    candy,
    keys,
    lamp,
    shake: "translateX(" + f(shk) + "px)",
    disp: next ? next.pct + "%" : "WIN",
    dispOp: (0.55 + 0.45 * Math.abs(Math.sin(t * 0.004))).toFixed(2),
    confetti: confettiAt(10, 224, 60, 55, ["#FF4F8B", "#FFC93C", "#4A8CFF", "#A35FE0", "#FFFFFF"]),
  };
}

export default function Candy(props: WidgetProps) {
  const uid = useId().replace(/:/g, "");
  const clipId = "cdy-clip-" + uid;
  const K = useWidgetKit(props);
  const v = rv(K, K.heatColor);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #1E1638; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 18, background: "#FFE9F2", boxShadow: "0 18px 40px rgba(0,0,0,0.45)", color: "#2A1840" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "Bungee, system-ui, sans-serif", fontSize: 22, lineHeight: 1, color: "#FF4F8B", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>A treat drops per $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#2A1840" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 176, transform: v.shake }}>
          <svg width="212" height="176" viewBox="0 0 212 176" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <defs>
              <clipPath id={clipId}>
                <rect x="22" y="8" width="128" height="114" />
                <rect x="26" y="134" width="120" height="30" />
              </clipPath>
            </defs>
            <rect x="14" y="0" width="186" height="174" rx="12" fill="#FF4F8B" stroke="#2A1840" strokeWidth="1.8" />
            <rect x="20" y="6" width="132" height="118" rx="5" fill="#1B2140" stroke="#2A1840" strokeWidth="1.6" />
            {v.slots.map((s, i) => (
              <g key={i}>
                <rect x={s.x} y={s.y} width={s.w} height="44" rx="3" fill={s.glow} fillOpacity={s.go} />
                <path d={s.coil} fill="none" stroke="#A9B4CC" strokeWidth="1.6" strokeLinecap="round" />
              </g>
            ))}
            <rect x="22" y="54" width="128" height="9" fill="#323B63" />
            <rect x="22" y="106" width="128" height="9" fill="#323B63" />
            <rect x="26" y="134" width="120" height="30" rx="4" fill="#120E24" stroke="#2A1840" strokeWidth="1.6" />
            <g clipPath={`url(#${clipId})`}>
              {v.candy.map((c, i) => (
                <g key={i} transform={c.tf}>
                  <path d={c.d2} fill={c.c2} stroke="#2A1840" strokeWidth="1" />
                  <path d={c.d} fill={c.c} stroke="#2A1840" strokeWidth="1.2" />
                  <path d={c.hl} fill="none" stroke="#FFFFFF" strokeOpacity="0.75" strokeWidth="1.4" strokeLinecap="round" />
                </g>
              ))}
            </g>
            <path d="M28 136 h116" stroke="#3B2A63" strokeWidth="3" />
            <path d="M28 10 L28 118" stroke="#FFFFFF" strokeWidth="3" strokeOpacity="0.25" strokeLinecap="round" />
            <path d="M36 10 L36 50" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.2" strokeLinecap="round" />
            <rect x="158" y="8" width="36" height="20" rx="3" fill="#13301F" stroke="#2A1840" strokeWidth="1.4" />
            {v.keys.map((k, i) => (
              <circle key={i} cx={k.x} cy={k.y} r="3.6" fill={k.c} stroke="#2A1840" strokeWidth="1" />
            ))}
            <rect x="170" y="80" width="12" height="20" rx="3" fill="#E5E8F0" stroke="#2A1840" strokeWidth="1.2" />
            <path d="M176 84 v12" stroke="#2A1840" strokeWidth="2" strokeLinecap="round" />
            <circle cx="176" cy="120" r="9" fill={v.lamp} stroke="#2A1840" strokeWidth="1.4" />
            <circle cx="173" cy="117" r="2.5" fill="#FFFFFF" fillOpacity="0.6" />
            {v.slots.map((s, i) => (
              <g key={i}>
                {s.rays.map((r, j) => (
                  <path key={j} d={r.d} stroke={r.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={r.o} />
                ))}
              </g>
            ))}
          </svg>
          <span style={{ position: "absolute", left: 158, top: 11, width: 36, textAlign: "center", fontFamily: "Bungee, system-ui, sans-serif", fontSize: 10, lineHeight: "14px", color: "#6CFF9C", opacity: Number(v.dispOp) }}>{v.disp}</span>
          {v.slots.map((s, i) => (
            <span key={i} style={css(s.txt)}>{s.label}</span>
          ))}
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                drops the <b style={{ color: "#FF4F8B" }}>{v.nextLabel}</b> treat
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#FF4F8B" }}>Jackpot! 7% off</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#FFE9F2" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-candy" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-candy" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
