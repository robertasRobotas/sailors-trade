/*
  Renderer: ps-balloons ("Balloon house" theme of the People & society widget).
  A small house hangs under a cluster of balloons over a lawn. Balloons
  inflate one after another as the cart grows and the house climbs; a dotted
  flight scale beside it has one tick per tier (the next one carries its
  label) and a pointer at the house's height. At the top tier stars come out
  and confetti flies.
  The closed badge is the same house and balloons, small, over the current
  label.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#1F2A18";
  const PAPER = "#FBF5E6";
  const NAVY = "#2F4858";
  const ACC = "#D1495B";
  const SERIF = "'Fraunces',Georgia,serif";
  const LIFT = 60, GY = 194; // climb in px, ground y
  const STAR = "M0 -7 Q1 -1 7 0 Q1 1 0 7 Q-1 1 -7 0 Q-1 -1 0 -7 Z";
  const CLOUD = "M-30 0 Q-22 -7 -10 -5 Q-2 -12 10 -6 Q24 -8 30 0 Q16 3 0 2 Q-16 4 -30 0 Z";
  const HOUSE = '<path d="M7 -27 L7 -39 L14 -39 L14 -27 Z" fill="#B5533C"/><path d="M6 -39 L15 -39 L15 -42 L6 -42 Z" fill="#8E3F2E"/><path d="M-17 -22 L17 -22 L17 0 L-17 0 Z" fill="#F7D488" stroke="#2F4858" stroke-width="1" stroke-linejoin="round"/><path d="M9 -22 L17 -22 L17 0 L9 0 Z" fill="#E9BC62"/><path d="M-17 -3 L17 -3 L17 0 L-17 0 Z" fill="#C99A45"/><path d="M-22 -21 L0 -41 L22 -21 Z" fill="#2F4858"/><path d="M0 -41 L22 -21 L11 -21 Z" fill="#243847"/><path d="M-22 -21 L22 -21" fill="none" stroke="#1E2F3B" stroke-width="1.6" stroke-linecap="round"/><circle cx="0" cy="-29" r="3.2" fill="#F7D488"/><path d="M-3.2 -29 L3.2 -29 M0 -32.2 L0 -25.8" fill="none" stroke="#2F4858" stroke-width="0.8"/><path d="M-4 0 L-4 -13 Q0 -16 4 -13 L4 0 Z" fill="#D1495B"/><circle cx="2.2" cy="-6.5" r="0.8" fill="#F2B134"/><path d="M-14.5 -17 L-7 -17 L-7 -8.5 L-14.5 -8.5 Z M7 -17 L14.5 -17 L14.5 -8.5 L7 -8.5 Z" fill="#8CC5D6" stroke="#FFFFFF" stroke-width="1.2" stroke-linejoin="round"/><path d="M-10.8 -17 L-10.8 -8.5 M10.8 -17 L10.8 -8.5" fill="none" stroke="#FFFFFF" stroke-width="0.9"/><path d="M-15.5 -7.5 L-6 -7.5 M6 -7.5 L15.5 -7.5" fill="none" stroke="#76B041" stroke-width="2.2" stroke-linecap="round"/><circle cx="-13" cy="-8.5" r="1.1" fill="#E4572E"/><circle cx="-9" cy="-8.7" r="1.1" fill="#F2B134"/><circle cx="9" cy="-8.7" r="1.1" fill="#B565A7"/><circle cx="13" cy="-8.5" r="1.1" fill="#E4572E"/><path d="M-7 0 L7 0 L8.5 2.6 L-8.5 2.6 Z" fill="#B59B6C"/>';

  const CSS = `
.dwa-ps-balloons .dwa-card{position:relative;box-sizing:border-box;width:236px;padding:14px 16px 12px;border-radius:24px;box-shadow:0 18px 40px rgba(60,45,15,.28);color:${INK};display:flex;flex-direction:column;gap:6px;overflow:visible;font-family:'Work Sans',system-ui,sans-serif}
.dwa-ps-balloons .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-ps-balloons .dwa-confetti span{position:absolute}
.dwa-ps-balloons .dwa-head{display:flex;align-items:flex-start;justify-content:space-between;position:relative;z-index:2}
.dwa-ps-balloons .dwa-now{font-family:${SERIF};font-style:italic;font-weight:700;font-size:26px;line-height:.95;transform-origin:left center;white-space:nowrap}
.dwa-ps-balloons .dwa-x{width:28px;height:28px;margin:-4px -6px 0 0;display:flex;align-items:center;justify-content:center}
.dwa-ps-balloons .dwa-x:hover{opacity:.7}
.dwa-ps-balloons .dwa-stage{position:relative;width:208px;height:208px;margin:0 -2px}
/* Background off: the land is cut to the drawing's own box, not the card. */
[data-dw-root][data-nobg] .dwa-ps-balloons .dwa-land{clip-path:url(#dwa-ps-balloons-land)}
.dwa-ps-balloons .dwa-next{position:absolute;left:166px;min-width:30px;height:16px;padding:0 5px;box-sizing:border-box;border-radius:8px;text-align:center;font-size:10.5px;line-height:16px;font-weight:700;color:#FFFFFF;background:${NAVY};white-space:nowrap}
.dwa-ps-balloons .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center}
.dwa-ps-balloons .dwa-big{font-family:${SERIF};font-style:italic;font-weight:700;font-size:20px;line-height:1;white-space:nowrap}
.dwa-ps-balloons .dwa-mbadge{position:relative;width:84px;height:84px;flex:none;font-family:'Work Sans',system-ui,sans-serif}
.dwa-ps-balloons .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-ps-balloons .dwa-mlbl{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:#C53F52;color:#FFFFFF;text-align:center;font-family:${SERIF};font-style:italic;font-weight:700;font-size:13px;line-height:15px;transform:translateX(-50%);box-shadow:0 0 0 2px ${PAPER};white-space:nowrap}
`;

  const ez = (c) => c * c * (3 - 2 * c);

  // The scene is painted to the card's edges and 22px past them, in stage units; it
  // hangs from the card's bottom edge. .dwa-bg parts go when the background is off.
  const layer = (art) => `<svg class="dwa-fill" viewBox="-36 -132 280 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${art}</svg>`;
  // Values shared by the card and the badge, and the flying house itself.
  function kit(s, k) {
    const { f, clamp } = k;
    const t = s.t, b = s.burst, age = b ? b.age : 1e9;
    const isFinal = !!(b && s.top && age < 1400);
    const finalPop = isFinal ? 1 + 0.1 * Math.sin(Math.PI * clamp(age / 560)) : 1;
    // s.y runs 0..LIFT: the house's height above the ground.
    const rise = s.y(s.shown), fr = clamp(rise / LIFT);
    const air = clamp(fr * 8), sway = Math.sin(t * 0.0012) * 2.5 * air, bob = Math.sin(t * 0.002) * 1.5 * air;
    const houseTf = `rotate(${f(Math.sin(t * 0.0012 + 0.8) * 2.4 * air)} 12 -48) scale(1.2)`;
    const NB = 26, BC = ["#E4572E", "#F2B134", "#2A9D8F", "#76B041", "#B565A7", "#EE7B54", "#3D9BE9"];
    const KX = 12.6, KY = -49, CY = -98;
    let strings = "", balls = "", shines = "";
    for (let i = 0; i < NB; i++) {
      const g = i < 3 ? 1 : ez(clamp((fr * (NB - 2) - (i - 3)) / 1.4));
      if (g <= 0.01) continue;
      const rr = 31 * Math.sqrt((i + 0.4) / NB), a = i * 2.39996 + 0.6, wob = Math.sin(t * 0.0017 + i * 1.3) * 1.2;
      const bx = Math.cos(a) * rr * 1.05 + wob + sway * 0.4, by = CY + Math.sin(a) * rr * 0.92 + Math.cos(t * 0.0014 + i) * 0.8 - (1 - g) * -18, sc = (0.78 + 0.34 * k.rnd(i, 5)) * g;
      const tf = `translate(${f(bx)} ${f(by)}) scale(${sc.toFixed(3)})`, c = BC[(i * 3 + (i >> 2)) % BC.length];
      strings += `<path d="M${KX} ${KY} Q${f((KX + bx) / 2 + (bx - KX) * 0.1)} ${f((KY + by) / 2 + 6)} ${f(bx)} ${f(by + 11.5 * sc)}" fill="none" stroke="#5B5146" stroke-width="0.6" stroke-linecap="round" opacity="${(0.75 * g).toFixed(2)}"/>`;
      balls += `<g transform="${tf}"><circle cx="0" cy="0" r="10" fill="${c}" fill-opacity="0.93"/><path d="M-1.6 9.6 L1.6 9.6 L0 12 Z" fill="${c}"/></g>`;
      shines += `<path d="M-5.5 -3 Q-5 -6.5 -1.5 -7" fill="none" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="1.6" stroke-linecap="round" transform="${tf}"/>`;
    }
    const fly = (tf) => `<g transform="${tf}">${strings}${balls}${shines}<g transform="${houseTf}">${HOUSE}</g></g>`;
    return { t, b, age, isFinal, finalPop, rise, fr, sway, bob, fly };
  }

  // Top-tier confetti: n pieces launched from x0a..x0a+x0w at y0.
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
      const w = 5 + Math.round(r2(i, 7) * 4), h = i % 3 === 0 ? w : w + 3;
      const rad = [8, 10, 11, 12].map((j) => Math.round(1 + r2(i, j) * 4) + "px").join(" ");
      o += `<span style="left:${xx.toFixed(1)}px;top:${yy.toFixed(1)}px;width:${w}px;height:${h}px;border-radius:${rad};background:${cols[i % cols.length]};box-shadow:inset 0 0 0 1px rgba(27,27,58,.35);opacity:${op.toFixed(3)};transform:rotate(${rot.toFixed(0)}deg) scaleX(${flip})"></span>`;
    }
    return o;
  }

  function render(s, k) {
    const { f, clamp, out3, esc } = k;
    const K = kit(s, k), { t, b, age, isFinal, fr } = K;
    const footA = b ? clamp((age - 120) / 480) : 1;
    const yH = GY - K.rise;

    let stars = "";
    if (!s.next) {
      [[30, 96, 1.1], [176, 26, 0.9], [130, 20, 0.6], [18, 140, 0.5], [60, 30, 0.6], [186, 100, 0.6], [150, 60, 0.5]].forEach((q, i) => {
        const tw = 0.7 + 0.3 * Math.sin(t * 0.003 + i * 1.9);
        stars += `<path d="${STAR}" fill="${["#F2B134", "#FFFFFF", "#E4572E"][i % 3]}" transform="translate(${q[0]} ${q[1]}) rotate(${f(Math.sin(t * 0.001 + i) * 12)}) scale(${(q[2] * tw * 1.4).toFixed(3)})" opacity="0.95"/>`;
      });
    }

    let ticks = "";
    s.tiers.forEach((x) => {
      const ty = f(GY - x.y);
      ticks += `<path ${x.reached || x.next ? "" : 'class="dwa-pale" '}d="M150 ${ty} L${x.next ? 162 : 158} ${ty}" fill="none" stroke="${x.reached ? ACC : x.next ? NAVY : "#FFFFFF"}" stroke-width="${x.reached ? 2.4 : x.next ? 2.2 : 1.6}" stroke-linecap="round"/>`;
    });
    const nt = s.tiers.find((x) => x.next);
    const nextPill = s.next && nt ? `<span class="dwa-next" style="top:${f(GY - nt.y - 8)}px">${esc(s.next.label)}</span>` : "";

    const head = isFinal ? 1 + 0.15 * Math.sin(Math.PI * clamp(age / 560)) : 1;
    const confetti = confettiAt(s, k, 10, 216, 90, 60, ["#E4572E", "#F2B134", "#2A9D8F", "#B565A7", "#76B041", PAPER]);
    const foot = s.next
      ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span style="font-size:12px;line-height:1.4">to reach <b style="color:#A82C40">${esc(s.next.label)} off</b></span>`
      : `<span class="dwa-big" style="font-size:17px;line-height:1.05;color:#A82C40">Up and away. Maxed out</span><span style="font-size:11px;line-height:1.5">best price unlocked</span>`;

    return `<div class="dwa-card dwa-clear">${layer(`    <defs><clipPath id="dwa-ps-balloons-land"><rect x="0" y="0" width="208" height="208" rx="6"/></clipPath></defs><defs><linearGradient id="dwaHouseSky" gradientUnits="userSpaceOnUse" x1="0" y1="-45" x2="0" y2="190"><stop offset="0" stop-color="#A9D3E2"/><stop offset="1" stop-color="#E6F1E4"/></linearGradient></defs><rect class="dwa-bg" x="-40" y="-190" width="292" height="470" fill="url(#dwaHouseSky)"/><g class="dwa-bg"><path d="${CLOUD}" fill="#FFF" fill-opacity=".7" transform="translate(${f(196 - Math.sin(t * 0.0003) * 6)} ${f(4 + fr * 18)}) scale(.7)"/><path d="${CLOUD}" fill="#FFF" fill-opacity=".55" transform="translate(${f(2 + Math.sin(t * 0.00027) * 6)} ${f(98 + fr * 30)}) scale(.8)"/><path d="M-40 184 Q0 158 44 178 Q100 154 150 176 Q200 156 248 172 V210 H-40 Z" fill="#BFDCC0"/></g>
<g class="dwa-land">
    <path class="dwa-cloud" d="${CLOUD}" fill="#FFFFFF" fill-opacity="0.75" transform="translate(${f(46 + Math.sin(t * 0.0003) * 8)} ${f(30 + fr * 26)}) scale(1.1)"/>
    <path class="dwa-cloud" d="${CLOUD}" fill="#FFFFFF" fill-opacity="0.6" transform="translate(${f(168 + Math.sin(t * 0.00024 + 2) * 8)} ${f(58 + fr * 40)}) scale(0.8)"/>
    <path d="M-40 202 Q-16 203 0 198 Q50 182 110 193 Q160 202 208 188 Q230 181.500 248 184 V300 H-40 Z" fill="#8DB580"/>
    <path d="M-40 206 Q-20 208 0 204 Q60 192 120 201 Q170 207 208 198 Q230 192.800 248 194 V300 H-40 Z" fill="#6E9A63"/></g>
<path class="dwa-bg" d="M-40 218 C20 206 80 209 130 213 C176 216 214 211 248 206 V310 H-40 Z" fill="#D8E6B8"/>
    <path class="dwa-pale" d="M44 191 L44 181 M50 190 L50 180 M56 190 L56 180 M62 189 L62 179 M41 185 L65 184" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M22 192 L22 178" fill="none" stroke="#6B4E37" stroke-width="2" stroke-linecap="round"/>
    <circle cx="22" cy="172" r="9" fill="#5E8F5A"/><circle cx="27" cy="176" r="6" fill="#76A86B"/>
    <ellipse cx="96" cy="194" rx="${f(22 - 12 * fr)}" ry="3" fill="#3F5F3C" opacity="${(0.4 - 0.28 * fr).toFixed(2)}"/>
    ${stars}
    <path class="dwa-pale" d="M150 132 L150 194" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" stroke-dasharray="1 4"/>
    ${ticks}
    <path d="M-5 -4 L0 0 L-5 4 Z" fill="${ACC}" transform="translate(146 ${f(yH)})"/>
    ${K.fly(`translate(${f(96 + K.sway)} ${f(yH + K.bob)}) scale(${K.finalPop.toFixed(4)})`)}`)}
<div class="dwa-confetti">${confetti}</div>
<div class="dwa-head">
  <div style="display:flex;flex-direction:column;gap:2px"><span class="dwa-now" style="transform:scale(${head.toFixed(3)})">${esc(s.current ? s.current.label : "0%")} off</span></div>
  <span class="dwa-x" data-dwa-close><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5"/></svg></span>
</div>
<div class="dwa-stage">
  ${nextPill}
</div>
<div class="dwa-foot" style="opacity:${footA.toFixed(3)};transform:translateY(${(6 * (1 - out3(footA))).toFixed(1)}px)">${foot}</div>
</div>`;
  }

  // Closed badge (no chip): the house and its balloons at 0.52 scale, gold
  // stars once maxed, rays on the top-tier burst and the current label pill.
  // The host wraps it in the dwa-mini button and animates it in.
  function mini(s, k) {
    const { f, clamp, out3, esc } = k;
    const K = kit(s, k), t = s.t;
    let stars = "";
    if (!s.next) {
      [[8, 30, 0.8], [76, 14, 0.55], [74, 60, 0.45]].forEach((q, i) => {
        stars += `<path d="${STAR}" fill="#F2B134" transform="translate(${q[0]} ${q[1]}) scale(${(q[2] * (0.7 + 0.3 * Math.sin(t * 0.004 + i * 2))).toFixed(3)})" opacity="0.95"/>`;
      });
    }
    let rays = "";
    if (K.isFinal) {
      const cols = ["#E4572E", "#F2B134", "#2A9D8F"];
      for (let j = 0; j < 10; j++) {
        const pr = clamp((K.age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    return `<span class="dwa-mbadge">
<svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true">${K.fly(`translate(${f(42 + K.sway * 0.4)} ${f(80 - 12 * K.fr + K.bob * 0.5)}) scale(${(0.52 * K.finalPop).toFixed(4)})`)}${stars}</svg>
<svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true" style="pointer-events:none">${rays}</svg>
<span class="dwa-mlbl">${esc(s.current ? s.current.label : "0%")} off</span>
</span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "ps-balloons",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&family=Work+Sans:wght@400;600&display=swap",
      base: 0,
      span: LIFT,
      minGap: LIFT / 7,
      // Balloons wobble, the house sways and clouds drift.
      idleMs: 120,
      render,
      mini,
      pill: () => ({ fill: ACC, text: INK }),
    });
  }

  window.DiscountWidgets.register("ps-balloons", { mount });
})();
