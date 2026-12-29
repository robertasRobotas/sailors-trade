/*
  Renderer: th-kite ("Kite" theme of the Toys widget).
  A small figure on a hill flies one red kite on a paper-coloured sky; the
  kite climbs (and drifts right) as the cart grows, its tail waving. Tiers are
  ticks beside the flight path and the next tier has a small label. Stars
  twinkle and the kite pops when the top tier is reached.
  The mini badge is the same kite and tail, scaled down.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#1F2A18";
  const NAVY = "#2B3446";
  const ACC = "#D9533A";
  const BG = "#FBF5E6";
  const Y0 = 144, Y1 = 34, SPAN = Y0 - Y1;
  const FR = "'Fraunces',Georgia,serif";
  const STAR = "M0 -7 Q1 -1 7 0 Q1 1 0 7 Q-1 1 -7 0 Q-1 -1 0 -7 Z";
  const CLOUD = "M-26 0 Q-24 -8 -14 -7 Q-10 -15 0 -11 Q8 -17 15 -9 Q25 -10 26 0 Z";
  const BIRD = "M-6 0 Q-3 -4 0 0 Q3 -4 6 0";
  const KITE = `<path d="M0 -21 L15 -4 L0 -4 Z" fill="#F08A6B"/><path d="M0 -21 L-15 -4 L0 -4 Z" fill="#E8654A"/><path d="M-15 -4 L0 23 L0 -4 Z" fill="#C94F38"/><path d="M15 -4 L0 23 L0 -4 Z" fill="#F4A98B"/><path d="M0 -21 L0 23 M-15 -4 Q0 -8 15 -4" fill="none" stroke="${NAVY}" stroke-width="1.3" stroke-linecap="round"/><path d="M0 -21 L15 -4 L0 23 L-15 -4 Z" fill="none" stroke="${NAVY}" stroke-width="1.3" stroke-linejoin="round"/><circle cx="7" cy="-9" r="1.3" fill="#FFFFFF" fill-opacity="0.7"/><circle cx="4" cy="-13" r="1" fill="#FFFFFF" fill-opacity="0.7"/><circle cx="9.5" cy="-5.8" r="1" fill="#FFFFFF" fill-opacity="0.7"/><path d="M-9 0 L-3 0 M-7 5 L-3 5 M-5 10 L-2.5 10" fill="none" stroke="#F4A98B" stroke-width="1.4" stroke-linecap="round"/>`;

  const CSS = `
.dwa-th-kite .dwa-card{position:relative;box-sizing:border-box;width:236px;padding:14px 16px 12px;border-radius:24px;box-shadow:0 18px 40px rgba(60,45,15,.28);color:${INK};display:flex;flex-direction:column;gap:6px;overflow:visible;font-family:'Work Sans',system-ui,sans-serif}
.dwa-th-kite .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-th-kite .dwa-confetti span{position:absolute}
.dwa-th-kite .dwa-head{display:flex;align-items:flex-start;justify-content:space-between;position:relative;z-index:2}
.dwa-th-kite .dwa-now{font-family:${FR};font-style:italic;font-weight:700;font-size:26px;line-height:.95;transform-origin:left center;white-space:nowrap}
.dwa-th-kite .dwa-x{width:28px;height:28px;margin:-4px -6px 0 0;display:flex;align-items:center;justify-content:center}
.dwa-th-kite .dwa-x:hover{opacity:.7}
.dwa-th-kite .dwa-stage{position:relative;width:208px;height:208px;margin:0 -2px}
/* Background off: the land is cut to the drawing's own box, not the card. */
[data-dw-root][data-nobg] .dwa-th-kite .dwa-land{clip-path:url(#dwa-th-kite-land)}
/* The last lines stand on the dark hill, so they are light; without it they go dark. */
.dwa-th-kite .dwa-foot{color:#FBF5E6}
.dwa-th-kite .dwa-foot :is(b,.dwa-max){color:#FFB59C}
[data-dw-root][data-nobg] .dwa-th-kite .dwa-foot{color:${INK}}
[data-dw-root][data-nobg] .dwa-th-kite .dwa-foot :is(b,.dwa-max){color:#B23C25}
.dwa-th-kite .dwa-next{position:absolute;right:5px;min-width:30px;height:16px;padding:0 5px;box-sizing:border-box;border-radius:8px;text-align:center;white-space:nowrap;font-size:10.5px;line-height:16px;font-weight:700;color:#FFFFFF;background:${NAVY}}
.dwa-th-kite .dwa-next.is-long{right:1px;padding:0 3px}
.dwa-th-kite .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center}
.dwa-th-kite .dwa-big{font-family:${FR};font-style:italic;font-weight:700;font-size:20px;line-height:1}
.dwa-th-kite .dwa-max{font-family:${FR};font-style:italic;font-weight:700;font-size:17px;line-height:1.05}
.dwa-th-kite .dwa-mbadge{position:relative;width:84px;height:84px;flex:none}
.dwa-th-kite .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-th-kite .dwa-mlbl{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:#C4452D;color:#FFFFFF;text-align:center;white-space:nowrap;font-family:${FR};font-style:italic;font-weight:700;font-size:13px;line-height:15px;transform:translateX(-50%);box-shadow:0 0 0 2px ${BG}}
`;

  // Falling confetti spans for a top-tier burst (positions relative to the card).
  function confettiAt(s, k, x0a, x0w, y0, n, cols) {
    const b = s.burst, age = b ? b.age : 1e9;
    if (!(b && s.top && age < 2600)) return "";
    const r2 = (i, j) => k.rnd(i, j);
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
      const cw = 5 + Math.round(r2(i, 7) * 4), ch = i % 3 === 0 ? cw : cw + 3;
      const rad = [8, 10, 11, 12].map((j) => Math.round(1 + r2(i, j) * 4) + "px").join(" ");
      o += `<span style="left:${xx.toFixed(1)}px;top:${yy.toFixed(1)}px;width:${cw}px;height:${ch}px;border-radius:${rad};background:${cols[i % cols.length]};box-shadow:inset 0 0 0 1px rgba(27,27,58,.35);opacity:${op.toFixed(3)};transform:rotate(${rot.toFixed(0)}deg) scaleX(${flip})"></span>`;
    }
    return o;
  }

  // The scene is painted to the card's edges and 22px past them, in stage units; it
  // hangs from the card's bottom edge. .dwa-bg parts go when the background is off.
  const layer = (art) => `<svg class="dwa-fill" viewBox="-36 -132 280 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${art}</svg>`;
  // Kite position, tail and bows for the current state (card coordinates).
  function flight(s, k) {
    const { f, clamp } = k;
    const t = s.t;
    const b = s.burst, age = b ? b.age : 1e9;
    const isFinal = !!(b && s.top && age < 1400);
    const finalPop = isFinal ? 1 + 0.1 * Math.sin(Math.PI * clamp(age / 560)) : 1;
    const lvl = Y0 - s.y(s.shown), fr = clamp((Y0 - lvl) / SPAN);
    const kx = 68 + 58 * Math.pow(fr, 0.8) + Math.sin(t * 0.0013) * 3, ky = lvl + Math.sin(t * 0.0021) * 1.6;
    const rot = -20 + Math.sin(t * 0.0017) * 5 + 8 * (1 - fr), rr = (rot * Math.PI) / 180;
    const bx = kx - Math.sin(rr) * 23, by = ky + Math.cos(rr) * 23;
    const tp = (u) => [bx + u * 16 + Math.sin(u * 6.5 - t * 0.0045) * 6 * u, by + u * 44 * 0.82 + Math.cos(u * 5 - t * 0.004) * 2 * u];
    let tailD = "";
    for (let i = 0; i <= 14; i++) { const p = tp(i / 14); tailD += (i ? " L" : "M") + f(p[0]) + " " + f(p[1]); }
    let art = `<path d="${tailD}" fill="none" stroke="${NAVY}" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>`;
    [0.34, 0.64, 0.95].forEach((u, i) => {
      const p = tp(u), q = tp(u + 0.04), a = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI + 90;
      art += `<path d="M0 0 L-6.5 -3.8 Q-5 0 -6.5 3.8 Z M0 0 L6.5 -3.8 Q5 0 6.5 3.8 Z" fill="${[NAVY, "#E08A3C", "#A9C4CC"][i]}" transform="translate(${f(p[0])} ${f(p[1])}) rotate(${f(a + Math.sin(t * 0.005 + i) * 12)})"/>`;
    });
    art += `<g transform="translate(${f(kx)} ${f(ky)}) rotate(${f(rot)}) scale(${finalPop.toFixed(4)})">${KITE}</g>`;
    return { art, kx, ky, lvl, fr, isFinal, age };
  }

  function render(s, k) {
    const { f, clamp, out3, esc } = k;
    const t = s.t;
    const b = s.burst;
    const F = flight(s, k), fr = F.fr, kx = F.kx, ky = F.ky, age = F.age;
    const footA = b ? clamp((age - 120) / 480) : 1;

    const hx = 47.5 + clamp(fr * 3) * 1.5, hy = 151 - clamp(fr * 3) * 2;
    let stars = "";
    if (s.maxed) {
      [[20, 30, 1.1], [100, 18, 0.8], [186, 30, 0.6], [24, 120, 0.5], [90, 110, 0.6], [140, 150, 0.6], [70, 60, 0.5]].forEach((q, i) => {
        const tw = 0.7 + 0.3 * Math.sin(t * 0.003 + i * 1.9);
        stars += `<path d="${STAR}" fill="${["#F2B134", "#E8654A", NAVY][i % 3]}" transform="translate(${q[0]} ${q[1]}) rotate(${f(Math.sin(t * 0.001 + i) * 12)}) scale(${(q[2] * tw * 1.4).toFixed(3)})" opacity="0.95"/>`;
      });
    }
    let ticks = "";
    s.tiers.forEach((x) => {
      const ty = f(Y0 - x.y);
      ticks += `<path d="M${x.next ? 158 : 161} ${ty} L170 ${ty}" fill="none" stroke="${x.reached ? ACC : x.next ? NAVY : "#7F8C92"}" stroke-width="${x.reached ? 2.6 : x.next ? 2.2 : 1.7}" stroke-linecap="round"/>`;
    });
    const nx = s.tiers.find((x) => x.next);
    const nextTxt = nx ? `<span class="dwa-next${String(nx.label).length > 3 ? " is-long" : ""}" style="top:${f(Y0 - nx.y - 8)}px">${esc(nx.label)}</span>` : "";

    const head = F.isFinal ? 1 + 0.15 * Math.sin(Math.PI * clamp(age / 560)) : 1;
    const foot = s.next
      ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span style="font-size:12px;line-height:1.4">to reach <b>${esc(s.next.label)} off</b></span>`
      : `<span class="dwa-max">Sky high. Maxed out</span><span style="font-size:11px;line-height:1.5">best price unlocked</span>`;

    return `<div class="dwa-card dwa-clear">${layer(`    <defs><clipPath id="dwa-th-kite-land"><rect x="0" y="0" width="208" height="208" rx="6"/></clipPath></defs><defs><linearGradient id="dwaKiteSky" gradientUnits="userSpaceOnUse" x1="0" y1="-45" x2="0" y2="175"><stop offset="0" stop-color="#BCD8E0"/><stop offset="1" stop-color="#FBEAC8"/></linearGradient></defs><rect class="dwa-bg" x="-40" y="-190" width="292" height="470" fill="url(#dwaKiteSky)"/><g class="dwa-bg"><circle cx="196" cy="118" r="34" fill="#FFF3D0" fill-opacity=".7"/><path d="${CLOUD}" fill="#FFF" fill-opacity=".7" transform="translate(${f(196 + Math.sin(t * 0.0003) * 6)} ${f(-2 + fr * 14)}) scale(.7)"/><path d="M-40 176 Q10 146 60 168 Q120 140 170 158 Q214 140 248 146 V200 H-40 Z" fill="#A9B7BE" fill-opacity=".7"/></g>
    <path class="dwa-cloud" d="${CLOUD}" fill="#FFFFFF" fill-opacity="0.8" transform="translate(${f(52 + Math.sin(t * 0.0003) * 8)} ${f(44 + fr * 30)})"/>
    <path class="dwa-cloud" d="${CLOUD}" fill="#FFFFFF" fill-opacity="0.7" transform="translate(${f(104 + Math.sin(t * 0.00025 + 2) * 8)} ${f(112 + fr * 30)}) scale(0.8)"/>
    <path d="${BIRD}" fill="none" stroke="${NAVY}" stroke-width="1.3" stroke-linecap="round" transform="translate(${f(150 + Math.sin(t * 0.0004) * 10)} ${f(26 + Math.sin(t * 0.001) * 2)}) rotate(-8)"/>
    <path d="${BIRD}" fill="none" stroke="${NAVY}" stroke-width="1.3" stroke-linecap="round" transform="translate(${f(30 + Math.sin(t * 0.00035 + 1) * 8)} ${f(84 + Math.sin(t * 0.0012) * 2)}) rotate(10) scale(0.8)"/>
    <g class="dwa-land"><path d="M-40 178 Q-20 180 0 176 Q40 168 80 180 Q130 196 208 160 Q232 149 248 150 V300 H-40 Z" fill="#5A6170"/>
    <path d="M-40 196 Q-20 196.700 0 192 Q60 178 120 192 Q170 202 208 186 Q228 177.600 248 178 V310 H-40 Z" fill="#3F4654"/></g>
    ${stars}
    <path d="M${f(kx + 18)} ${f(F.lvl)} L158 ${f(F.lvl)}" fill="none" stroke="${NAVY}" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="1.5 3.5" stroke-linecap="round"/>
    ${ticks}
    <path d="M${f(hx)} ${f(hy)} Q${f((hx + kx) / 2 + 6)} ${f((hy + ky) / 2 + 12 + 6 * fr)} ${f(kx)} ${f(ky)}" fill="none" stroke="${NAVY}" stroke-width="0.9" stroke-linecap="round"/>
    <circle cx="40" cy="152.5" r="3.7" fill="${NAVY}"/>
    <path d="M36.4 157.5 Q40 156 43.6 157.5 L43 167.5 L37 167.5 Z" fill="${NAVY}"/>
    <path d="M38.3 167 L37.7 174.5 M41.7 167 L42.3 174.5 M37 158.5 L34.8 165" fill="none" stroke="${NAVY}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M43 158.5 L${f(hx)} ${f(hy)}" fill="none" stroke="${NAVY}" stroke-width="2.2" stroke-linecap="round"/>
    ${F.art}`)}
<div class="dwa-confetti">${confettiAt(s, k, 10, 216, 90, 60, ["#E8654A", NAVY, "#A9C4CC", "#F2B134", "#F4A98B", BG])}</div>
<div class="dwa-head">
  <div style="display:flex;flex-direction:column;gap:2px"><span class="dwa-now" style="transform:scale(${head.toFixed(3)})">${esc(s.current ? s.current.label : "0%")} off</span></div>
  <span class="dwa-x" data-dwa-close><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"><path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5"/></svg></span>
</div>
<div class="dwa-stage">
  ${nextTxt}
</div>
<div class="dwa-foot" style="opacity:${footA.toFixed(3)};transform:translateY(${(6 * (1 - out3(footA))).toFixed(1)}px)">${foot}</div>
</div>`;
  }

  // Closed state: the kite and its tail, scaled down, with the current label under it.
  function mini(s, k) {
    const { f, clamp, out3, esc } = k;
    const t = s.t;
    const F = flight(s, k), age = F.age;
    const mS = 0.8, mx = 36, my = 42 - 20 * F.fr;
    let stars = "", rays = "";
    if (s.maxed) {
      [[8, 40, 0.8], [74, 12, 0.55], [70, 60, 0.45]].forEach((q, i) => {
        stars += `<path d="${STAR}" fill="#F2B134" transform="translate(${q[0]} ${q[1]}) scale(${(q[2] * (0.7 + 0.3 * Math.sin(t * 0.004 + i * 2))).toFixed(3)})" opacity="0.95"/>`;
      });
    }
    if (F.isFinal) {
      const cols = ["#E8654A", NAVY, "#F2B134"];
      for (let j = 0; j < 10; j++) {
        const pr = clamp((age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    return `<span class="dwa-mbadge">
<svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true">
  <g transform="translate(${f(mx - F.kx * mS)} ${f(my - F.ky * mS)}) scale(${mS})">${F.art}</g>
  ${stars}
</svg>
<svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true" style="pointer-events:none">${rays}</svg>
<span class="dwa-mlbl">${esc(s.current ? s.current.label : "0%")} off</span>
</span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "th-kite",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&family=Work+Sans:wght@400;600&display=swap",
      base: 0,
      span: SPAN,
      minGap: SPAN / 7,
      idleMs: 120,
      render,
      mini,
      pill: () => ({ fill: ACC, text: INK }),
    });
  }

  window.DiscountWidgets.register("th-kite", { mount });
})();
