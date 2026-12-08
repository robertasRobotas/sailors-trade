"use client";

import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type Ray, type WidgetProps } from "./kit";
import "./Chest.css";

/** Treasure chest unlock. Ported from design-source/Chest.dc.html. */

function rv(K: Kit) {
  const { f, t, shown, max, tiers, next, current, b, age, pa, clamp, out3, back, bursting, popOf, confettiAt, common, heatColor } = K;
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
  const GX = (k: number) => 64 + k * 14;
  const mA = current === 7 ? (b && b.tier === 7 ? age : 1e9) : -1,
    open = mA >= 0 ? out3(clamp((mA - 350) / 500)) : 0;
  const p = next ? tierP(next) : 0;
  const rattle = next && p > 0.75 ? (Math.sin(t * 0.06) * 1.2 * (p - 0.75)) / 0.25 : 0;
  const jolt = b && age < 300 ? Math.sin(age * 0.08) * 2.5 * (1 - age / 300) : 0;
  const shake = "translate(" + f(rattle + jolt) + " 0)";
  const gems = tiers.map((x) => {
    const i = x.pct,
      k = i - 1,
      isR = shown >= x.amount,
      c = heatColor(k / 6);
    let s = 0;
    if (isR) s = bursting(i) ? back(clamp(age / 380)) : 1;
    return {
      x: f(GX(k)),
      tf: "translate(" + f(GX(k)) + " 68) scale(" + s.toFixed(3) + ")",
      c,
      halo: isR ? f(7 + Math.sin(t * 0.005 + k)) : 0,
      rays: sparks(i, GX(k), 68, 8, 7, 16, [c, "#FFE08A", "#FFFFFF"]),
      label: i + "%",
      txt: lbl(i, 106 + (GX(k) - 106) * 1.15 - 10, 156, "width: 20px; text-align: center; font-family: Cinzel Decorative, Georgia, serif; font-weight: 900; font-size: 9px; line-height: 12px", "color: #F2B53A; font-size: 11px", "color: #F4E6C8", "color: #6E6283"),
    };
  });
  const glowA = clamp(fr * 0.8 + (next ? p * 0.2 : 0.2));
  const key = mA >= 0 ? "#FFE08A" : "#140C06";
  let beams = "";
  if (open > 0)
    for (let j = 0; j < 7; j++) {
      const a = ((-150 + j * 20 + Math.sin(t * 0.002 + j) * 3) * Math.PI) / 180,
        L = 56 * open;
      beams += "M106 58 L" + f(106 + Math.cos(a - 0.06) * L) + " " + f(58 + Math.sin(a - 0.06) * L) + " L" + f(106 + Math.cos(a + 0.06) * L) + " " + f(58 + Math.sin(a + 0.06) * L) + " Z ";
    }
  const loot: { x: string; y: string; r: string; c: string }[] = [];
  if (mA >= 0)
    for (let j = 0; j < 12; j++) {
      const q = mA > 1e8 ? 1 : clamp((mA - 500 - j * 40) / 700);
      if (q <= 0) continue;
      const a = ((-160 + r2(j, 1) * 140) * Math.PI) / 180,
        d = 20 + r2(j, 2) * 26;
      loot.push({
        x: f(106 + Math.cos(a) * d * out3(q)),
        y: f(70 + Math.sin(a) * d * out3(q) + 30 * q * q * (mA > 1e8 ? 0 : 1)),
        r: f(2.5 + r2(j, 3) * 2),
        c: j % 3 === 0 ? heatColor(r2(j, 4)) : "#FFC93C",
      });
    }
  return {
    ...common,
    gems,
    shake,
    crack: "M50 52 h112",
    crackO: (glowA * (0.4 + 0.3 * Math.sin(t * 0.01))).toFixed(2),
    key,
    beams,
    beamO: (0.4 * open).toFixed(3),
    loot,
    lidO: (1 - open).toFixed(3),
    openO: open.toFixed(3),
    openTf: "translate(106 58) scale(1 " + open.toFixed(3) + ") translate(-106 -58)",
    confetti: confettiAt(10, 224, 60, 55, ["#F2B53A", "#FFE08A", "#E0457B", "#5CC8FF", "#7CFF6B"]),
  };
}

export default function Chest(props: WidgetProps) {
  const K = useWidgetKit(props);
  const v = rv(K);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #120E1C; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";

  return (
    <div style={css(rootStyle)}>
      <div style={{ position: "relative", boxSizing: "border-box", width: 240, padding: "12px 14px 12px", display: "flex", flexDirection: "column", gap: 4, borderRadius: 14, background: "radial-gradient(110% 80% at 50% 40%, #2C2140 0%, #15101F 100%)", boxShadow: "inset 0 0 0 1px rgba(242,181,58,0.25), 0 20px 44px rgba(0,0,0,0.6)", color: "#F4E6C8" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Cinzel Decorative', Georgia, serif", fontSize: 26, lineHeight: 1, color: "#F2B53A", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>A gem per $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#F4E6C8" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 172 }}>
          <svg width="212" height="172" viewBox="0 0 212 172" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <g transform="translate(106 150) scale(1.15) translate(-106 -150)">
              <path d={v.beams} fill="#FFE08A" fillOpacity={v.beamO} />
              <ellipse cx="106" cy="152" rx="70" ry="6" fill="#000000" fillOpacity="0.35" />
              <g transform={v.shake}>
                <path d="M54 58 L158 58 L152 26 L60 26 Z" fill="#6B4320" stroke="#140C06" strokeWidth="1.6" opacity={v.openO} transform={v.openTf} />
                <rect x="50" y="56" width="112" height="8" fill="#FFD36E" opacity={v.openO} />
                {v.loot.map((q, i) => (
                  <circle key={i} cx={q.x} cy={q.y} r={q.r} fill={q.c} stroke="#7A4A0E" strokeWidth="0.8" />
                ))}
                <rect x="46" y="88" width="120" height="62" rx="4" fill="#8A5A2B" stroke="#140C06" strokeWidth="1.6" />
                <path d="M46 104 h120 M46 122 h120" stroke="#6B4320" strokeWidth="1.2" />
                <rect x="58" y="88" width="10" height="62" fill="#5C5F6B" stroke="#140C06" strokeWidth="1.2" />
                <rect x="144" y="88" width="10" height="62" fill="#5C5F6B" stroke="#140C06" strokeWidth="1.2" />
                <g opacity={v.lidO}>
                  <path d="M46 90 L46 70 Q46 52 66 52 L146 52 Q166 52 166 70 L166 90 Z" fill="#9C6A35" stroke="#140C06" strokeWidth="1.6" />
                  <path d="M58 52 v38 M144 52 v38" stroke="#5C5F6B" strokeWidth="10" />
                  <path d="M46 84 h120" stroke="#5C5F6B" strokeWidth="6" />
                  <path d={v.crack} stroke="#FFD36E" strokeWidth="2" strokeOpacity={v.crackO} />
                  {v.gems.map((g, i) => (
                    <g key={i}>
                      <circle cx={g.x} cy="68" r="5.5" fill="#2A1C10" stroke="#C9A24A" strokeWidth="1.4" />
                      <g transform={g.tf}>
                        <circle cx="0" cy="0" r={g.halo} fill={g.c} fillOpacity="0.35" />
                        <path d="M0 -5 L4.5 -1 L2.8 4.5 L-2.8 4.5 L-4.5 -1 Z" fill={g.c} stroke="#140C06" strokeWidth="0.8" />
                        <path d="M-1.5 -2.5 L0.8 -2.5" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.8" />
                      </g>
                      {g.rays.map((r, j) => (
                        <path key={j} d={r.d} stroke={r.c} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity={r.o} />
                      ))}
                    </g>
                  ))}
                </g>
                <rect x="96" y="88" width="20" height="24" rx="3" fill="#C9A24A" stroke="#140C06" strokeWidth="1.4" />
                <circle cx="106" cy="97" r="3.2" fill={v.key} />
                <path d="M104.5 99 L103.5 106 L108.5 106 L107.5 99 Z" fill={v.key} />
              </g>
            </g>
          </svg>
          {v.gems.map((g, i) => (
            <span key={i} style={css(g.txt)}>{g.label}</span>
          ))}
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                sets the <b style={{ color: "#F2B53A" }}>{v.nextLabel}</b> gem
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#F2B53A" }}>Loot unlocked! 7% off</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#F4E6C8" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-chest" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-chest" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
