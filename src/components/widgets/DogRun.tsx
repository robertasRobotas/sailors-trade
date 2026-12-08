"use client";

import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Ray, type WidgetProps } from "./kit";
import "./DogRun.css";

/** Running dog unlock. Ported from design-source/DogRun.dc.html. */

function rv(K: Kit) {
  const { f, t, cart, shown, max, tiers, next, current, b, age, pa, clamp, out3, back, bursting, popOf, confettiAt, common } = K;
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
  const X0 = 18,
    X1 = 186,
    ground = 84;
  const dx = X0 + (X1 - X0 - 20) * fr;
  const moving = Math.abs(cart - shown) > 0.5 && fr < 1;
  const mA = current === 7 ? (b && b.tier === 7 ? age : 1e9) : -1;
  const ph = t * (moving ? 0.028 : 0.006),
    sw = moving ? Math.sin(ph) : 0;
  const bounce = moving ? Math.abs(Math.sin(ph)) * -3 : 0,
    jump = mA >= 0 ? -Math.abs(Math.sin(t * 0.008)) * 12 : 0;
  const dy = ground - 16 + bounce + jump;
  const dog = "translate(" + f(dx) + " " + f(dy) + ") rotate(" + f(moving ? sw * 4 : 0) + ")";
  const leg = (x: number, a: number) => "M" + x + " 6 L" + f(x + Math.sin(a) * 7) + " " + f(6 + Math.cos(a) * 9);
  const legF = leg(9, sw * 0.9) + " " + leg(-9, -sw * 0.9),
    legB = leg(6, -sw * 0.9) + " " + leg(-12, sw * 0.9);
  const wag = Math.sin(t * (0.02 + current * 0.005)) * 0.6;
  const tail = "M-16 -4 Q-24 " + f(-12 + wag * 6) + " " + f(-26 + wag * 4) + " " + f(-16 + wag * 8);
  const eating = b && age < 600 && b.tier < 7;
  const headTf = "translate(16 -9) rotate(" + f(eating ? 14 * Math.sin(age * 0.03) : moving ? sw * 4 : 0) + ")";
  const ear = "M-3 -7 Q" + f(-12 - (moving ? 4 : 0)) + " " + f(-6 + sw * 3) + " -8 4 Q-4 0 -3 -7 Z";
  const tongue = moving || mA >= 0 ? "M8 7 Q9 " + f(13 + sw) + " 12 " + f(12 + sw) + " Q13 9 11 7 Z" : "";
  const bones = tiers.map((x) => {
    const i = x.pct,
      k = i - 1,
      isR = shown >= x.amount,
      bx = X0 + ((X1 - X0 - 20) * i) / 7 + 22,
      big = i === 7;
    return {
      tf: "translate(" + f(bx) + " " + f(ground - 4 + Math.sin(t * 0.004 + k) * 1.5) + ") scale(" + (big ? 1.4 : 1) + ") rotate(" + (big ? -10 : 0) + ")",
      o: isR && !(bursting(i) && age < 120) ? 0 : 1,
      rays: sparks(i, bx, ground - 6, 9, 6, 16, ["#FFF3DC", "#E2683C", "#33261C"]),
      label: i + "%",
      txt: lbl(i, bx - 15, 62, "width: 30px; text-align: center; font-family: 'Baloo 2', system-ui, sans-serif; font-weight: 800; font-size: 10px; line-height: 14px", "color: #E2683C; font-size: 12px", "color: #33261C", "color: #33261C"),
    };
  });
  let grass = "";
  for (let j = 0; j < 22; j++) {
    const gx = (j * 11 + r2(j, 1) * 6) % 212;
    grass += "M" + f(gx) + " 86 l2 -4 M" + f(gx + 3) + " 86 l-1 -3 ";
  }
  const hills = "M0 84 Q30 60 70 74 Q110 52 150 70 Q185 58 212 72 L212 84 Z";
  const dust = moving
    ? [0, 1, 2].map((j) => {
        const q = (t * 0.003 + j / 3) % 1;
        return { x: f(dx - 18 - q * 16), y: f(ground - 2 - q * 6), r: f(1.5 + q * 3), o: ((1 - q) * 0.6).toFixed(2) };
      })
    : [];
  const hs = mA >= 0 ? back(clamp(mA / 500)) : 0,
    hx = dx + 18,
    hy = dy - 26;
  const heart =
    hs > 0
      ? "M" + f(hx) + " " + f(hy + 4 * hs) + " c" + f(-8 * hs) + " " + f(-6 * hs) + " " + f(-6 * hs) + " " + f(-13 * hs) + " 0 " + f(-9 * hs) + " c" + f(6 * hs) + " " + f(-4 * hs) + " " + f(8 * hs) + " " + f(3 * hs) + " 0 " + f(9 * hs) + " Z"
      : "";
  return {
    ...common,
    dog,
    legF,
    legB,
    tail,
    headTf,
    ear,
    tongue,
    bones,
    grass,
    hills,
    dust,
    heart,
    confetti: confettiAt(10, 224, 60, 55, ["#E2683C", "#F2C14E", "#7DBB6A", "#F0508A", "#4A8CFF"]),
  };
}

export default function DogRun(props: WidgetProps) {
  const K = useWidgetKit(props);
  const v = rv(K);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #E3F2E1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 20, background: "linear-gradient(180deg, #F3FAFF 0%, #FFFDF6 100%)", boxShadow: "0 16px 36px rgba(40,80,40,0.16), inset 0 0 0 1px rgba(51,38,28,0.08)", color: "#33261C" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Baloo 2', system-ui, sans-serif", fontSize: 32, lineHeight: 1, color: "#E2683C", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>A treat every $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#33261C" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 82, overflow: "hidden", borderRadius: 12 }}>
          <svg width="212" height="82" viewBox="0 30 212 82" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0 }}>
            <path d={v.hills} fill="#CFE8C5" />
            <rect x="0" y="84" width="212" height="28" fill="#9ED08A" />
            <path d={v.grass} stroke="#7DBB6A" strokeWidth="1.4" strokeLinecap="round" />
            {v.bones.map((q, i) => (
              <g key={i}>
                <g transform={q.tf} opacity={q.o}>
                  <path d="M-7 -2 h14 M-7 2 h14" stroke="#33261C" strokeWidth="0" />
                  <rect x="-7" y="-2.5" width="14" height="5" rx="2" fill="#FFF3DC" stroke="#33261C" strokeWidth="1.1" />
                  <circle cx="-8" cy="-2.6" r="2.8" fill="#FFF3DC" stroke="#33261C" strokeWidth="1.1" />
                  <circle cx="-8" cy="2.6" r="2.8" fill="#FFF3DC" stroke="#33261C" strokeWidth="1.1" />
                  <circle cx="8" cy="-2.6" r="2.8" fill="#FFF3DC" stroke="#33261C" strokeWidth="1.1" />
                  <circle cx="8" cy="2.6" r="2.8" fill="#FFF3DC" stroke="#33261C" strokeWidth="1.1" />
                </g>
                {q.rays.map((r, j) => (
                  <path key={j} d={r.d} stroke={r.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={r.o} />
                ))}
              </g>
            ))}
            <g transform={v.dog}>
              <path d={v.legB} stroke="#A06A3A" strokeWidth="4" strokeLinecap="round" />
              <path d={v.tail} stroke="#C98B4E" strokeWidth="4" strokeLinecap="round" fill="none" />
              <ellipse cx="0" cy="0" rx="17" ry="10" fill="#D9A066" stroke="#33261C" strokeWidth="1.4" />
              <path d={v.legF} stroke="#D9A066" strokeWidth="4.5" strokeLinecap="round" />
              <g transform={v.headTf}>
                <circle cx="0" cy="0" r="9" fill="#D9A066" stroke="#33261C" strokeWidth="1.4" />
                <ellipse cx="8" cy="3" rx="6" ry="4.5" fill="#F2D3A8" stroke="#33261C" strokeWidth="1.2" />
                <circle cx="13" cy="1.5" r="1.8" fill="#33261C" />
                <circle cx="2" cy="-2" r="1.4" fill="#33261C" />
                <path d={v.tongue} fill="#F07C8E" stroke="#33261C" strokeWidth="0.8" />
                <path d={v.ear} fill="#9C6234" stroke="#33261C" strokeWidth="1.1" />
              </g>
            </g>
            <path d={v.heart} fill="#F0508A" />
            {v.dust.map((d, i) => (
              <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="#C7B79A" fillOpacity={d.o} />
            ))}
          </svg>
          {v.bones.map((q, i) => (
            <span key={i} style={css(q.txt)}>{q.label}</span>
          ))}
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                to the <b style={{ color: "#E2683C" }}>{v.nextLabel}</b> treat
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#E2683C" }}>Best boy ever! 7% off</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#33261C" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-dogrun" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-dogrun" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
