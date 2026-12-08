"use client";

import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Ray, type WidgetProps } from "./kit";
import "./Piano.css";

/** Piano keys unlock. Ported from design-source/Piano.dc.html. */

type Floater = { tf: string; o: string; c: string };

function rv(K: Kit) {
  const { f, t, shown, tiers, next, current, b, age, pa, clamp, out3, back, bursting, popOf, confettiAt, common, heatColor } = K;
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
  const X = (k: number) => 1 + k * 30.1;
  const mA = current === 7 ? (b && b.tier === 7 ? age : 1e9) : -1;
  const keys = tiers.map((x) => {
    const i = x.pct,
      k = i - 1,
      isR = shown >= x.amount,
      isN = !!(next && next.pct === i),
      p = isN ? tierP(x) : 0;
    const press = bursting(i) ? Math.sin(Math.PI * clamp(age / 260)) : mA >= 0 && mA < 1e8 ? Math.sin(Math.PI * clamp((mA - 300 - k * 70) / 220)) : 0;
    const c = heatColor(k / 6);
    return {
      x: f(X(k)),
      h: f(74 + press * 3),
      fill: isR ? "#FFF8EA" : isN ? "#EDE4D3" : "#CFC6B6",
      c,
      gy: f(141 + press * 3),
      go: isR ? 1 : p.toFixed(2),
      rays: sparks(i, X(k) + 14.5, 72, 9, 6, 18, [c, "#E9B44C", "#FFFFFF"]),
      label: i + "%",
      txt: lbl(i, X(k), 124 + press * 3, "width: 29px; text-align: center; font-family: DM Serif Display, Georgia, serif; font-size: 11px; line-height: 13px", "color: #7A1F2B; font-size: 13px", "color: #2B2135", "color: #8E8475"),
    };
  });
  const blacks = [0, 1, 3, 4, 5].map((k) => f(X(k) + 21.5));
  const notes = tiers.map((x) => {
    const i = x.pct,
      k = i - 1,
      isR = shown >= x.amount,
      isN = !!(next && next.pct === i),
      p = isN ? tierP(x) : 0;
    const yy = 46 - k * 4,
      land = bursting(i) ? back(clamp(age / 380)) : 1,
      bob = isR ? Math.sin(t * 0.004 + k) * 1.2 : 0;
    return {
      tf: "translate(" + f(X(k) + 13) + " " + f(yy + bob) + ") scale(" + (isR ? land : 1).toFixed(3) + ")",
      o: isR ? 1 : isN ? (0.15 + 0.4 * p).toFixed(2) : 0,
      c: isR ? heatColor(k / 6) : "#F4EBDD",
    };
  });
  const floaters: Floater[] = [];
  if (b && age < 1400) {
    const k = b.tier - 1,
      q = age / 1400;
    for (let j = 0; j < 3; j++) {
      const qq = clamp(q * 1.2 - j * 0.12);
      floaters.push({
        tf: "translate(" + f(X(k) + 14 + Math.sin(qq * 6 + j) * 10 + (j - 1) * 8) + " " + f(70 - qq * 60) + ")",
        o: (Math.sin(Math.PI * qq) * 0.9).toFixed(2),
        c: heatColor(k / 6),
      });
    }
  }
  return {
    ...common,
    keys,
    blacks,
    notes,
    floaters,
    confetti: confettiAt(10, 224, 60, 55, ["#E9B44C", "#7A1F2B", "#F4EBDD", "#9B6BFF", "#4A8CFF"]),
  };
}

export default function Piano(props: WidgetProps) {
  const K = useWidgetKit(props);
  const v = rv(K);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #1A1420; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 16, background: "linear-gradient(180deg, #2B2135 0%, #1E1726 100%)", boxShadow: "inset 0 0 0 1px rgba(233,180,76,0.2), 0 18px 40px rgba(0,0,0,0.5)", color: "#F4EBDD" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 32, lineHeight: 1, color: "#E9B44C", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>Play a note per $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#F4EBDD" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 150 }}>
          <svg width="212" height="150" viewBox="0 0 212 150" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <path d="M0 18 h212 M0 26 h212 M0 34 h212 M0 42 h212 M0 50 h212" stroke="#F4EBDD" strokeOpacity="0.18" strokeWidth="0.8" />
            {v.notes.map((n, i) => (
              <g key={i} transform={n.tf} opacity={n.o}>
                <ellipse cx="0" cy="0" rx="4.6" ry="3.4" transform="rotate(-20)" fill={n.c} />
                <path d="M4 -1 V-20" stroke={n.c} strokeWidth="1.4" />
                <path d="M4 -20 Q10 -16 9 -10" stroke={n.c} strokeWidth="1.6" fill="none" />
              </g>
            ))}
            {v.floaters.map((n, i) => (
              <g key={i} transform={n.tf} opacity={n.o}>
                <ellipse cx="0" cy="0" rx="4" ry="3" transform="rotate(-20)" fill={n.c} />
                <path d="M3.5 -1 V-16" stroke={n.c} strokeWidth="1.3" />
              </g>
            ))}
            <rect x="0" y="66" width="212" height="84" rx="8" fill="#0F0B14" />
            <rect x="0" y="66" width="212" height="6" fill="#7A1F2B" />
            {v.keys.map((k, i) => (
              <g key={i}>
                <rect x={k.x} y="72" width="29" height={k.h} rx="3" fill={k.fill} stroke="#0F0B14" strokeWidth="1" />
                <rect x={k.x} y={k.gy} width="29" height="5" rx="2" fill={k.c} fillOpacity={k.go} />
                {k.rays.map((r, j) => (
                  <path key={j} d={r.d} stroke={r.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={r.o} />
                ))}
              </g>
            ))}
            {v.blacks.map((k, i) => (
              <g key={i}>
                <rect x={k} y="72" width="16" height="44" rx="2" fill="#15101B" stroke="#000000" strokeWidth="1" />
                <rect x={k} y="72" width="16" height="4" fill="#3A2F44" />
              </g>
            ))}
          </svg>
          {v.keys.map((k, i) => (
            <span key={i} style={css(k.txt)}>{k.label}</span>
          ))}
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                plays the <b style={{ color: "#E9B44C" }}>{v.nextLabel}</b> note
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#E9B44C" }}>Encore! 7% off</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#F4EBDD" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-piano" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-piano" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
