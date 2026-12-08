"use client";

import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Ray, type WidgetProps } from "./kit";
import "./XP.css";

/** XP bar level-up unlock. Ported from design-source/XP.dc.html. */

function rv(K: Kit) {
  const { f, t, shown, max, tiers, next, current, b, age, pa, clamp, out3, back, bursting, popOf, confettiAt, common } = K;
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
  const lvl = current,
    inLvl = next ? tierP(next) : 1;
  const barW = f(134 * (next ? inLvl : 1));
  const xpTxt = next ? "XP " + Math.floor(inLvl * 1000) + " / 1000" : "XP MAX";
  const bs = b && age < 600 ? 1 + 0.25 * Math.sin((Math.PI * age) / 600) : 1;
  const badgeTf = "translate(32 42) scale(" + bs.toFixed(3) + ") rotate(" + f(b && age < 600 ? Math.sin(age * 0.03) * 8 * (1 - age / 600) : 0) + ")";
  const burst = b ? sparks(b.tier, 32, 42, 12, 30, 44, ["#7CFF6B", "#FFE45C", "#E8E6FF"]) : [];
  const moving = Math.abs(K.cart - shown) > 0.5 && next;
  const orbs: { x: string; y: string; o: string }[] = [];
  if (moving)
    for (let j = 0; j < 5; j++) {
      const q = (t * 0.0015 + j / 5) % 1,
        tx = 73 + 134 * inLvl,
        x = 20 + (tx - 20) * q,
        y = 118 - (118 - 38) * q - Math.sin(Math.PI * q) * 30;
      orbs.push({ x: f(x), y: f(y), o: (q < 0.9 ? 1 : (1 - q) * 10).toFixed(2) });
    }
  const PX = (k: number) => 1 + k * 30.3;
  const pips = tiers.map((x) => {
    const i = x.pct,
      k = i - 1,
      isR = shown >= x.amount,
      isN = !!(next && next.pct === i),
      c = K.heatColor(k / 6);
    return {
      x: f(PX(k)),
      fill: isR ? c : "#0E0B1E",
      stroke: isR ? "#E8E6FF" : isN ? (pa > 0.5 ? "#7CFF6B" : "#3B3470") : "#3B3470",
      label: i + "%",
      txt: lbl(i, PX(k), 92, "width: 26px; text-align: center; font-family: 'Press Start 2P', monospace; font-size: 7px; line-height: 10px", "color: #0E0B1E", "color: #0E0B1E", "color: #6E66B0"),
    };
  });
  const showB = b && age < 900,
    bq = showB ? clamp(age / 250) : 0,
    bo = showB ? (age < 650 ? 1 : 1 - (age - 650) / 250) : current === 7 ? 1 : 0;
  const banner =
    "position: absolute; left: 56px; top: 26px; width: 156px; padding: 4px 0; background: #17132E; box-shadow: 0 0 0 2px #FFE45C; text-align: center; font-family: 'Press Start 2P', monospace; font-size: " +
    (current === 7 && !showB ? 0 : 13) +
    "px; line-height: 20px; color: #FFE45C; text-shadow: 2px 2px 0 #E0457B, 0 0 10px rgba(255,228,92,0.6); opacity: " +
    (showB ? bo : 0).toFixed(2) +
    "; transform: scale(" +
    (showB ? back(bq) : 1).toFixed(3) +
    ")";
  const numTxt =
    "position: absolute; left: 6px; top: 38px; width: 52px; text-align: center; font-family: 'Press Start 2P', monospace; font-size: 16px; line-height: 18px; color: " +
    (current === 7 ? "#FFE45C" : "#E8E6FF") +
    "; transform: scale(" +
    bs.toFixed(3) +
    ")";
  return {
    ...common,
    // Source: current === 7 ? ('MAX'.slice(0, 1) === 'M' && current === 7 ? '7' : lvl) : lvl — always '7' at max.
    lvl: current === 7 ? "7" : lvl,
    barW,
    xpTxt,
    badgeTf,
    burst,
    orbs,
    pips,
    heat: K.heatColor(fr),
    banner,
    bannerTxt: current === 7 ? "MAX LEVEL!" : "LEVEL UP!",
    numTxt,
    lvTxt: "position: absolute; left: 6px; top: 24px; width: 52px; text-align: center; font-family: 'Press Start 2P', monospace; font-size: 7px; line-height: 10px; color: #9A94D6",
    confetti: confettiAt(10, 224, 60, 55, ["#7CFF6B", "#FFE45C", "#E0457B", "#5CC8FF", "#E8E6FF"]),
  };
}

export default function XP(props: WidgetProps) {
  const K = useWidgetKit(props);
  const v = rv(K);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #0E0B1E; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 6, background: "#17132E", boxShadow: "0 0 0 2px #3B3470, 0 0 0 4px #0E0B1E, 0 0 0 6px #3B3470, 0 20px 40px rgba(0,0,0,0.6)", color: "#E8E6FF" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 18, lineHeight: 1, color: "#7CFF6B", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>Level up per $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#E8E6FF" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 124, marginTop: 4 }}>
          <svg width="212" height="124" viewBox="0 0 212 124" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <g transform={v.badgeTf}>
              <path d="M0 -30 L26 -15 L26 15 L0 30 L-26 15 L-26 -15 Z" fill="#2A2452" stroke={v.heat} strokeWidth="3" />
              <path d="M0 -23 L20 -11.5 L20 11.5 L0 23 L-20 11.5 L-20 -11.5 Z" fill="none" stroke="#3B3470" strokeWidth="2" />
            </g>
            {v.burst.map((r, i) => (
              <path key={i} d={r.d} stroke={r.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={r.o} />
            ))}
            <rect x="70" y="30" width="140" height="16" fill="#0E0B1E" stroke="#3B3470" strokeWidth="2" />
            <rect x="73" y="33" width={v.barW} height="10" fill="#7CFF6B" />
            <rect x="73" y="33" width={v.barW} height="3" fill="#C9FFC2" />
            <path d="M90 33 v10 M107 33 v10 M124 33 v10 M141 33 v10 M158 33 v10 M175 33 v10 M192 33 v10" stroke="#0E0B1E" strokeWidth="2" />
            {v.orbs.map((o, i) => (
              <rect key={i} x={o.x} y={o.y} width="4" height="4" fill="#7CFF6B" fillOpacity={o.o} />
            ))}
            {v.pips.map((p, i) => (
              <rect key={i} x={p.x} y="84" width="26" height="26" fill={p.fill} stroke={p.stroke} strokeWidth="2" />
            ))}
          </svg>
          <span style={css(v.lvTxt)}>LV</span>
          <span style={css(v.numTxt)}>{v.lvl}</span>
          <span style={{ position: "absolute", left: 70, top: 10, fontFamily: "'Press Start 2P', monospace", fontSize: 8, lineHeight: "12px", color: "#E8E6FF" }}>SHOPPER</span>
          <span style={{ position: "absolute", left: 70, top: 52, fontFamily: "'Press Start 2P', monospace", fontSize: 7, lineHeight: "10px", color: "#9A94D6" }}>{v.xpTxt}</span>
          {v.pips.map((p, i) => (
            <span key={i} style={css(p.txt)}>{p.label}</span>
          ))}
          <span style={css(v.banner)}>{v.bannerTxt}</span>
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                XP to level <b style={{ color: "#7CFF6B" }}>{v.nextLabel}</b>
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#7CFF6B" }}>Max level! 7% off</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#E8E6FF" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-xp" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-xp" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
