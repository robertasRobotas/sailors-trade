/*
  Renderer: bf-lashes ("Lash lift" theme of the Beauty widget).
  One closed eye on a pink card. As the cart grows the lashes lift, lengthen
  and curl one after another from the inner corner out, the eyeshadow
  deepens, and a mascara wand follows the lash being lifted. Tiers are ticks
  along the lash line. The closed badge is the same eye in small.
  The background is painted to the card's edges, with the texts on top of it.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#1F2A18";
  const BG = "#FBF5E6";
  const RED = "#C7386A";
  const DARK = "#1F1A1C";
  const SERIF = "'Fraunces',Georgia,serif";

  const CSS = `
.dwa-bf-lashes .dwa-card{position:relative;box-sizing:border-box;width:236px;padding:14px 16px 12px;border-radius:24px;box-shadow:0 18px 40px rgba(60,45,15,.28);color:${INK};display:flex;flex-direction:column;gap:6px;overflow:visible;font-family:'Work Sans',system-ui,sans-serif}
.dwa-bf-lashes .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-bf-lashes .dwa-confetti span{position:absolute}
.dwa-bf-lashes .dwa-scene{position:absolute;left:0;top:0;width:100%;height:100%;border-radius:24px;overflow:hidden}
.dwa-bf-lashes .dwa-head{display:flex;align-items:flex-start;justify-content:space-between;position:relative;z-index:2}
.dwa-bf-lashes .dwa-now{font-family:${SERIF};font-style:italic;font-weight:700;font-size:26px;line-height:.95;transform-origin:left center;white-space:nowrap}
.dwa-bf-lashes .dwa-x{width:28px;height:28px;margin:-4px -6px 0 0;display:flex;align-items:center;justify-content:center}
.dwa-bf-lashes .dwa-x:hover{opacity:.7}
.dwa-bf-lashes .dwa-stage{position:relative;width:208px;height:208px;margin:0 -2px}
.dwa-bf-lashes .dwa-stage>svg{position:absolute;left:0;top:0}
.dwa-bf-lashes .dwa-next{position:absolute;left:156px;min-width:30px;height:16px;padding:0 5px;box-sizing:border-box;border-radius:8px;text-align:center;font-size:10.5px;line-height:16px;font-weight:700;color:#FFFFFF;background:${DARK};white-space:nowrap}
.dwa-bf-lashes .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center}
.dwa-bf-lashes .dwa-big{font-family:${SERIF};font-style:italic;font-weight:700;font-size:20px;line-height:1;white-space:nowrap}
.dwa-bf-lashes .dwa-small{font-size:12px;line-height:1.4}
/* The eye is wide, so the badge is drawn at 84px and shown 20% smaller. */
.dwa-bf-lashes .dwa-mbadge{zoom:.8;position:relative;width:84px;height:84px;flex:none;display:block;color:${INK}}
.dwa-bf-lashes .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-bf-lashes .dwa-mlbl{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:${INK};color:#FFFFFF;text-align:center;font-family:${SERIF};font-size:13px;line-height:15px;transform:translateX(-50%);box-shadow:0 0 0 2px ${BG};white-space:nowrap}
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
  // Painted to the card's edges, 236 x 314; it hangs from the bottom edge.
  const layer = (art) => `<svg class="dwa-scene dwa-bg" viewBox="0 0 236 314" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${art}</svg>`;
  const SCENE = layer(`<rect y="-60" width="236" height="374" fill="#F8C9D4"/><path d="${blob(20, 22, 78, 52, 73)}" fill="#F2A9BC" fill-opacity="0.4"/><path d="${blob(116, 146, 104, 82, 71)}" fill="#FBDDE4" fill-opacity="0.9"/><path d="${blob(220, 222, 62, 48, 72)}" fill="#F2A9BC" fill-opacity="0.55"/><path d="M0 250 C52 262 92 238 140 244 C180 249 206 258 236 248 V314 H0 Z" fill="#EE9DB5"/><path d="M0 257 C52 269 92 245 140 251 C180 256 206 265 236 255 V314 H0 Z" fill="#FFEFF3"/>`);
  const STAR = "M0 -7 Q1 -1 7 0 Q1 1 0 7 Q-1 1 -7 0 Q-1 -1 0 -7 Z";
  const SP = [[20, 24, 1.2], [160, 26, 0.9], [192, 110, 0.6], [14, 176, 0.8], [60, 190, 0.5], [130, 192, 0.7], [12, 100, 0.45]];
  const SC = ["#F6C61E", "#FFFFFF", DARK];
  const HEARTS = [[30, 56, 1.25, -14, "#E4567F"], [44, 40, 0.7, 10, "#F291AE"], [98, 188, 1.1, 12, "#E4567F"], [114, 177, 0.65, -8, "#F291AE"]];
  const GLINTS = [[118, 98, 1], [132, 108, 0.7], [104, 90, 0.6], [142, 98, 0.55]];
  const EYE = "M30 112 Q88 56 152 106 Q92 152 30 112 Z";
  const WAND = `<rect x="12" y="-1.5" width="16" height="3" fill="#B9B3B6"/><rect x="12" y="-1.5" width="16" height="1.2" fill="#E4E0E2"/><path d="M-13 -4 L-13 4 M-10.5 -5 L-10.5 5 M-8 -5.8 L-8 5.8 M-5.5 -6.5 L-5.5 6.5 M-3 -7.2 L-3 7.2 M-0.5 -7.8 L-0.5 7.8 M2 -8.4 L2 8.4 M4.5 -8.8 L4.5 8.8 M7 -9 L7 9 M9.5 -8.6 L9.5 8.6 M12 -7 L12 7" fill="none" stroke="${DARK}" stroke-width="1.5" stroke-linecap="round"/><path d="M-15.5 0 Q-15 -2.6 -12 -3 L11 -5.4 Q13.5 -5 13.5 0 Q13.5 5 11 5.4 L-12 3 Q-15 2.6 -15.5 0 Z" fill="#3A3236"/><path d="M-11 -1.2 L9 -2.6" fill="none" stroke="#6B5F65" stroke-width="1.2" stroke-linecap="round"/><path d="M27 -4 L31 -6 L31 6 L27 4 Z" fill="${DARK}"/><rect x="31" y="-6" width="5" height="12" rx="1" fill="#F6C61E"/><path d="M36 -6 L60 -6 Q67 -6 67 0 Q67 6 60 6 L36 6 Z" fill="#C7386A"/><path d="M36 2 L60 2 Q65 2 66.4 -1 Q67 6 60 6 L36 6 Z" fill="#A32955"/><path d="M40 -3 L58 -3" fill="none" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="1.8" stroke-linecap="round"/>`;

  // The lash line (a quadratic curve) is the gauge: s.y runs 0..100 along it.
  const SPAN = 100, NL = 16, RAD = Math.PI / 180;
  const LA = [30, 112], LC = [92, 152], LB = [152, 106];
  const Qp = (a, c, b, u) => [(1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * c[0] + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * c[1] + u * u * b[1]];
  const lidAt = (y) => Qp(LA, LC, LB, 0.05 + (0.93 * y) / SPAN);

  const finalOf = (s, k) => {
    const age = s.burst ? s.burst.age : 1e9;
    const isFinal = !!(s.burst && s.top && age < 1400);
    return { age, isFinal, pop: isFinal ? 1 + 0.1 * Math.sin(Math.PI * k.clamp(age / 560)) : 1 };
  };

  // The eye group's inner markup. The card adds the wand and the ticks (extra);
  // the badge uses fewer, fatter lashes.
  function eye(s, k, isMini, extra) {
    const { clamp } = k;
    const t = s.t, fr = clamp(s.y(s.shown) / SPAN);
    // Each lash: a tapered hair that grows, thickens and curls outward. On the
    // card every other one gets a fine companion hair.
    const N = isMini ? 8 : NL, fat = isMini ? 2.1 : 1;
    let lashes = "";
    for (let i = 0; i < N; i++) {
      const ui = 0.04 + (0.94 * i) / (N - 1), g = ez(clamp((fr - (i / N) * 0.82) / 0.18));
      const hair = (u, lenK, wK, ph) => {
        const B = Qp(LA, LC, LB, u), fl = Math.sin(t * 0.0022 + i * 0.6 + ph) * 1.6, a0 = (122 - 100 * u + fl) * RAD, a1 = a0 - (14 + 58 * g) * RAD, a2 = a1 - 26 * g * RAD;
        const Ln = (19 + 30 * u + [0, 6, 2, 7][i % 4]) * (0.26 + 0.74 * g) * lenK, h = ((3 + 1.9 * g) * wK * fat) / 2;
        const C = [B[0] + Math.cos(a0) * Ln * 0.5, B[1] + Math.sin(a0) * Ln * 0.5], M = [C[0] + Math.cos(a1) * Ln * 0.38, C[1] + Math.sin(a1) * Ln * 0.38], T = [M[0] + Math.cos(a2) * Ln * 0.2, M[1] + Math.sin(a2) * Ln * 0.2];
        const px = -Math.sin(a0), py = Math.cos(a0), qx = -Math.sin(a1), qy = Math.cos(a1);
        return `<path d="M${f(B[0] - px * h)} ${f(B[1] - py * h - 2)} Q${f(C[0] - px * h * 0.8)} ${f(C[1] - py * h * 0.8)} ${f(M[0] - qx * h * 0.35)} ${f(M[1] - qy * h * 0.35)} L${f(T[0])} ${f(T[1])} L${f(M[0] + qx * h * 0.35)} ${f(M[1] + qy * h * 0.35)} Q${f(C[0] + px * h * 0.8)} ${f(C[1] + py * h * 0.8)} ${f(B[0] + px * h)} ${f(B[1] + py * h - 2)} Z" fill="${DARK}"/>`;
      };
      lashes += hair(ui, 1, 1, 0);
      if (!isMini && i < N - 1) lashes += hair(ui + 0.47 / (N - 1), 0.62, 0.5, 2);
    }
    const shadeO = (0.2 + 0.6 * fr).toFixed(2), shadeO2 = (0.12 + 0.5 * fr).toFixed(2);
    let glints = "";
    GLINTS.forEach((q, i) => {
      glints += `<path d="M0 -4 Q0.6 -0.6 4 0 Q0.6 0.6 0 4 Q-0.6 0.6 -4 0 Q-0.6 -0.6 0 -4 Z" fill="#FFFFFF" transform="translate(${q[0]} ${q[1]}) scale(${(q[2] * (0.75 + 0.25 * Math.sin(t * 0.004 + i * 1.7))).toFixed(3)})" opacity="${clamp(fr * 5 - 1 - i).toFixed(2)}"/>`;
    });
    const cid = "dwa-bf-lashes-eye" + (isMini ? "-m" : "");
    return `<defs><clipPath id="${cid}"><path d="${EYE}"/></clipPath></defs><path d="M34 99 Q86 38 158 93" fill="none" stroke="#D77E98" stroke-width="2.4" stroke-linecap="round"/><path d="${EYE}" fill="#FCE6D6"/><g clip-path="url(#${cid})"><ellipse cx="138" cy="112" rx="46" ry="34" fill="#F3A6BC" opacity="${shadeO}"/><ellipse cx="150" cy="112" rx="26" ry="22" fill="#D9628A" opacity="${shadeO2}"/><path d="M30 112 Q92 152 152 106 Q96 126 30 112 Z" fill="#E88AA6" opacity="${shadeO}"/><path d="M40 104 Q84 66 140 96" fill="none" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="2" stroke-linecap="round" stroke-dasharray="1 7"/></g><path d="M60 93 Q70 82 85 79" fill="none" stroke="#FFFFFF" stroke-opacity="0.9" stroke-width="5" stroke-linecap="round"/><path d="M93 78 L96 78" fill="none" stroke="#FFFFFF" stroke-opacity="0.9" stroke-width="4" stroke-linecap="round"/>${glints}${lashes}<path d="M27 109 Q31 114 38 117.5 Q92 149 150 108.5 Q158 103 168 92 Q163 104 153 112 Q92 159 34 121 Q29 116 27 109 Z" fill="${DARK}"/>${extra || ""}`;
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
    const b = s.burst, t = s.t;
    const fr = clamp(s.y(s.shown) / SPAN), sh = s.progress * 7000;
    const { age, isFinal, pop } = finalOf(s, k);
    const footA = b ? clamp((age - 120) / 480) : 1;
    const head = isFinal ? 1 + 0.15 * Math.sin(Math.PI * clamp(age / 560)) : 1;
    let stars = "";
    SP.forEach((q, i) => {
      const tw = 0.7 + 0.3 * Math.sin(t * 0.003 + i * 1.9), on = i < 2 ? 1 : clamp(fr * 6 - (i - 2)), big = !s.next ? 1.5 : 1;
      stars += `<path d="${STAR}" fill="${SC[i % 3]}" transform="translate(${q[0]} ${q[1]}) rotate(${f(Math.sin(t * 0.001 + i) * 12)}) scale(${(q[2] * tw * big).toFixed(3)})" opacity="${(on * 0.95).toFixed(2)}"/>`;
    });
    let hearts = "";
    HEARTS.forEach((q, i) => {
      hearts += `<path d="M0 5 C-9 -2 -5 -9 0 -4.5 C5 -9 9 -2 0 5 Z" fill="${q[4]}" transform="translate(${q[0]} ${f(q[1] + Math.sin(t * 0.0018 + i * 1.3) * 2)}) rotate(${q[3]}) scale(${q[2]})"/>`;
    });
    // The wand follows the lash being lifted, then leaves once maxed.
    const away = s.next ? 0 : ez(clamp(age / 700));
    const uF = 0.05 + 0.93 * clamp((((fr - 0.09) / 0.82) * NL) / (NL - 1)), wB = Qp(LA, LC, LB, uF), wA = (120 - 98 * uF) * RAD, wOff = 15 + Math.sin(sh * 0.012) * 6;
    let extra = `<g transform="translate(${f(wB[0] + Math.cos(wA) * wOff + 34 * away)} ${f(wB[1] + Math.sin(wA) * wOff + 30 * away)}) rotate(${f(53 - 30 * uF + Math.sin(sh * 0.012) * 4)})" opacity="${(1 - away).toFixed(2)}">${WAND}</g>`;
    s.tiers.forEach((x) => {
      const p = lidAt(x.y);
      extra += `<path d="M${f(p[0])} ${f(p[1] - 9)} L${f(p[0])} ${f(p[1] - (x.next ? 18 : 15))}" fill="none" stroke="${x.reached ? RED : x.next ? DARK : "#E3B09C"}" stroke-width="${x.reached ? 2.4 : x.next ? 2 : 1.5}" stroke-linecap="round"/>`;
    });
    let nextTxt = "";
    if (s.next) {
      const nP = lidAt(s.tiers[s.index + 1].y);
      nextTxt = `<span class="dwa-next" style="left:${f(Math.min(174, 100 + 1.1 * (nP[0] - 104) - 15))}px;top:${f(104 + 1.1 * (nP[1] - 112) - 37)}px">${esc(s.next.label)}</span>`;
    }
    const confetti = confettiAt(s, k, 10, 216, 90, 60, ["#C7386A", "#F8C9D4", "#FFFFFF", DARK, "#F6C61E", BG]);
    const foot = s.next
      ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span class="dwa-small">to reach <b style="color:#A8285A">${esc(s.next.label)} off</b></span>`
      : `<span class="dwa-big" style="font-size:17px;line-height:1.05;color:#A8285A">Fully lifted. Maxed out</span><span class="dwa-small" style="font-size:11px;line-height:1.5">best price unlocked</span>`;

    return `<div class="dwa-card dwa-clear">${SCENE}
<div class="dwa-confetti">${confetti}</div>
<div class="dwa-head">
  <div style="display:flex;flex-direction:column;gap:2px"><span class="dwa-now" style="transform:scale(${head.toFixed(3)})">${esc(s.current ? s.current.label : "0%")} off</span></div>
  <span class="dwa-x" data-dwa-close><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5"/></svg></span>
</div>
<div class="dwa-stage">
  <svg width="208" height="208" viewBox="0 0 208 208" aria-hidden="true" style="overflow:visible">${stars}${hearts}<path d="M26 138 L26 133 M26 148 L26 153 M19 143 L14 143 M33 143 L38 143 M182 52 L182 48 M182 60 L182 64 M176 56 L172 56 M188 56 L192 56" fill="none" stroke="${DARK}" stroke-width="2" stroke-linecap="round"/><g transform="translate(100 104) scale(${(1.1 * pop).toFixed(4)}) translate(-104 -112)">${eye(s, k, false, extra)}</g></svg>
  ${nextTxt}
</div>
<div class="dwa-foot" style="opacity:${footA.toFixed(3)};transform:translateY(${(6 * (1 - out3(footA))).toFixed(1)}px)">${foot}</div>
</div>`;
  }

  // Closed badge (no chip, no backdrop): the same eye in small, with the
  // current label on a dark pill and three gold stars once maxed. The host
  // wraps it in the dwa-mini button.
  function mini(s, k) {
    const { clamp, out3, esc } = k;
    const { age, isFinal, pop } = finalOf(s, k);
    let rays = "";
    if (isFinal) {
      const cols = ["#C7386A", DARK, "#F6C61E"];
      for (let j = 0; j < 10; j++) {
        const pr = clamp((age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    let stars = "";
    if (!s.next) {
      [[10, 16, 0.8], [76, 14, 0.55], [74, 66, 0.45]].forEach((q, i) => {
        stars += `<path d="${STAR}" fill="#F6C61E" transform="translate(${q[0]} ${q[1]}) scale(${(q[2] * (0.7 + 0.3 * Math.sin(s.t * 0.004 + i * 2))).toFixed(3)})" opacity="0.95"/>`;
      });
    }
    return `<span class="dwa-mbadge">
<svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true"><g transform="translate(42 40) scale(${(0.5 * pop).toFixed(4)}) translate(-104 -100)">${eye(s, k, true)}</g>${stars}</svg>
<svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true" style="pointer-events:none">${rays}</svg>
<span class="dwa-mlbl">${esc(s.current ? s.current.label : "0%")} off</span>
</span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "bf-lashes",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&family=Work+Sans:wght@400;600&display=swap",
      // s.y runs 0..100 along the lash line, from the inner corner out.
      base: 0,
      span: SPAN,
      minGap: 14,
      // Lashes flutter, hearts bob and stars twinkle all the time.
      idleMs: 120,
      render,
      mini,
      pill: () => ({ fill: RED, text: INK }),
    });
  }

  window.DiscountWidgets.register("bf-lashes", { mount });
})();
