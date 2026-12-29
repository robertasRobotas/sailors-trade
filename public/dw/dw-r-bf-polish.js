/*
  Renderer: bf-polish ("Paint the nail" theme of the Beauty widget).
  One fingertip on a pink card. Red polish goes on in short hand-painted
  strokes from the cuticle to the tip as the cart grows; the brush rides the
  wet edge and leaves once the top tier is in. Tiers are ticks beside the
  nail. The closed badge is the same finger in small.
  The background is painted to the card's edges, with the texts on top of it.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#1F2A18";
  const BG = "#FBF5E6";
  const RED = "#C92C27";
  const DARK = "#1F1A1C";
  const SERIF = "'Fraunces',Georgia,serif";

  const CSS = `
.dwa-bf-polish .dwa-card{position:relative;box-sizing:border-box;width:236px;padding:14px 16px 12px;border-radius:24px;box-shadow:0 18px 40px rgba(60,45,15,.28);color:${INK};display:flex;flex-direction:column;gap:6px;overflow:visible;font-family:'Work Sans',system-ui,sans-serif}
.dwa-bf-polish .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-bf-polish .dwa-confetti span{position:absolute}
.dwa-bf-polish .dwa-head{display:flex;align-items:flex-start;justify-content:space-between;position:relative;z-index:2}
.dwa-bf-polish .dwa-now{font-family:${SERIF};font-style:italic;font-weight:700;font-size:26px;line-height:.95;transform-origin:left center;white-space:nowrap}
.dwa-bf-polish .dwa-x{width:28px;height:28px;margin:-4px -6px 0 0;display:flex;align-items:center;justify-content:center}
.dwa-bf-polish .dwa-x:hover{opacity:.7}
.dwa-bf-polish .dwa-stage{position:relative;width:208px;height:208px;margin:0 -2px}
.dwa-bf-polish .dwa-stage>svg{position:absolute;left:0;top:0}
.dwa-bf-polish .dwa-next{position:absolute;left:156px;min-width:30px;height:16px;padding:0 5px;box-sizing:border-box;border-radius:8px;text-align:center;font-size:10.5px;line-height:16px;font-weight:700;color:#FFFFFF;background:${DARK};white-space:nowrap}
.dwa-bf-polish .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center}
.dwa-bf-polish .dwa-big{font-family:${SERIF};font-style:italic;font-weight:700;font-size:20px;line-height:1;white-space:nowrap}
.dwa-bf-polish .dwa-small{font-size:12px;line-height:1.4}
.dwa-bf-polish .dwa-mbadge{position:relative;width:84px;height:84px;flex:none;display:block;color:${INK}}
.dwa-bf-polish .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-bf-polish .dwa-mlbl{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:${RED};color:#FFFFFF;text-align:center;font-family:${SERIF};font-style:italic;font-weight:700;font-size:13px;line-height:15px;transform:translateX(-50%);box-shadow:0 0 0 2px ${BG};white-space:nowrap}
`;

  const r2 = (i, j) => {
    const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
    return v - Math.floor(v);
  };
  const f = (v) => v.toFixed(1);
  const ez = (c) => c * c * (3 - 2 * c);
  // Soft blobs behind the hand (fixed shapes).
  const blob = (cx, cy, rx, ry, seed) => {
    const n = 12, pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, w = 1 + (r2(i, seed) - 0.5) * 0.22;
      pts.push([cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w]);
    }
    const m = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    const s0 = m(pts[n - 1], pts[0]);
    let d = "M" + f(s0[0]) + " " + f(s0[1]);
    pts.forEach((p, i) => {
      const q = m(p, pts[(i + 1) % n]);
      d += " Q" + f(p[0]) + " " + f(p[1]) + " " + f(q[0]) + " " + f(q[1]);
    });
    return d + " Z";
  };
  // Painted past the 236 x 314 card, 22 on every side; it hangs from the bottom edge.
  const layer = (art) => `<svg class="dwa-fill dwa-bg" viewBox="-22 -22 280 358" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${art}</svg>`;
  const SCENE = layer(`<rect x="-24" y="-60" width="284" height="400" fill="#F7A8C4"/><path d="${blob(214, 30, 74, 60, 63)}" fill="#F291B4" fill-opacity="0.45"/><path d="${blob(108, 138, 96, 84, 61)}" fill="#F9BBD1" fill-opacity="0.9"/><path d="${blob(212, 224, 66, 50, 62)}" fill="#F291B4" fill-opacity="0.55"/><path d="${blob(6, 214, 44, 40, 64)}" fill="#F291B4" fill-opacity="0.4"/><path d="M-24 244 C36 232 84 258 128 251 C172 244 204 236 260 252 V338 H-24 Z" fill="#FFE9F0"/>`);
  // The cushion the finger rests on; the texts at the bottom are on it.
  const FRONT = layer(`<path d="M-24 236 C36 224 84 250 128 243 C172 236 204 228 260 244 V338 H-24 Z" fill="#F07FA8"/><path d="M-24 244 C36 232 84 258 128 251 C172 244 204 236 260 252 V338 H-24 Z" fill="#FFE9F0"/>`);
  const STAR = "M0 -7 Q1 -1 7 0 Q1 1 0 7 Q-1 1 -7 0 Q-1 -1 0 -7 Z";
  const SP = [[30, 34, 1.3], [166, 26, 0.9], [182, 64, 0.6], [22, 96, 0.7], [40, 150, 0.5], [172, 168, 0.8], [154, 110, 0.45]];
  const NAIL = "M66 136 Q66 151 94 151 Q122 151 122 136 L122 86 Q122 52 94 45 Q66 52 66 86 Z";

  // Paint line: y 152 at the cuticle ($0) up to y 43 at the tip (top tier).
  const Y0 = 152, Y1 = 43, SPAN = Y0 - Y1;
  const NS = 18, LX = [94, 74, 114];
  const hash = (n) => {
    const v = Math.sin(n * 127.1 + 3.7) * 43758.5453;
    return v - Math.floor(v);
  };

  const finalOf = (s, k) => {
    const age = s.burst ? s.burst.age : 1e9;
    const isFinal = !!(s.burst && s.top && age < 1400);
    return { age, isFinal, pop: isFinal ? 1 + 0.1 * Math.sin(Math.PI * k.clamp(age / 560)) : 1 };
  };

  // The hand group's inner markup (card and badge share it).
  function hand(s, k, age, isMini) {
    const { clamp } = k;
    // The paint line follows the tier scale, so it meets each tick as its tier unlocks.
    const fr = clamp(s.y(s.shown) / SPAN), sh = s.progress * 7000;
    // 18 short strokes over three lanes (centre, left, right): never level until the end.
    const sK = Math.min(NS, fr * NS), kk = Math.min(NS - 1, Math.floor(sK)), ph = sK - kk;
    const laneH = (j, upto, part) => {
      let n = 0;
      for (let q = 0; q < upto; q++) if (q % 3 === j) n++;
      return (n + part) / (NS / 3);
    };
    const hNow = [0, 1, 2].map((j) => laneH(j, kk, kk % 3 === j ? ez(clamp((ph - 0.2) / 0.8)) : 0));
    // Without the brush (paint coming off) the lanes level out into one line.
    const yL = hNow.map((h) => (h <= 0 ? 162 : Y0 - SPAN * h) * s.brush + (fr <= 0 ? 162 : Y0 - SPAN * fr) * (1 - s.brush));
    const topAt = (x) => {
      let wS = 0, yS = 0;
      for (let j = 0; j < 3; j++) {
        const d = (x - LX[j]) / 11.5, w = Math.exp(-d * d * d * d);
        wS += w;
        yS += w * (yL[j] - 4.5 * Math.cos((clamp(Math.abs(d)) * Math.PI) / 2));
      }
      return yS / wS + (hash(Math.round(x / 4)) - 0.5) * 4 + Math.sin(x * 0.9) * 1.1;
    };
    let top = "";
    for (let x = 60; x <= 128; x += 2) top += (x === 60 ? "M" : " L") + x + " " + f(fr >= 0.999 ? 30 : topAt(x));
    const edge = fr > 0.01 && fr < 0.995 ? `<path d="${top}" fill="none" stroke="#B82A26" stroke-width="1.6" stroke-linecap="round"/>` : "";
    const away = s.next ? 0 : ez(clamp(age / 700));
    const jn = kk % 3, jp = kk > 0 ? (kk - 1) % 3 : jn, mv = ez(clamp(ph / 0.2));
    const bx = LX[jp] + (LX[jn] - LX[jp]) * mv + Math.sin(sh * 0.021) * 1.6;
    const by = yL[jp] + (yL[jn] - yL[jp]) * mv - Math.sin(mv * Math.PI) * 9 + 1 - 60 * away - 22 * (1 - s.brush);
    const tilt = (bx - 94) * 0.12 + Math.sin(sh * 0.017) * 2.5;
    const cid = "dwa-bf-polish-nail" + (isMini ? "-m" : "");
    // On the badge the white brush handle gets a thin edge, so it shows on light pages.
    const capEdge = isMini ? ` stroke="${DARK}" stroke-opacity="0.45" stroke-width="1.4"` : "";
    return `<defs><clipPath id="${cid}"><path d="${NAIL}"/></clipPath></defs><path d="M52 208 L52 106 Q52 64 94 64 Q136 64 136 106 L136 208 Z" fill="#FBD9B8"/><path d="M124 208 L124 110 Q124 76 104 66 Q136 68 136 106 L136 208 Z" fill="#F2C39C"/><path d="M70 184 Q94 178 118 184 M76 192 Q94 188 112 192" fill="none" stroke="#E0A67C" stroke-width="1.6" stroke-linecap="round"/><path d="${NAIL}" fill="#FFF3EA"/><path d="M70 136 Q70 147 94 147 Q118 147 118 136" fill="none" stroke="#F3D3C2" stroke-width="2" stroke-linecap="round"/><g clip-path="url(#${cid})"><path d="${top} L128 160 L60 160 Z" fill="#D93A32"/>${edge}<path d="M112 30 L112 170 L124 170 L124 30 Z" fill="#000000" fill-opacity="0.07"/></g><path d="M76 128 Q74 100 79 76" fill="none" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="3.4" stroke-linecap="round"/><path d="M81 67 Q82 64 84 61" fill="none" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="3" stroke-linecap="round"/><g transform="translate(${f(bx)} ${f(by)}) rotate(${f(tilt)})" opacity="${((1 - away) * s.brush).toFixed(2)}"><path d="M-12 -2 Q-6 3 0 1 Q7 4 12 -2 L6.5 -23 L-6.5 -23 Z" fill="${DARK}"/><path d="M-12 -2 Q-6 3 0 1 Q7 4 12 -2 L10.4 -8 Q0 -3 -10.4 -8 Z" fill="#D93A32"/><path d="M-4 -10 L-3 -21 M3 -9 L2.4 -21" fill="none" stroke="#4A4246" stroke-width="0.9" stroke-linecap="round"/><rect x="-7" y="-31" width="14" height="8" fill="#C9C4C6"/><rect x="-2.3" y="-58" width="4.6" height="27" fill="${DARK}"/><path d="M-10 -58 L10 -58 L10 -96 Q10 -104 0 -104 Q-10 -104 -10 -96 Z" fill="#FFFFFF"${capEdge}/><path d="M5 -61 L5 -98" fill="none" stroke="#F3D3DE" stroke-width="2.8" stroke-linecap="round"/></g>`;
  }

  function confettiAt(s, k, x0a, x0w, y0, n, cols) {
    const b = s.burst, age = b ? b.age : 1e9;
    if (!(b && s.top && age < 2600)) return "";
    let o = "";
    for (let i = 0; i < n; i++) {
      const tt = Math.max(0, age - r2(i, 9) * 90);
      const x0 = x0a + r2(i, 1) * x0w;
      const vx = (r2(i, 2) - 0.5) * 0.34, vy = -0.22 - r2(i, 3) * 0.3, g = 0.00055;
      const drag = 1 - Math.min(0.55, tt / 3000);
      const xx = x0 + vx * tt * drag + Math.sin(tt * 0.006 + i) * 6 * Math.min(1, tt / 400);
      const yy = y0 + vy * tt + 0.5 * g * tt * tt;
      const rot = r2(i, 4) * 360 + tt * (0.25 + r2(i, 5) * 0.4) * (i % 2 ? 1 : -1);
      const flip = Math.cos(tt * (0.008 + r2(i, 6) * 0.01) + i).toFixed(3);
      const op = tt < 1700 ? 1 : Math.max(0, 1 - (tt - 1700) / 700);
      const w = 5 + Math.round(r2(i, 7) * 4), h = i % 3 === 0 ? w : w + 3;
      const rad = [8, 10, 11, 12].map((j) => Math.round(1 + r2(i, j) * 4) + "px").join(" ");
      o += `<span style="left:${xx.toFixed(1)}px;top:${yy.toFixed(1)}px;width:${w}px;height:${h}px;border-radius:${rad};background:${cols[i % cols.length]};box-shadow:inset 0 0 0 1px rgba(27,27,58,.35);opacity:${op.toFixed(3)};transform:rotate(${rot.toFixed(0)}deg) scaleX(${flip})"></span>`;
    }
    return o;
  }

  function render(s, k) {
    const { clamp, out3, esc } = k;
    const b = s.burst, t = s.t, fr = s.progress;
    const { age, isFinal, pop } = finalOf(s, k);
    const footA = b ? clamp((age - 120) / 480) : 1;
    const head = isFinal ? 1 + 0.15 * Math.sin(Math.PI * clamp(age / 560)) : 1;
    const lvl = (y) => Y0 - y;
    let stars = "";
    SP.forEach((q, i) => {
      const tw = 0.7 + 0.3 * Math.sin(t * 0.003 + i * 1.9), on = i < 3 ? 1 : clamp(fr * 6 - (i - 3)), big = !s.next ? 1.5 : 1;
      stars += `<path d="${STAR}" fill="${i % 3 === 1 ? "#FFFFFF" : DARK}" transform="translate(${q[0]} ${q[1]}) rotate(${f(Math.sin(t * 0.001 + i) * 12)}) scale(${(q[2] * tw * big).toFixed(3)})" opacity="${(on * 0.9).toFixed(2)}"/>`;
    });
    let ticks = "";
    s.tiers.forEach((x) => {
      const ty = lvl(x.y);
      ticks += `<path ${x.reached || x.next ? "" : 'class="dwa-pale" '}d="M${x.next ? 142 : 145} ${f(ty)} L152 ${f(ty)}" fill="none" stroke="${x.reached ? RED : x.next ? DARK : "#FFFFFF"}" stroke-width="${x.reached ? 2.4 : x.next ? 2 : 1.5}" stroke-linecap="round"/>`;
    });
    const nextTxt = s.next
      ? `<span class="dwa-next" style="top:${f(lvl(s.tiers[s.index + 1].y) - 8)}px">${esc(s.next.label)}</span>`
      : "";
    const confetti = confettiAt(s, k, 10, 216, 90, 60, ["#D93A32", "#F7A8C4", "#FFFFFF", DARK, "#FBD9B8", BG]);
    const foot = s.next
      ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span class="dwa-small">to reach <b style="color:${RED}">${esc(s.next.label)} off</b></span>`
      : `<span class="dwa-big" style="font-size:17px;line-height:1.05;color:${RED}">Fully painted. Maxed out</span><span class="dwa-small" style="font-size:11px;line-height:1.5">best price unlocked</span>`;

    return `<div class="dwa-card dwa-clear">${SCENE}
<div class="dwa-confetti">${confetti}</div>
<div class="dwa-head">
  <div style="display:flex;flex-direction:column;gap:2px"><span class="dwa-now" style="transform:scale(${head.toFixed(3)})">${esc(s.current ? s.current.label : "0%")} off</span></div>
  <span class="dwa-x" data-dwa-close><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5"/></svg></span>
</div>
<div class="dwa-stage">
  <svg width="208" height="208" viewBox="0 0 208 208" aria-hidden="true" style="overflow:visible">${stars}${ticks}<g transform="translate(94 208) scale(${pop.toFixed(4)}) translate(-94 -208)">${hand(s, k, age, false)}</g></svg>
  ${nextTxt}
</div>
${FRONT}<div class="dwa-foot" style="opacity:${footA.toFixed(3)};transform:translateY(${(6 * (1 - out3(footA))).toFixed(1)}px)">${foot}</div>
</div>`;
  }

  // Closed badge (no chip, no backdrop): the same finger in small, with the
  // current label on a red pill and three stars once maxed. The host wraps it
  // in the dwa-mini button.
  function mini(s, k) {
    const { clamp, out3, esc } = k;
    const { age, isFinal, pop } = finalOf(s, k);
    let rays = "";
    if (isFinal) {
      const cols = ["#D93A32", DARK, "#F7A8C4"];
      for (let j = 0; j < 10; j++) {
        const pr = clamp((age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    let stars = "";
    if (!s.next) {
      [[14, 14, 0.8], [72, 22, 0.55], [70, 52, 0.4]].forEach((q, i) => {
        stars += `<path d="${STAR}" fill="${DARK}" transform="translate(${q[0]} ${q[1]}) scale(${(q[2] * (0.7 + 0.3 * Math.sin(s.t * 0.004 + i * 2))).toFixed(3)})" opacity="0.9"/>`;
      });
    }
    return `<span class="dwa-mbadge">
<svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true"><g transform="translate(42 82) scale(${(0.46 * pop).toFixed(4)}) translate(-94 -208)">${hand(s, k, age, true)}</g>${stars}</svg>
<svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true" style="pointer-events:none">${rays}</svg>
<span class="dwa-mlbl">${esc(s.current ? s.current.label : "0%")} off</span>
</span>`;
  }

  // The brush only paints. While the cart shrinks it fades away and the paint
  // draws back by itself; `brush` goes from 1 to 0, and back once that is done.
  function brushTracker() {
    let last = null, at = 0, brush = 1, goal = 1;
    return {
      settled: () => brush === goal,
      add(s) {
        const dt = Math.max(0, Math.min(200, s.t - at));
        const full = !s.next && (!s.burst || s.burst.age > 700);
        goal = last !== null && s.shown < last ? 0 : 1;
        if (full) brush = goal = 0; // it has already flown off
        else if (last === null || s.reduceMotion) brush = goal = 1;
        else brush = goal ? Math.min(1, brush + dt / 450) : Math.max(0, brush - dt / 250);
        last = s.shown;
        at = s.t;
        return Object.assign(s, { brush: ez(brush) });
      },
    };
  }

  function mount(root, ctx) {
    const tracker = brushTracker();
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "bf-polish",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&family=Work+Sans:wght@400;600&display=swap",
      // s.y runs 0..109: the paint line from the cuticle to the nail tip.
      base: 0,
      span: SPAN,
      minGap: 15,
      // The stars twinkle all the time.
      get idleMs() { return tracker.settled() ? 120 : 16; },
      render: (s, k) => render(tracker.add(s), k),
      mini: (s, k) => mini(tracker.add(s), k),
      pill: () => ({ fill: "#D93A32", text: INK }),
    });
  }

  window.DiscountWidgets.register("bf-polish", { mount });
})();
