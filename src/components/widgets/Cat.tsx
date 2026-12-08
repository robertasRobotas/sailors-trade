"use client";

import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Ray, type WidgetProps } from "./kit";
import "./Cat.css";

/** Cat tower unlock. Ported from design-source/Cat.dc.html. */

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
  const Y = (i: number) => 180 - i * 21;
  const PX = (i: number) => (i % 2 ? 50 : 112);
  const spot = (i: number): number[] => (i === 0 ? [80, 180] : [PX(i) + (i % 2 ? 18 : 32), Y(i)]);
  const plats = tiers.map((x) => {
    const i = x.pct,
      isR = shown >= x.amount,
      isN = !!(next && next.pct === i);
    return {
      x: PX(i),
      y: f(Y(i)),
      c: isR ? K.heatColor((i - 1) / 6) : isN ? "#E4D6EC" : "#F1EAF4",
      rays: sparks(i, spot(i)[0], Y(i), 9, 10, 20, ["#8E5BD6", "#F29E4C", "#F2C14E"]),
      label: i + "%",
      txt: lbl(
        i,
        i % 2 ? 22 : 166,
        Y(i) - 4,
        "width: 26px; text-align: " + (i % 2 ? "right" : "left") + "; font-family: Fredoka, system-ui, sans-serif; font-weight: 700; font-size: 11px; line-height: 14px",
        "color: #8E5BD6; font-size: 13px",
        "color: #2E2338",
        "color: #B9A9C6",
        i % 2 ? "right center" : "left center",
      ),
    };
  });
  const p = next ? tierP(next) : 0;
  let pos = spot(current),
    rot = 0,
    sy = 1,
    face = current % 2 ? -1 : 1;
  if (next) face = next.pct % 2 ? -1 : 1;
  if (b && age < 520) {
    const a = spot(b.tier - 1),
      c = spot(b.tier),
      q = clamp(age / 520),
      e = q;
    pos = [a[0] + (c[0] - a[0]) * e, a[1] + (c[1] - a[1]) * e - 26 * Math.sin(Math.PI * q)];
    rot = (c[0] > a[0] ? 1 : -1) * 10 * Math.sin(Math.PI * q);
    face = c[0] > a[0] ? 1 : -1;
    sy = 1.05;
  } else if (next && p > 0.6) {
    sy = 1 - (0.12 * (p - 0.6)) / 0.4;
    rot = (Math.sin(t * 0.03) * 6 * (p - 0.6)) / 0.4;
  } else if (b && age < 700) {
    sy = 1 - 0.15 * Math.sin((Math.PI * (age - 520)) / 180);
  }
  const cat = "translate(" + f(pos[0]) + " " + f(pos[1]) + ") scale(" + face + " " + sy.toFixed(3) + ") rotate(" + f(rot) + ")";
  const ts = Math.sin(t * 0.004);
  const tail = "M-10 -6 Q-20 " + f(-10 + ts * 3) + " " + f(-18 + ts * 2) + " " + f(-22 + ts * 4);
  const headTf = "translate(9 -14) rotate(" + f(next ? -8 : Math.sin(t * 0.003) * 5) + ")";
  const mA = current === 7 ? (b && b.tier === 7 ? age : 1e9) : -1;
  const blink = mA >= 0 ? Math.sin(t * 0.002) > 0.3 : t % 3800 < 130;
  const fish = "translate(" + f(spot(7)[0] + 14) + " " + f(Y(7) - 6 + Math.sin(t * 0.005) * 1.5) + ") scale(" + (mA >= 0 ? 0 : 1) + ")";
  const hearts =
    mA >= 0
      ? Array.from({ length: 3 }, (_, j) => {
          const ph = (t * 0.0006 + j / 3) % 1,
            x0 = spot(7)[0] + 10 + Math.sin(ph * 6 + j) * 5,
            y0 = Y(7) - 30 - ph * 18,
            s = 0.5;
          return {
            d: "M" + f(x0) + " " + f(y0 + 4 * s) + " c" + f(-8 * s) + " " + f(-6 * s) + " " + f(-6 * s) + " " + f(-13 * s) + " 0 " + f(-9 * s) + " c" + f(6 * s) + " " + f(-4 * s) + " " + f(8 * s) + " " + f(3 * s) + " 0 " + f(9 * s) + " Z",
            o: Math.sin(Math.PI * ph).toFixed(2),
          };
        })
      : [];
  return {
    ...common,
    plats,
    cat,
    tail,
    headTf,
    eyeH: blink ? 0.3 : 2,
    fish,
    hearts,
    confetti: confettiAt(10, 224, 60, 55, ["#8E5BD6", "#F29E4C", "#6FB7E8", "#F0508A", "#F2C14E"]),
  };
}

export default function Cat(props: WidgetProps) {
  const K = useWidgetKit(props);
  const v = rv(K);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #EFE4F4; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 22, background: "#FFFCF7", boxShadow: "0 16px 36px rgba(70,40,90,0.16), inset 0 0 0 1px rgba(46,35,56,0.08)", color: "#2E2338" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Fredoka', system-ui, sans-serif", fontSize: 32, lineHeight: 1, color: "#8E5BD6", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>Climb a level per $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#2E2338" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 192 }}>
          <svg width="212" height="192" viewBox="0 0 212 192" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <rect x="99" y="30" width="14" height="152" fill="#D8C2A0" stroke="#2E2338" strokeWidth="1.4" />
            <path d="M99 44 l14 -6 M99 58 l14 -6 M99 72 l14 -6 M99 86 l14 -6 M99 100 l14 -6 M99 114 l14 -6 M99 128 l14 -6 M99 142 l14 -6 M99 156 l14 -6 M99 170 l14 -6 M99 178 l14 -6" stroke="#A98C62" strokeWidth="1" />
            <rect x="56" y="180" width="100" height="10" rx="4" fill="#8E5BD6" stroke="#2E2338" strokeWidth="1.4" />
            {v.plats.map((p, i) => (
              <g key={i}>
                <rect x={p.x} y={p.y} width="50" height="8" rx="4" fill={p.c} stroke="#2E2338" strokeWidth="1.4" />
                {p.rays.map((r, j) => (
                  <path key={j} d={r.d} stroke={r.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={r.o} />
                ))}
              </g>
            ))}
            <g transform={v.fish}>
              <path d="M-8 0 Q-2 -6 6 0 Q-2 6 -8 0 Z M6 0 L11 -4 L11 4 Z" fill="#6FB7E8" stroke="#2E2338" strokeWidth="1" />
            </g>
            <g transform={v.cat}>
              <path d={v.tail} stroke="#F29E4C" strokeWidth="4.5" strokeLinecap="round" fill="none" />
              <path d={v.tail} stroke="#2E2338" strokeWidth="1" strokeLinecap="round" fill="none" strokeOpacity="0" />
              <ellipse cx="0" cy="-8" rx="11" ry="8.5" fill="#F29E4C" stroke="#2E2338" strokeWidth="1.4" />
              <g transform={v.headTf}>
                <path d="M-8 -6 L-7 -15 L-2 -9 Z M8 -6 L7 -15 L2 -9 Z" fill="#F29E4C" stroke="#2E2338" strokeWidth="1.3" strokeLinejoin="round" />
                <circle cx="0" cy="-3" r="8.5" fill="#F29E4C" stroke="#2E2338" strokeWidth="1.4" />
                <path d="M-5 -10 l2 3 M0 -11 v3 M5 -10 l-2 3" stroke="#C9772E" strokeWidth="1.2" />
                <ellipse cx="-3" cy="-3" rx="1.3" ry={v.eyeH} fill="#2E2338" />
                <ellipse cx="3" cy="-3" rx="1.3" ry={v.eyeH} fill="#2E2338" />
                <path d="M-1 0 L1 0 L0 1.2 Z" fill="#F07C8E" />
                <path d="M-9 0 l-5 -1 M-9 2 l-5 1 M9 0 l5 -1 M9 2 l5 1" stroke="#2E2338" strokeWidth="0.6" />
              </g>
            </g>
            {v.hearts.map((h, i) => (
              <path key={i} d={h.d} fill="#F0508A" fillOpacity={h.o} />
            ))}
          </svg>
          {v.plats.map((p, i) => (
            <span key={i} style={css(p.txt)}>{p.label}</span>
          ))}
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                to leap to <b style={{ color: "#8E5BD6" }}>{v.nextLabel}</b>
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#8E5BD6" }}>Top of the tower! 7% off</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#2E2338" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-cat" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-cat" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
