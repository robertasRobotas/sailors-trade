"use client";

import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Ray, type WidgetProps } from "./kit";
import "./Robot.css";

/** Robot build unlock. Ported from design-source/Robot.dc.html. */

function rv(K: Kit) {
  const { f, t, shown, next, current, b, age, pa, clamp, out3, bursting, popOf, confettiAt, common } = K;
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
  const C = [
      [106, 120],
      [106, 85],
      [106, 84],
      [106, 70],
      [106, 40],
      [106, 40],
      [106, 8],
    ],
    NAMES = ["legs", "body", "lights", "arms", "head", "face", "antenna"];
  // Source builds a flat `out` object with keys o0..o6, gO0..gO6, t0..t6; kept here as three arrays indexed by k.
  const o: string[] = [],
    gO: number[] = [],
    tf: string[] = [];
  const mA = current === 7 ? (b && b.tier === 7 ? age : 1e9) : -1,
    on = mA >= 0;
  const fx = C.map((c, k) => {
    const i = k + 1,
      isR = shown >= i * 1000,
      isN = !!(next && next.pct === i),
      p = isN ? tierP({ amount: i * 1000 }) : 0;
    let dy = 0,
      op = 0;
    if (isR) {
      op = 1;
      if (bursting(i) && age < 420) {
        const q = age / 420;
        dy = -40 * (1 - q) * (1 - q);
      }
    } else if (isN) {
      op = 0.15 + 0.35 * p;
      dy = -24 * (1 - p);
    }
    o[k] = op.toFixed(2);
    gO[k] = isR ? 0 : isN ? 0.5 : 0.22;
    const sq = bursting(i) && age > 380 && age < 600 ? 1 - 0.06 * Math.sin((Math.PI * (age - 380)) / 220) : 1;
    tf[k] = "translate(0 " + f(dy) + ") translate(" + c[0] + " " + c[1] + ") scale(" + (1 / sq).toFixed(3) + " " + sq.toFixed(3) + ") translate(" + -c[0] + " " + -c[1] + ")";
    const lx = k % 2 ? 164 : 6,
      ly = [118, 104, 86, 44, 34, 22, 6][k];
    return {
      rays: isR && bursting(i) && age > 380 ? sparks(i, c[0], c[1], 10, 20, 32, ["#FF5A36", "#4A8CFF", "#FFC93C"], 380) : [],
      label: i + "% " + NAMES[k],
      txt: lbl(i, lx, ly, "font-family: Bungee, system-ui, sans-serif; font-size: 8px; line-height: 12px; letter-spacing: 0.3px", "color: #FF5A36; font-size: 9px", "color: #1F2E44", "color: #8FA0B5", k % 2 ? "left center" : "left center"),
    };
  });
  const bl = (j: number) =>
    on
      ? Math.floor(t / 180 + j) % 3 === 0
        ? "#7FE3C3"
        : "#2C4A63"
      : current >= 3
        ? Math.floor(t / 400 + j) % 3 === 0
          ? "#FFC93C"
          : "#2C4A63"
        : "#2C4A63";
  const look = Math.sin(t * 0.002) * 1.6;
  const wave = on ? Math.sin(t * 0.012) * 25 : 0;
  const dance = on ? Math.sin(t * 0.008) * 3 : 0,
    hop = on ? Math.abs(Math.sin(t * 0.008)) * -5 : 0;
  return {
    ...common,
    o,
    gO,
    tf,
    fx,
    led1: bl(0),
    led2: bl(1),
    led3: bl(2),
    px1: f(96 + look),
    px2: f(116 + look),
    pupil: on ? 3 : 2.2,
    eyeC: on ? "#4A8CFF" : "#1F2E44",
    mouth: on ? "M98 48 Q106 54 114 48" : "M99 49 L113 49",
    glowR: f(on ? 6 + 3 * Math.sin(t * 0.015) : 0),
    armL: "rotate(" + f(-wave) + " 70 71)",
    armR: "rotate(" + f(wave) + " 142 71)",
    bot: "translate(0 " + f(hop) + ") rotate(" + f(dance) + " 106 136)",
    confetti: confettiAt(10, 224, 60, 55, ["#FF5A36", "#4A8CFF", "#FFC93C", "#7FE3C3", "#1F2E44"]),
  };
}

export default function Robot(props: WidgetProps) {
  const K = useWidgetKit(props);
  const v = rv(K);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #DFF1FA; background-image: radial-gradient(rgba(40,90,140,0.12) 1.2px, transparent 1.6px); background-size: 14px 14px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 18, background: "#FFFFFF", boxShadow: "0 0 0 2px #1F2E44, 0 5px 0 2px #1F2E44, 0 20px 36px rgba(31,46,68,0.2)", color: "#1F2E44" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Bungee', system-ui, sans-serif", fontSize: 26, lineHeight: 1, color: "#FF5A36", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>A robot part per $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#1F2E44" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 166 }}>
          <svg width="212" height="166" viewBox="0 0 212 166" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <ellipse cx="106" cy="138" rx="50" ry="5" fill="#1F2E44" fillOpacity="0.1" />
            <g transform={v.bot}>
              <path d="M74 104 h64 v32 h-64 Z" fill="none" stroke="#1F2E44" strokeOpacity={v.gO[0]} strokeDasharray="3 2.5" strokeWidth="1" />
              <g opacity={v.o[0]}>
                <g transform={v.tf[0]}>
                  <rect x="74" y="122" width="22" height="14" rx="4" fill="#FF5A36" stroke="#1F2E44" strokeWidth="1.6" />
                  <rect x="116" y="122" width="22" height="14" rx="4" fill="#FF5A36" stroke="#1F2E44" strokeWidth="1.6" />
                  <rect x="80" y="104" width="10" height="20" fill="#9AA8BA" stroke="#1F2E44" strokeWidth="1.4" />
                  <rect x="122" y="104" width="10" height="20" fill="#9AA8BA" stroke="#1F2E44" strokeWidth="1.4" />
                </g>
              </g>
              <path d="M70 62 h72 v46 h-72 Z" fill="none" stroke="#1F2E44" strokeOpacity={v.gO[1]} strokeDasharray="3 2.5" strokeWidth="1" />
              <g opacity={v.o[1]}>
                <g transform={v.tf[1]}>
                  <rect x="70" y="62" width="72" height="46" rx="8" fill="#4A8CFF" stroke="#1F2E44" strokeWidth="1.6" />
                  <rect x="84" y="72" width="44" height="24" rx="4" fill="#1F2E44" />
                </g>
              </g>
              <path d="M86 76 h40 v16 h-40 Z" fill="none" stroke="#1F2E44" strokeOpacity={v.gO[2]} strokeDasharray="3 2.5" strokeWidth="1" />
              <g opacity={v.o[2]}>
                <g transform={v.tf[2]}>
                  <circle cx="94" cy="84" r="3" fill={v.led1} />
                  <circle cx="106" cy="84" r="3" fill={v.led2} />
                  <circle cx="118" cy="84" r="3" fill={v.led3} />
                </g>
              </g>
              <path d="M40 62 h30 v14 h-30 Z M142 62 h30 v14 h-30 Z" fill="none" stroke="#1F2E44" strokeOpacity={v.gO[3]} strokeDasharray="3 2.5" strokeWidth="1" />
              <g opacity={v.o[3]}>
                <g transform={v.tf[3]}>
                  <g transform={v.armL}>
                    <rect x="50" y="66" width="20" height="10" rx="5" fill="#9AA8BA" stroke="#1F2E44" strokeWidth="1.4" />
                    <path d="M44 62 a7 7 0 1 0 0.1 14" stroke="#1F2E44" strokeWidth="5" fill="none" strokeLinecap="round" />
                  </g>
                  <g transform={v.armR}>
                    <rect x="142" y="66" width="20" height="10" rx="5" fill="#9AA8BA" stroke="#1F2E44" strokeWidth="1.4" />
                    <path d="M168 62 a7 7 0 1 1 -0.1 14" stroke="#1F2E44" strokeWidth="5" fill="none" strokeLinecap="round" />
                  </g>
                </g>
              </g>
              <path d="M80 22 h52 v34 h-52 Z" fill="none" stroke="#1F2E44" strokeOpacity={v.gO[4]} strokeDasharray="3 2.5" strokeWidth="1" />
              <g opacity={v.o[4]}>
                <g transform={v.tf[4]}>
                  <rect x="100" y="54" width="12" height="9" fill="#9AA8BA" stroke="#1F2E44" strokeWidth="1.4" />
                  <rect x="80" y="22" width="52" height="34" rx="9" fill="#FFC93C" stroke="#1F2E44" strokeWidth="1.6" />
                  <rect x="76" y="32" width="5" height="12" rx="2" fill="#FF5A36" stroke="#1F2E44" strokeWidth="1.2" />
                  <rect x="131" y="32" width="5" height="12" rx="2" fill="#FF5A36" stroke="#1F2E44" strokeWidth="1.2" />
                </g>
              </g>
              <path d="M88 30 h36 v18 h-36 Z" fill="none" stroke="#1F2E44" strokeOpacity={v.gO[5]} strokeDasharray="3 2.5" strokeWidth="1" />
              <g opacity={v.o[5]}>
                <g transform={v.tf[5]}>
                  <circle cx="96" cy="37" r="6" fill="#FFFFFF" stroke="#1F2E44" strokeWidth="1.4" />
                  <circle cx="116" cy="37" r="6" fill="#FFFFFF" stroke="#1F2E44" strokeWidth="1.4" />
                  <circle cx={v.px1} cy="37" r={v.pupil} fill={v.eyeC} />
                  <circle cx={v.px2} cy="37" r={v.pupil} fill={v.eyeC} />
                  <path d={v.mouth} stroke="#1F2E44" strokeWidth="1.6" fill="none" strokeLinecap="round" />
                </g>
              </g>
              <path d="M102 2 h8 v20 h-8 Z" fill="none" stroke="#1F2E44" strokeOpacity={v.gO[6]} strokeDasharray="3 2.5" strokeWidth="1" />
              <g opacity={v.o[6]}>
                <g transform={v.tf[6]}>
                  <path d="M106 22 L106 8" stroke="#1F2E44" strokeWidth="1.6" />
                  <circle cx="106" cy="6" r="4" fill="#FF5A36" stroke="#1F2E44" strokeWidth="1.4" />
                  <circle cx="106" cy="6" r={v.glowR} fill="#FF5A36" fillOpacity="0.25" />
                </g>
              </g>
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
                adds part <b style={{ color: "#FF5A36" }}>{v.nextLabel}</b>
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#FF5A36" }}>It is alive! 7% off</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#1F2E44" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-robot" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-robot" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
