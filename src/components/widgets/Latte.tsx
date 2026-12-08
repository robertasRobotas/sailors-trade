"use client";

import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Ray, type WidgetProps } from "./kit";
import "./Latte.css";

/** Latte art unlock. Ported from design-source/Latte.dc.html. */

function rv(K: Kit) {
  const { f, t, shown, tiers, next, current, b, age, pa, clamp, out3, back, bursting, popOf, confettiAt, common } = K;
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
  const cx = 96;
  const fillR = 58;
  const leafY = (k: number) => 124 - k * 9.5,
    leafW = (k: number) => 34 - k * 3.4;
  const leaf = (k: number, s: number) => {
    const y = leafY(k),
      w = leafW(k) * s,
      h = 7 * s;
    return "M" + f(cx - w) + " " + f(y - h * 0.4) + " Q" + cx + " " + f(y + h * 1.6) + " " + f(cx + w) + " " + f(y - h * 0.4) + " Q" + cx + " " + f(y + h * 0.5) + " " + f(cx - w) + " " + f(y - h * 0.4) + " Z";
  };
  const leaves: { d: string; o: string | number }[] = [];
  const fx: { rays: Ray[]; label: string; txt: string; lead: string }[] = [];
  tiers.forEach((x) => {
    const i = x.pct,
      k = i - 1,
      isR = shown >= x.amount,
      isN = !!(next && next.pct === i),
      p = isN ? tierP(x) : 0;
    const s = isR ? (bursting(i) ? back(clamp(age / 420)) : 1) : out3(p);
    if (s > 0.02) leaves.push({ d: leaf(k, s), o: isR ? 1 : (0.5 + 0.5 * p).toFixed(2) });
    const ly = leafY(k);
    fx.push({
      rays: sparks(i, cx + leafW(k) + 6, ly, 7, 4, 12, ["#F7EEDF", "#A0522D"]),
      label: i + "%",
      txt: lbl(i, 2, ly - 7, "width: 28px; text-align: right; font-family: Young Serif, Georgia, serif; font-size: 10px; line-height: 14px; display: none", "", "", ""),
      lead: "",
    });
  });
  fx.forEach((q, k) => {
    const i = k + 1,
      ly = 140 - k * 16;
    q.lead = "M" + f(cx + leafW(k) + 3) + " " + f(leafY(k) - 1) + " L172 " + f(ly);
    q.txt = lbl(i, 174, ly - 7, "font-family: Young Serif, Georgia, serif; font-size: 10px; line-height: 14px; padding: 0 3px; border-radius: 6px; background: rgba(251,246,239,0.92)", "color: #A0522D; font-size: 12px", "color: #3B2A20", "color: #B8A897", "left center");
  });
  const mA = current === 7 ? (b && b.tier === 7 ? age : 1e9) : -1,
    hp = mA >= 0 ? out3(clamp(mA / 600)) : 0;
  const hy = 52,
    hs = 12 * hp;
  const heart =
    hp > 0
      ? "M" + cx + " " + f(hy + hs) + " C" + f(cx - hs * 1.8) + " " + f(hy) + " " + f(cx - hs) + " " + f(hy - hs * 1.1) + " " + cx + " " + f(hy - hs * 0.4) + " C" + f(cx + hs) + " " + f(hy - hs * 1.1) + " " + f(cx + hs * 1.8) + " " + f(hy) + " " + cx + " " + f(hy + hs) + " Z"
      : "";
  const pq = mA >= 0 ? clamp((mA - 500) / 500) : 0;
  const pull = pq > 0 ? "M" + cx + " " + f(40) + " L" + cx + " " + f(40 + 92 * pq) : "";
  const pouring = Math.abs(K.cart - shown) > 0.5 && next;
  let stream = "";
  if (pouring) {
    const k = pouring.pct - 1,
      y = leafY(k);
    stream = "M" + f(cx + 2) + " -6 Q" + f(cx + Math.sin(t * 0.02) * 2) + " " + f(y / 2) + " " + cx + " " + f(y);
  }
  const steam = [0, 1, 2].map((j) => {
    const ph = (t * 0.0005 + j / 3) % 1;
    return { d: "M" + f(70 + j * 26) + " " + f(28 - ph * 26) + " q5 -5 0 -10 q-5 -5 0 -10", o: (Math.sin(Math.PI * ph) * 0.25).toFixed(2) };
  });
  return { ...common, fillR, leaves, fx, heart, pull, stream, steam, confetti: confettiAt(10, 224, 60, 55, ["#A0522D", "#F7EEDF", "#6B3E22", "#F2C14E", "#E98AA0"]) };
}

export default function Latte(props: WidgetProps) {
  const K = useWidgetKit(props);
  const v = rv(K);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #E9DED2; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 18, background: "#FBF6EF", boxShadow: "0 16px 36px rgba(80,50,30,0.18), inset 0 0 0 1px rgba(59,42,32,0.08)", color: "#3B2A20" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Young Serif', Georgia, serif", fontSize: 30, lineHeight: 1, color: "#3B2A20", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>The art grows per $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#3B2A20" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 176 }}>
          <svg width="212" height="176" viewBox="0 0 212 176" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <circle cx="96" cy="90" r="80" fill="#FFFFFF" stroke="#3B2A20" strokeWidth="1.4" />
            <circle cx="96" cy="90" r="70" fill="none" stroke="#3B2A20" strokeOpacity="0.12" strokeWidth="1" />
            <path d="M30 76 Q0 70 -2 90 Q0 110 30 104" fill="none" stroke="#3B2A20" strokeWidth="9" strokeLinecap="round" />
            <path d="M30 76 Q0 70 -2 90 Q0 110 30 104" fill="none" stroke="#FFFFFF" strokeWidth="6.2" strokeLinecap="round" />
            <circle cx="96" cy="90" r="62" fill="#FFFFFF" stroke="#3B2A20" strokeWidth="1.6" />
            <circle cx="96" cy="90" r={v.fillR} fill="#6B3E22" />
            <circle cx="96" cy="90" r={v.fillR} fill="none" stroke="#B9824F" strokeWidth="5" strokeOpacity="0.8" />
            {v.leaves.map((l, i) => (
              <path key={i} d={l.d} fill="#F7EEDF" fillOpacity={l.o} stroke="#E5D3B8" strokeWidth="0.6" />
            ))}
            <path d={v.heart} fill="#F7EEDF" stroke="#E5D3B8" strokeWidth="0.6" />
            <path d={v.pull} stroke="#F7EEDF" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <path d={v.stream} stroke="#F7EEDF" strokeWidth="3" strokeLinecap="round" fill="none" />
            {v.steam.map((w, i) => (
              <path key={i} d={w.d} stroke="#3B2A20" strokeOpacity={w.o} strokeWidth="1.6" fill="none" strokeLinecap="round" />
            ))}
            {v.fx.map((q, i) => (
              <g key={i}>
                <path d={q.lead} stroke="#3B2A20" strokeOpacity="0.25" strokeWidth="0.8" strokeDasharray="2 2" />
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
                pours layer <b style={{ color: "#A0522D" }}>{v.nextLabel}</b>
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#A0522D" }}>Perfect pour! 7% off</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#3B2A20" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-latte" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-latte" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
