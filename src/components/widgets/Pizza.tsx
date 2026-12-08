"use client";

import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Pt, type Ray, type WidgetProps } from "./kit";
import "./Pizza.css";

/** Pizza slice unlock. Ported from design-source/Pizza.dc.html. */

function rv(K: Kit) {
  const { f, t, shown, tiers, next, current, b, age, pa, clamp, out3, bursting, popOf, confettiAt, common } = K;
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
  const cx = 106,
    cy = 88,
    R = 64,
    N = 7,
    A0 = -Math.PI / 2;
  const P = (a: number, r: number): Pt => [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  const sl = (k: number, r: number) => {
    const a0 = A0 + (k * 2 * Math.PI) / N,
      a1 = a0 + (2 * Math.PI) / N,
      p0 = P(a0, r),
      p1 = P(a1, r);
    return "M" + cx + " " + cy + " L" + f(p0[0]) + " " + f(p0[1]) + " A" + r + " " + r + " 0 0 1 " + f(p1[0]) + " " + f(p1[1]) + " Z";
  };
  const arc = (k: number, r: number) => {
    const a0 = A0 + (k * 2 * Math.PI) / N + 0.05,
      a1 = A0 + ((k + 1) * 2 * Math.PI) / N - 0.05,
      p0 = P(a0, r),
      p1 = P(a1, r);
    return "M" + f(p0[0]) + " " + f(p0[1]) + " A" + r + " " + r + " 0 0 1 " + f(p1[0]) + " " + f(p1[1]);
  };
  const slots: { d: string; label: string; txt: string }[] = [];
  const slices: {
    tf: string;
    o: string;
    d: string;
    crust: string;
    cs: string;
    pep: { x: string; y: string; x2: string; y2: string }[];
    basil: string;
    rays: Ray[];
  }[] = [];
  tiers.forEach((x) => {
    const i = x.pct,
      k = i - 1,
      isR = shown >= x.amount,
      isN = !!(next && next.pct === i),
      p = isN ? tierP(x) : 0;
    const mid = A0 + ((k + 0.5) * 2 * Math.PI) / N,
      lp = P(mid, 79);
    slots.push({
      d: sl(k, R),
      label: i + "%",
      txt: lbl(i, lp[0] - 14, lp[1] - 7, "width: 28px; text-align: center; font-family: Lilita One, system-ui, sans-serif; font-size: 11px; line-height: 14px", "color: #D2372B; font-size: 13px", "color: #3B2314", "color: #3B2314"),
    });
    if (isR || (isN && p > 0.02)) {
      let d = isR ? 0 : 46 * (1 - out3(p));
      if (isR && bursting(i) && age < 240) d = -3 * Math.sin((Math.PI * age) / 240);
      const o = isR ? 1 : 0.35 + 0.5 * p;
      const pep = [0.42, 0.72, 0.62].map((rr, j) => {
        const a = mid + (j - 1) * 0.28 * (j === 0 ? 0 : 1) + (j === 2 ? 0.05 : 0),
          q = P(a + (j === 1 ? -0.2 : j === 2 ? 0.22 : 0), R * rr);
        return { x: f(q[0]), y: f(q[1]), x2: f(q[0] - 1.5), y2: f(q[1] + 1) };
      });
      const bq = P(mid + 0.1, R * 0.28);
      slices.push({
        tf: "translate(" + f(Math.cos(mid) * d) + " " + f(Math.sin(mid) * d) + ")",
        o: o.toFixed(2),
        d: sl(k, R),
        crust: arc(k, R - 2),
        cs: "",
        pep,
        basil: "M" + f(bq[0]) + " " + f(bq[1]) + " q4 -5 8 0 q-4 5 -8 0 Z",
        rays: sparks(i, P(mid, R)[0], P(mid, R)[1], 9, 8, 18, ["#D2372B", "#F4C24F", "#4E9A3B"]),
      });
    }
  });
  const mA = current === 7 ? (b && b.tier === 7 ? age : 1e9) : -1;
  const steam =
    mA >= 0
      ? Array.from({ length: 3 }, (_, j) => {
          const ph = (t * 0.0006 + j / 3) % 1,
            x0 = 86 + j * 20,
            y0 = 60 - ph * 50;
          return { d: "M" + f(x0) + " " + f(y0) + " q6 -6 0 -12 q-6 -6 0 -12", o: (Math.sin(Math.PI * ph) * 0.7).toFixed(2) };
        })
      : [];
  return { ...common, slots, slices, steam, confetti: confettiAt(10, 224, 70, 55, ["#D2372B", "#F4C24F", "#4E9A3B", "#FFF8EC", "#C98A3E"]) };
}

export default function Pizza(props: WidgetProps) {
  const K = useWidgetKit(props);
  const v = rv(K);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #F6E3C8; background-image: linear-gradient(45deg, rgba(200,40,40,0.08) 25%, transparent 25%, transparent 75%, rgba(200,40,40,0.08) 75%), linear-gradient(45deg, rgba(200,40,40,0.08) 25%, transparent 25%, transparent 75%, rgba(200,40,40,0.08) 75%); background-size: 24px 24px; background-position: 0 0, 12px 12px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 18, background: "#FFF8EC", boxShadow: "0 16px 36px rgba(90,40,10,0.2), inset 0 0 0 1px rgba(59,35,20,0.1)", color: "#3B2314" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Lilita One', system-ui, sans-serif", fontSize: 32, lineHeight: 1, color: "#D2372B", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>A slice per $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#3B2314" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 176 }}>
          <svg width="212" height="176" viewBox="0 0 212 176" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <circle cx="106" cy="88" r="74" fill="#E8C9A0" stroke="#3B2314" strokeWidth="1.4" />
            <circle cx="106" cy="88" r="68" fill="none" stroke="#3B2314" strokeOpacity="0.15" strokeWidth="1" />
            {v.slots.map((s, i) => (
              <path key={i} d={s.d} fill="none" stroke="#3B2314" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="3 3" />
            ))}
            {v.slices.map((s, i) => (
              <g key={i}>
                <g transform={s.tf} opacity={s.o}>
                  <path d={s.d} fill="#F4C24F" stroke="#3B2314" strokeWidth="1.4" strokeLinejoin="round" />
                  <path d={s.crust} stroke="#C98A3E" strokeWidth="7" fill="none" strokeLinecap="round" />
                  <path d={s.crust} stroke="#3B2314" strokeWidth="1" fill="none" strokeOpacity="0.4" transform={s.cs} />
                  {s.pep.map((q, j) => (
                    <g key={j}>
                      <circle cx={q.x} cy={q.y} r="5" fill="#C8372D" stroke="#3B2314" strokeWidth="0.8" />
                      <circle cx={q.x2} cy={q.y2} r="1.2" fill="#8E1F17" />
                    </g>
                  ))}
                  <path d={s.basil} fill="#4E9A3B" />
                </g>
                {s.rays.map((r, j) => (
                  <path key={j} d={r.d} stroke={r.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={r.o} />
                ))}
              </g>
            ))}
            {v.steam.map((w, i) => (
              <path key={i} d={w.d} stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" strokeOpacity={w.o} />
            ))}
          </svg>
          {v.slots.map((s, i) => (
            <span key={i} style={css(s.txt)}>{s.label}</span>
          ))}
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                serves the <b style={{ color: "#D2372B" }}>{v.nextLabel}</b> slice
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#D2372B" }}>Whole pie! 7% off</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#3B2314" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-pizza" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-pizza" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
