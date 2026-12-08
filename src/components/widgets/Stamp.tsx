"use client";

import { Fragment } from "react";
import { css } from "@/lib/css";
import { useWidgetKit, type Kit, type WidgetProps } from "./kit";
import "./Stamp.css";

/** Stamp-card unlock. Ported from design-source/Stamp.dc.html. */

function rv(K: Kit) {
  const { f, shown, tiers, next, current, b, age, pa, clamp, out3, bursting, confettiAt, common } = K;
  const r2 = (i: number, k: number) => {
    const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
    return v - Math.floor(v);
  };
  const tierP = (x: { amount: number }) => clamp((shown - (x.amount - 1000)) / 1000);
  const X = (k: number) => 15 + k * 30.3,
    cy = 30;
  const ink = (k: number) => ["#2F5DA8", "#4B55B0", "#6E48A8", "#9A3E92", "#B8366E", "#C8372D", "#B5121B"][k];
  let shake = "none";
  if (b && age < 260) shake = "translate(" + f(Math.sin(age * 0.15) * 2 * (1 - age / 260)) + "px, " + f(Math.abs(Math.sin(age * 0.2)) * 1.5 * (1 - age / 260)) + "px)";
  const slots = tiers.map((x) => {
    const i = x.pct,
      k = i - 1,
      isR = shown >= x.amount,
      isN = !!(next && next.pct === i),
      bu = bursting(i);
    const rot = (r2(k, 7) - 0.5) * 36,
      q = bu ? clamp(age / 200) : 1;
    const sc = isR ? 1 + 1.3 * (1 - out3(q)) : 1,
      op = isR ? (bu ? clamp(age / 120) : 1) * 0.92 : 0;
    const p = isN ? tierP(x) : 0;
    const box =
      "position: absolute; left: " + f(X(k) - 13) + "px; top: " + (cy - 13) + "px; width: 26px; height: 26px; box-sizing: border-box; border-radius: 50%; border: 1.5px dashed rgba(46,42,36," +
      (isN ? (0.45 + 0.4 * pa).toFixed(2) : 0.3) + "); background: conic-gradient(rgba(46,42,36,0.13) " + f(p * 360) + "deg, transparent 0deg)";
    const num =
      "position: absolute; left: " + f(X(k) - 13) + "px; top: " + (cy - 6) + "px; width: 26px; text-align: center; font-family: Special Elite, monospace; font-size: 10px; line-height: 12px; color: rgba(46,42,36," +
      (isR ? 0 : isN ? 0.85 : 0.4) + ")";
    const stamp =
      "position: absolute; left: " + f(X(k) - 14.5) + "px; top: " + (cy - 14.5) + "px; width: 29px; height: 29px; box-sizing: border-box; border-radius: 50%; border: 2px solid " + ink(k) +
      "; box-shadow: inset 0 0 0 1.5px #FBF4E4, inset 0 0 0 3px " + ink(k) +
      "; display: flex; align-items: center; justify-content: center; font-family: Archivo Black, sans-serif; font-size: 9px; letter-spacing: -0.3px; color: " + ink(k) +
      "; opacity: " + op.toFixed(3) + "; transform: rotate(" + f(rot) + "deg) scale(" + sc.toFixed(3) + "); mix-blend-mode: multiply; filter: blur(" + (bu && age < 160 ? 0.6 : 0.15) + "px)";
    const dots: { x: string; y: string; r: string; c: string; o: string }[] = [];
    if (bu && age > 150) {
      for (let j = 0; j < 7; j++) {
        const a = r2(j, k * 3 + 1) * Math.PI * 2,
          d = 15 + r2(j, k + 5) * 8;
        dots.push({ x: f(X(k) + Math.cos(a) * d), y: f(cy + Math.sin(a) * d), r: f(0.6 + r2(j, k + 8) * 1.4), c: ink(k), o: (0.8 * (1 - clamp((age - 900) / 400))).toFixed(2) });
      }
    }
    return { box, num, stamp, label: i + "%", ink: dots };
  });
  const mA = current === 7 ? (b && b.tier === 7 ? age - 450 : 1e9) : -1,
    mq = mA >= 0 ? clamp(mA / 220) : 0;
  const maxStamp =
    "position: absolute; left: 30px; top: 15px; white-space: nowrap; padding: 2px 10px; border: 2.5px solid #B5121B; border-radius: 4px; box-shadow: inset 0 0 0 1.5px #FBF4E4, inset 0 0 0 3px #B5121B; font-family: Archivo Black, sans-serif; font-size: 16px; line-height: 22px; letter-spacing: 1px; text-transform: uppercase; color: #B5121B; background: rgba(251,244,228,0.94); opacity: " +
    (mA >= 0 ? clamp(mA / 100) * 0.9 : 0).toFixed(3) + "; transform: rotate(-7deg) scale(" + (1 + 1.2 * (1 - out3(mq))).toFixed(3) + ")";
  return {
    ...common,
    slots,
    shake,
    maxStamp,
    confetti: confettiAt(10, 224, 60, 55, ["#C8372D", "#2F5DA8", "#9A3E92", "#EADFC6", "#2E2A24"]),
  };
}

export default function Stamp(props: WidgetProps) {
  const K = useWidgetKit(props);
  const v = rv(K);
  const E = !!props.embed;
  const rootStyle = E
    ? "width: 240px; font-family: 'DM Sans',system-ui,sans-serif"
    : "width: 480px; height: 700px; box-sizing: border-box; background-color: #E9E1D0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; padding: 40px; font-family: 'DM Sans',system-ui,sans-serif";

  return (
    <div style={css(rootStyle)}>
      <div
        style={{
          position: "relative",
          boxSizing: "border-box",
          width: 240,
          padding: "12px 14px 12px",
          display: "flex",
          flexDirection: "column",
          gap: 4,
          borderRadius: 10,
          background: "#FBF4E4",
          backgroundImage: "repeating-linear-gradient(0deg, rgba(46,42,36,0.035) 0 1px, transparent 1px 22px)",
          boxShadow: "0 14px 30px rgba(60,45,20,0.18), inset 0 0 0 1px rgba(46,42,36,0.1)",
          color: "#2E2A24",
        }}
      >
        <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, pointerEvents: "none", zIndex: 30 }}>
          {v.confetti.map((c, i) => (
            <span key={i} style={css(c.style)} />
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "2px 2px 0" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "'Special Elite', 'Courier New', monospace", fontSize: 30, lineHeight: 1, color: "#2E2A24", transform: v.headScale, transformOrigin: "left center" }}>{v.currentLabel} off</span>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", opacity: 0.7 }}>A stamp per $1,000</span>
          </div>
          <button className="dw-x" aria-label="Close discount widget" style={{ width: 26, height: 26, margin: "-2px -2px 0 0", border: 0, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#2E2A24" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5" />
            </svg>
          </button>
        </div>

        <div style={{ position: "relative", width: 212, height: 62, transform: v.shake }}>
          {v.slots.map((s, i) => (
            <Fragment key={i}>
              <span style={css(s.box)} />
              <span style={css(s.num)}>{s.label}</span>
              <span style={css(s.stamp)}>{s.label}</span>
            </Fragment>
          ))}
          <svg width="212" height="62" viewBox="0 0 212 62" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
            {v.slots.map((s, i) => (
              <g key={i}>
                {s.ink.map((k, j) => (
                  <circle key={j} cx={k.x} cy={k.y} r={k.r} fill={k.c} fillOpacity={k.o} />
                ))}
              </g>
            ))}
          </svg>
          <span style={css(v.maxStamp)}>7% unlocked</span>
        </div>
        <div style={{ height: 40, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 2px", opacity: Number(v.footOp), transform: v.footTf }}>
          {v.hasNext && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 19, fontWeight: 700, lineHeight: 1.05 }}>{v.leftFmt} more</span>
              <span style={{ fontSize: 11, lineHeight: 1.4 }}>
                for your <b style={{ color: "#C8372D" }}>{v.nextLabel}</b> stamp
              </span>
            </>
          )}
          {v.isMax && (
            <>
              <span style={{ fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 16, fontWeight: 700, lineHeight: 1.1, color: "#C8372D" }}>Card full! 7% off</span>
              <span style={{ fontSize: 10, lineHeight: 1.5 }}>best price unlocked</span>
            </>
          )}
        </div>
      </div>

      {!E && (
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 10, color: "#2E2A24" }}>
          <label htmlFor="dw-c" style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
            <span>Preview cart</span>
            <span>{v.cartFmt}</span>
          </label>
          <input id="dw-c" className="dw-range-stamp" type="range" min="0" max="7500" step="10" value={v.cartVal} onChange={v.onCart} />
          <button className="dw-play-stamp" onClick={v.togglePlay}>{v.playLabel}</button>
        </div>
      )}
    </div>
  );
}
