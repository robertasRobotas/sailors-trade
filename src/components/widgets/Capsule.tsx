"use client";

import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Ray, type WidgetProps } from "./kit";
import "./Capsule.css";

/** Capsule (gacha) machine unlock. Ported from design-source/Capsule.dc.html. */

function rv(K: Kit) {
  const { f, t, shown, tiers, next, current, b, age, pa, clamp, out3, back, bursting, popOf, confettiAt, common } = K;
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
  const sx = (k: number) => 16 + k * 30;
  // (source also computes an unused `tilt` flag here; it has no effect on output)
  const seg = Math.min(7, shown / 1000),
    p = seg - Math.floor(seg);
  const crank = "translate(86 116) rotate(" + f((shown / 1000) * 360) + ")";
  const shake = b && age < 380 ? Math.sin(age * 0.09) * 2.4 * (1 - age / 380) : 0;
  const mtf = "translate(" + f(shake) + " 0)";
  const home = [
    [106, 28],
    [82, 44],
    [130, 46],
    [100, 56],
    [76, 70],
    [136, 70],
    [106, 80],
  ];
  const inside = tiers
    .filter((x) => shown < x.amount)
    .map((x) => {
      const k = x.pct - 1,
        h = home[k],
        j = 1.2 + p * 2.2;
      return {
        tf: "translate(" + f(h[0] + Math.sin(t * 0.011 + k * 2) * j) + " " + f(h[1] + Math.cos(t * 0.013 + k) * j) + ") rotate(" + f(k * 47 + Math.sin(t * 0.004 + k) * 20) + ") scale(1.4)",
        col: K.heatColor(k / 6),
      };
    });
  const won: { tf: string; col: string; lid: string; star: string; rays: Ray[] }[] = [];
  tiers
    .filter((x) => shown >= x.amount)
    .forEach((x) => {
      const k = x.pct - 1,
        tx = sx(k),
        ty = 162;
      let px = tx,
        py = ty,
        rot = 0;
      if (bursting(x.pct) && age < 900) {
        const q = clamp(age / 900);
        if (q < 0.35) {
          const a = q / 0.35;
          px = 132;
          py = 122 + 30 * a * a;
        } else {
          const a = (q - 0.35) / 0.65,
            e = out3(a);
          px = 132 + (tx - 132) * e;
          py = 152 + (ty - 152) * e - Math.abs(Math.sin(a * Math.PI * 2)) * 14 * (1 - a);
          rot = (1 - e) * 360;
        }
      }
      const op: number = 0;
      const lid = "translate(" + f(10 * op) + " " + f(-14 * op) + ") rotate(" + f(40 * op) + ")";
      const sr = 7 * out3(op),
        sy = -4 - 6 * op;
      let star = "";
      if (op > 0) {
        const pts: string[] = [];
        for (let j = 0; j < 10; j++) {
          const a = -Math.PI / 2 + (j * Math.PI) / 5,
            r = j % 2 ? sr * 0.45 : sr;
          pts.push(f(Math.cos(a) * r) + " " + f(sy + Math.sin(a) * r));
        }
        star = "M" + pts.join(" L") + " Z";
      }
      won.push({
        tf: "translate(" + f(px) + " " + f(py) + ") rotate(" + f(rot) + ") scale(" + popOf(x.pct).toFixed(3) + ")",
        col: K.heatColor(k / 6),
        lid,
        star,
        rays: bursting(x.pct) && age > 850 ? sparks(x.pct, 0, 0, 9, 12, 22, ["#FFC93C", "#E8402E", "#3A1F2B"], 850) : [],
      });
    });
  const slots = tiers.map((x) => ({ x: sx(x.pct - 1), label: x.pct + "%", txt: lbl(x.pct, sx(x.pct - 1) - 15, 0, "display: none", "", "", "") }));
  slots.forEach((s, k) => {
    const i = k + 1;
    s.txt = lbl(i, sx(k) - 15, 140, "width: 30px; text-align: center; font-family: Rubik, system-ui, sans-serif; font-size: 10px; font-weight: 700; line-height: 12px", "color: #E8402E; font-size: 12px", "color: #3A1F2B", "color: #3A1F2B");
  });
  const mA = current === 7 ? (b && b.tier === 7 ? age - 900 : 1e9) : -1,
    mp = mA >= 0 ? back(clamp(mA / 600)) : 0;
  const spts: string[] = [];
  for (let j = 0; j < 10; j++) {
    const a = -Math.PI / 2 + (j * Math.PI) / 5,
      r = j % 2 ? 11 : 26;
    spts.push(f(Math.cos(a) * r) + " " + f(Math.sin(a) * r));
  }
  const prize = mA >= 0 ? "M" + spts.join(" L") + " Z" : "";
  const prizeTf = "translate(106 54) rotate(" + f(Math.sin(t * 0.002) * 8) + ") scale(" + Math.max(0, mp).toFixed(3) + ")";
  return {
    ...common,
    crank,
    prize,
    prizeTf,
    prizeHalo: f(32 + 3 * Math.sin(t * 0.005)),
    mtf,
    inside,
    won,
    slots,
    confetti: confettiAt(10, 224, 90, 60, ["#E8402E", "#FFC93C", "#4A8CFF", "#FFFFFF", "#F0508A"]),
  };
}

export default function Capsule(props: WidgetProps) {
  const K = useWidgetKit(props);
  const v = rv(K);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #FFE3D3; background-image: radial-gradient(rgba(214,60,60,0.12) 1.2px, transparent 1.6px); background-size: 12px 12px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 22, background: "#FFF8F1", boxShadow: "0 0 0 2px #3A1F2B, 0 6px 0 2px #3A1F2B, 0 22px 40px rgba(120,40,30,0.25)", color: "#3A1F2B" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Rubik', system-ui, sans-serif", fontSize: 32, lineHeight: 1, color: "#E8402E", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>One capsule per $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#3A1F2B" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 178 }}>
          <svg width="212" height="178" viewBox="0 0 212 178" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <g transform={v.mtf}>
              <rect x="100" y="0" width="12" height="8" rx="2" fill="#3A1F2B" />
              <circle cx="106" cy="52" r="46" fill="#E7F4FA" stroke="#3A1F2B" strokeWidth="2" />
              {v.inside.map((c, i) => (
                <g key={i} transform={c.tf}>
                  <path d="M-9 0 A9 9 0 0 1 9 0 Z" fill={c.col} />
                  <path d="M-9 0 A9 9 0 0 0 9 0 Z" fill="#FFFFFF" />
                  <circle cx="0" cy="0" r="9" fill="none" stroke="#3A1F2B" strokeWidth="1.4" />
                </g>
              ))}
              <g transform={v.prizeTf}>
                <circle cx="0" cy="0" r={v.prizeHalo} fill="#FFC93C" fillOpacity="0.25" />
                <path d={v.prize} fill="#FFC93C" stroke="#3A1F2B" strokeWidth="2" strokeLinejoin="round" />
              </g>
              <path d="M78 22 Q88 12 100 10" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" fill="none" strokeOpacity="0.9" />
              <path d="M64 94 L148 94 L156 138 L56 138 Z" fill="#E8402E" stroke="#3A1F2B" strokeWidth="2" strokeLinejoin="round" />
              <rect x="60" y="90" width="92" height="8" rx="3" fill="#C42F22" stroke="#3A1F2B" strokeWidth="2" />
              <rect x="120" y="112" width="24" height="20" rx="4" fill="#3A1F2B" />
              <circle cx="86" cy="116" r="13" fill="#FFF8F1" stroke="#3A1F2B" strokeWidth="2" />
              <g transform={v.crank}>
                <rect x="-3" y="-15" width="6" height="30" rx="3" fill="#3A1F2B" />
                <circle cx="0" cy="-15" r="4" fill="#FFC93C" stroke="#3A1F2B" strokeWidth="1.5" />
              </g>
              <circle cx="86" cy="116" r="3" fill="#FFC93C" stroke="#3A1F2B" strokeWidth="1.2" />
            </g>
            {v.slots.map((s, i) => (
              <circle key={i} cx={s.x} cy="162" r="10" fill="none" stroke="#3A1F2B" strokeOpacity="0.22" strokeWidth="1.4" strokeDasharray="2.5 2.5" />
            ))}
            {v.won.map((c, i) => (
              <g key={i} transform={c.tf}>
                {c.rays.map((r, j) => (
                  <path key={j} d={r.d} stroke={r.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={r.o} />
                ))}
                <g transform={c.lid}>
                  <path d="M-9 0 A9 9 0 0 1 9 0 Z" fill={c.col} stroke="#3A1F2B" strokeWidth="1.4" />
                </g>
                <path d="M-9 0 A9 9 0 0 0 9 0 Z" fill="#FFFFFF" stroke="#3A1F2B" strokeWidth="1.4" />
                <path d={c.star} fill="#FFC93C" stroke="#3A1F2B" strokeWidth="1.2" strokeLinejoin="round" />
              </g>
            ))}
          </svg>
          {v.slots.map((s, i) => (
            <span key={i} style={css(s.txt)}>{s.label}</span>
          ))}
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'Rubik', system-ui, sans-serif", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                turns the crank for <b style={{ color: "#E8402E" }}>{v.nextLabel}</b>
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'Rubik', system-ui, sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#E8402E" }}>Jackpot! Maxed out</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#3A1F2B" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-capsule" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-capsule" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
