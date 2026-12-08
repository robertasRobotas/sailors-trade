"use client";

import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type WidgetProps } from "./kit";
import "./Fireworks.css";

/** Fireworks unlock. Ported from design-source/Fireworks.dc.html. */

type Part = { d: string; c: string; o: string; w: number };

function rv(K: Kit) {
  const { f, t, shown, next, current, b, age, pa, clamp, out3, popOf, confettiAt, common, heatColor } = K;
  const r2 = (i: number, k: number) => {
    const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
    return v - Math.floor(v);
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
  const tx = (k: number) => 15 + k * 30;
  const parts: Part[] = [];
  let flash = 0,
    flashC = "#FFFFFF";
  const shell = (x0: number, cx: number, cy: number, R: number, a0: number, col: string, n: number, seed: number) => {
    if (a0 < 0) return;
    if (a0 < 480) {
      const q = out3(a0 / 480),
        y = 140 - (140 - cy) * q,
        x = x0 + (cx - x0) * q;
      parts.push({ d: "M" + f(x) + " " + f(y) + " L" + f(x - (cx - x0) * 0.06) + " " + f(y + 14), c: "#FFD36E", o: "0.9", w: 2 });
      parts.push({ d: "M" + f(x) + " " + f(y) + " L" + f(x) + " " + f(y + 0.1), c: "#FFFFFF", o: "1", w: 3 });
      return;
    }
    const e = a0 - 480;
    if (e > 1400) return;
    const q = clamp(e / 1400),
      ex = out3(clamp(e / 700));
    if (e < 160) {
      flash = Math.max(flash, 0.12 * (1 - e / 160));
      flashC = col;
    }
    for (let j = 0; j < n; j++) {
      const a = (j / n) * Math.PI * 2 + r2(j, seed) * 0.2,
        v = 0.75 + r2(j, seed + 1) * 0.3;
      const px = cx + Math.cos(a) * R * v * ex,
        py = cy + Math.sin(a) * R * v * ex + 22 * q * q;
      const lag = 170,
        ex2 = out3(clamp((e - lag) / 700)),
        qx = cx + Math.cos(a) * R * v * ex2,
        qy = cy + Math.sin(a) * R * v * ex2 + 22 * Math.pow(clamp((e - lag) / 1400), 2);
      const tw = q > 0.55 ? (Math.sin(e * 0.05 + j) > 0 ? 1 : 0.3) : 1;
      const dd = "M" + f(qx) + " " + f(qy) + " L" + f(px) + " " + f(py);
      parts.push({ d: dd, c: col, o: ((1 - q) * 0.3).toFixed(3), w: 5 });
      parts.push({ d: dd, c: j % 3 === 0 ? "#FFFFFF" : col, o: ((1 - q) * tw).toFixed(3), w: 1.8 });
    }
  };
  // Source also declares an unused `T` table ([[62, 1], [150, 2], ...]); it has no effect on output.
  if (b) {
    const k = b.tier - 1,
      xs = [60, 150, 96, 52, 162, 118, 106],
      ys = [52, 46, 60, 40, 58, 36, 48];
    shell(tx(k) + 6, xs[k], ys[k], b.tier === 7 ? 50 : 38 + b.tier * 1.5, age, heatColor(k / 6), 30, b.tier * 7);
    if (b.tier === 7) {
      const fin: [number, number, number, string][] = [
        [46, 44, 500, "#4A8CFF"],
        [168, 40, 760, "#FFC93C"],
        [80, 70, 1000, "#FF5D8F"],
        [140, 64, 1180, "#9B6BFF"],
        [104, 30, 1450, "#FFFFFF"],
      ];
      fin.forEach((F2, j) => shell(tx(6) + 6, F2[0], F2[1], 38, age - F2[2], F2[3], 18, 50 + j * 9));
    }
  }
  const seg = Math.min(7, shown / 1000),
    k0 = Math.floor(seg),
    p = seg - k0;
  const tubes = Array.from({ length: 7 }, (_, k) => {
    const i = k + 1,
      x = tx(k),
      isR = shown >= i * 1000,
      isN = !!(next && next.pct === i);
    const fz: [number, number][] = [
      [x + 6, 140],
      [x + 6, 135],
      [x + 9, 131],
      [x + 12, 129],
      [x + 12, 125],
    ];
    const fuse = "M" + fz.map((q) => f(q[0]) + " " + f(q[1])).join(" L");
    let sx = 0,
      sy = 0,
      sr = 0,
      sr2 = 0;
    const burnt = "";
    if (isN && p > 0.003) {
      const L = fz.length - 1,
        qq = (1 - p) * L,
        w = Math.floor(qq),
        fr2 = qq - w;
      const A = fz[Math.min(w, L)],
        B = fz[Math.min(w + 1, L)];
      sx = A[0] + (B[0] - A[0]) * fr2;
      sy = A[1] + (B[1] - A[1]) * fr2;
      const fl = 0.7 + 0.3 * Math.sin(t * 0.05 + r2(Math.floor(t / 60), 3));
      sr = 4.5 * fl;
      sr2 = 1.6;
      parts.push(
        ...Array.from({ length: 4 }, (_, j) => {
          const a = r2(Math.floor(t / 70) + j, 8) * Math.PI * 2,
            d = 2 + r2(Math.floor(t / 70) + j, 9) * 5;
          return { d: "M" + f(sx) + " " + f(sy) + " L" + f(sx + Math.cos(a) * d) + " " + f(sy + Math.sin(a) * d), c: "#FFD36E", o: "0.9", w: 1 };
        }),
      );
    }
    return {
      x,
      fill: isR ? "#2A2338" : isN ? "#C8344F" : "#7A2E45",
      cap: isR ? "#141020" : "#F3EEE4",
      fuse: isR ? "" : fuse,
      fuseO: isN ? 1 : 0.6,
      burnt,
      sx: f(sx),
      sy: f(sy),
      sr: f(sr),
      sr2: f(sr2),
      label: i + "%",
      txt: lbl(i, x - 9, 120, "width: 30px; text-align: center; font-family: Syne, system-ui, sans-serif; font-weight: 800; font-size: 10px; line-height: 12px; display: none", "", "", ""),
    };
  });
  tubes.forEach((u, k) => {
    u.txt = lbl(k + 1, u.x - 9, 163, "width: 30px; text-align: center; font-weight: 700; font-size: 10px; line-height: 12px", "color: #FF5D8F; font-size: 12px", "color: #F3EEE4", "color: #F3EEE4");
  });
  const stars = Array.from({ length: 16 }, (_, i) => ({
    x: f(r2(i, 1) * 212),
    y: f(r2(i, 2) * 100),
    r: f(0.4 + r2(i, 3) * 0.7),
    o: (0.15 + 0.4 * Math.abs(Math.sin(t * 0.0012 * (0.6 + r2(i, 4)) + i))).toFixed(2),
  }));
  return {
    ...common,
    parts,
    tubes,
    stars,
    flashC,
    flashO: flash.toFixed(3),
    confetti: confettiAt(10, 224, 80, 50, ["#FF5D8F", "#FFC93C", "#4A8CFF", "#9B6BFF", "#FFFFFF"]),
  };
}

export default function Fireworks(props: WidgetProps) {
  const K = useWidgetKit(props);
  const v = rv(K);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #0A0A14; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 18, background: "linear-gradient(180deg, #0D0C1F 0%, #1B1636 75%, #2A1D3E 100%)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.08), 0 20px 44px rgba(0,0,0,0.6)", color: "#F3EEE4", overflow: "visible" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Syne', system-ui, sans-serif", fontSize: 32, lineHeight: 1, color: "#F3EEE4", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>A rocket per $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#F3EEE4" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 178, borderRadius: 10, overflow: "hidden" }}>
          <svg width="212" height="178" viewBox="0 0 212 178" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0 }}>
            <rect x="0" y="0" width="212" height="178" fill={v.flashC} fillOpacity={v.flashO} />
            {v.stars.map((s, i) => (
              <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#FFFFFF" fillOpacity={s.o} />
            ))}
            <path d="M0 140 L14 140 L14 128 L24 128 L24 120 L30 120 L30 128 L44 128 L44 134 L58 134 L58 116 L64 110 L70 116 L70 134 L92 134 L92 124 L110 124 L110 136 L132 136 L132 118 L140 118 L140 108 L146 108 L146 118 L154 118 L154 130 L176 130 L176 122 L192 122 L192 138 L212 138 L212 178 L0 178 Z" fill="#090814" />
            {v.parts.map((p, i) => (
              <path key={i} d={p.d} stroke={p.c} strokeWidth={p.w} strokeLinecap="round" strokeOpacity={p.o} fill="none" />
            ))}
            {v.tubes.map((u, i) => (
              <g key={i}>
                <path d={u.fuse} stroke="#7A6A55" strokeWidth="1" fill="none" strokeOpacity={u.fuseO} />
                <path d={u.burnt} stroke="#3A3242" strokeWidth="1" fill="none" />
                <rect x={u.x} y="140" width="12" height="18" rx="2" fill={u.fill} stroke="#F3EEE4" strokeOpacity="0.25" strokeWidth="1" />
                <rect x={u.x} y="140" width="12" height="3" rx="1" fill={u.cap} />
                <circle cx={u.sx} cy={u.sy} r={u.sr} fill="#FFD36E" fillOpacity="0.35" />
                <circle cx={u.sx} cy={u.sy} r={u.sr2} fill="#FFFFFF" />
              </g>
            ))}
          </svg>
          {v.tubes.map((u, i) => (
            <span key={i} style={css(u.txt)}>{u.label}</span>
          ))}
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                lights the <b style={{ color: "#FF5D8F" }}>{v.nextLabel}</b> rocket
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#FF5D8F" }}>Grand finale! Maxed out</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#F3EEE4" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-fireworks" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-fireworks" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
