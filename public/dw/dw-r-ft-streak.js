/*
  Renderer: ft-streak ("Workout streak" theme of the Fitness widget).
  One big flickering flame: it grows and turns from blue to red as the cart
  climbs through the tiers, with a pop and confetti at the top tier.
  The mini badge is the same flame, scaled down.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const PAPER = "#F4F7FB";
  const INK = "#18202C";
  const ACC = "#2F80ED";
  const HEAT = [[0, [74, 140, 255]], [0.35, [150, 96, 240]], [0.65, [240, 80, 138]], [0.85, [240, 80, 50]], [1, [226, 46, 34]]];
  const SPAN = 7; // s.y(amount) is the heat level, 0..7 like the design's seven tiers
  const TK = "Teko,system-ui,sans-serif";

  const CSS = `
.dwa-ft-streak .dwa-card{position:relative;box-sizing:border-box;width:240px;padding:12px 14px 12px;display:flex;flex-direction:column;gap:4px;border-radius:24px;box-shadow:0 18px 40px rgba(0,0,0,.16);color:${INK};font-family:'DM Sans',system-ui,sans-serif}
.dwa-ft-streak .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-ft-streak .dwa-confetti span{position:absolute}
.dwa-ft-streak .dwa-head{display:flex;align-items:flex-start;justify-content:space-between;padding:2px 2px 0;position:relative;z-index:2}
.dwa-ft-streak .dwa-now{font-family:${TK};font-weight:700;font-size:30px;line-height:1.08;color:${INK};transform-origin:left center;white-space:nowrap}
.dwa-ft-streak .dwa-sub{margin-top:3px;font-size:10px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;opacity:.75}
.dwa-ft-streak .dwa-x{width:26px;height:26px;margin:-2px -2px 0 0;display:flex;align-items:center;justify-content:center}
.dwa-ft-streak .dwa-x:hover{opacity:.7}
.dwa-ft-streak .dwa-stage{position:relative;width:212px;height:206px}
.dwa-ft-streak .dwa-stage>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-ft-streak .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center;padding:0 2px}
.dwa-ft-streak .dwa-big{font-family:${TK};font-size:19px;font-weight:700;line-height:1.05;font-variant-numeric:tabular-nums}
.dwa-ft-streak .dwa-max{font-family:${TK};font-size:16px;font-weight:700;line-height:1.1;color:#1A57B0}
.dwa-ft-streak .dwa-mbadge{position:relative;width:84px;height:84px;flex:none}
.dwa-ft-streak .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-ft-streak .dwa-mconf{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none}
.dwa-ft-streak .dwa-mconf span{position:absolute}
.dwa-ft-streak .dwa-mlbl{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:${ACC};color:${PAPER};text-align:center;white-space:nowrap;font-family:${TK};font-weight:700;font-size:13px;line-height:15px;box-shadow:0 0 0 2px ${PAPER}}
`;

  // The scene is painted to the card's edges and 22px past them, in stage units; it
  // hangs from the card's bottom edge. .dwa-bg parts go when the background is off.
  const layer = (art) => `<svg class="dwa-fill" viewBox="-36 -136 284 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${art}</svg>`;
  // A light gym: a tall window, a rubber floor, a dumbbell and a kettlebell.
  const SCENE = layer(`<defs><linearGradient id="dwaGymWall" gradientUnits="userSpaceOnUse" x1="0" y1="-70" x2="0" y2="160"><stop offset="0" stop-color="#C9DDF4"/><stop offset="1" stop-color="#EAF2FB"/></linearGradient></defs><rect class="dwa-bg" x="-40" y="-190" width="292" height="470" fill="url(#dwaGymWall)"/><g class="dwa-bg"><circle cx="106" cy="104" r="88" fill="#FFFFFF" fill-opacity=".55"/>
<rect x="-40" y="158" width="292" height="150" fill="#D3E0EF"/><path d="M-40 158 H252" stroke="#A9BFD8" stroke-width="2"/><path d="M-40 204 H252" stroke="#BFD0E3" stroke-width="1.200"/>
<g fill="#7F9ABB"><rect x="-4" y="160" width="40" height="4" rx="2"/><rect x="-2" y="150" width="7" height="24" rx="2.500"/><rect x="-8" y="154" width="6" height="16" rx="2"/><rect x="27" y="150" width="7" height="24" rx="2.500"/><rect x="34" y="154" width="6" height="16" rx="2"/></g>
<path d="M182 156 Q180 138 192 138 Q204 138 202 156" fill="none" stroke="#7F9ABB" stroke-width="5"/><circle cx="192" cy="163" r="13" fill="#7F9ABB"/><circle cx="192" cy="163" r="6" fill="#EAF2FB"/></g>`);

  // Falling confetti spans for a top-tier burst (positions relative to the parent).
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

  const FLAME = `<path d="M0 0 C-20 0 -30 -12 -30 -28 C-30 -40 -24 -48 -19 -56 C-18 -48 -14 -44 -10 -44 C-14 -60 -4 -76 8 -86 C7 -72 16 -64 22 -54 C24 -58 24 -62 23 -66 C32 -56 34 -42 32 -28 C30 -12 20 0 0 0 Z"`;
  const GLOW = `<path d="M0 -3 C-14 -3 -21 -12 -21 -24 C-21 -33 -16 -38 -13 -43 C-11 -36 -7 -34 -3 -36 C-5 -48 1 -58 7 -64 C8 -54 14 -48 18 -40 C23 -32 24 -22 20 -14 C16 -7 9 -3 0 -3 Z" fill="#FFFFFF" fill-opacity="0.42"/><path d="M1 -3 C-8 -3 -13 -9 -13 -17 C-13 -24 -8 -28 -5 -33 C-3 -28 1 -27 3 -30 C4 -36 7 -40 9 -43 C11 -36 15 -30 15 -20 C15 -10 9 -3 1 -3 Z" fill="#FFE7A3"/>`;

  function render(s, k) {
    const { f, clamp, out3, esc } = k;
    const t = s.t;
    const b = s.burst, age = b ? b.age : 1e9;
    const footA = b ? clamp((age - 120) / 480) : 1;

    // Flame: grows with the streak level, turns from blue to red and flickers.
    const fr = clamp(s.y(s.shown) / SPAN);
    const fc = fr <= 0.002 ? "#B9B4AE" : k.mix(HEAT, fr);
    const fs = 0.5 + 1.1 * fr + (s.maxed && age < 700 ? Math.sin(Math.PI * clamp(age / 700)) * 0.12 : 0), fk = 1 + Math.sin(t * 0.009) * 0.035 + Math.sin(t * 0.023) * 0.015;
    const fl = `translate(106 176) skewX(${f(Math.sin(t * 0.0045) * 3)}) scale(${f(fs * (2 - fk))} ${f(fs * fk)})`;

    const confetti = confettiAt(s, k, 10, 224, 60, 55, [ACC, "#FFC93C", INK, "#7FC8F8", "#F0508A"]);
    const head = b && age < 520 ? 1 + 0.18 * Math.sin(Math.PI * (age / 520)) : 1;
    const headText = s.current ? `${esc(s.current.label)} off` : `Unlock ${esc(s.tiers[0].label)} off`;
    const foot = s.next
      ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span style="font-size:11px;line-height:1.4">next at <b style="color:#1A57B0">${esc(s.next.label)}</b></span>`
      : `<span class="dwa-max">On fire! Max discount</span><span style="font-size:10px;line-height:1.5">best price unlocked</span>`;

    return `<div class="dwa-card dwa-clear">${SCENE}
<div class="dwa-confetti">${confetti}</div>
<div class="dwa-head">
  <div style="display:flex;flex-direction:column"><span class="dwa-now" style="font-size:${s.current ? 30 : f(30 * 0.62)}px;transform:scale(${head.toFixed(3)})">${headText}</span><span class="dwa-sub">Spend more, burn hotter</span></div>
  <span class="dwa-x" data-dwa-close><svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"><path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5"/></svg></span>
</div>
<div class="dwa-stage">
  <svg width="212" height="206" viewBox="0 0 212 206">
    <ellipse cx="106" cy="176" rx="${f(22 + fr * 44)}" ry="6" fill="${fc}" fill-opacity="0.18"/>
    <g transform="${fl}">${FLAME} fill="${fc}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/><path d="M-22 -68 C-27 -63 -28 -56 -23 -54 C-18 -56 -18 -63 -22 -68 Z" fill="${fc}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>${GLOW}<path d="M1 -4 C-4 -4 -7 -8 -7 -13 C-7 -18 -2 -21 1 -26 C4 -21 8 -18 8 -13 C8 -8 5 -4 1 -4 Z" fill="#FFF8DC"/></g>
  </svg>
</div>
<div class="dwa-foot" style="opacity:${footA.toFixed(3)};transform:translateY(${(6 * (1 - out3(footA))).toFixed(1)}px)">${foot}</div>
</div>`;
  }

  // Closed state: the flame, scaled down, with the current label under it.
  function mini(s, k) {
    const { f, clamp, out3, esc } = k;
    const t = s.t;
    const b = s.burst, age = b ? b.age : 1e9;
    const bursting = (i) => !!(b && b.index === i && age < 1300);
    const pop = bursting(s.index) ? 1 + 0.4 * Math.sin(Math.PI * clamp(age / 520)) * (1 - 0.35 * clamp(age / 520)) : 1;

    const fr = clamp(s.y(s.shown) / SPAN);
    const s0 = 0.55 + 0.75 * fr, wob = Math.sin(t * 0.011), wob2 = Math.sin(t * 0.017 + 1);
    const fl = `translate(38 ${f(63 - 18 * s0)}) scale(${(s0 * (1 + 0.04 * wob)).toFixed(3)} ${(s0 * (1 + 0.06 * wob2)).toFixed(3)}) skewX(${f(3 * wob)})`;
    const heat = fr <= 0.002 ? "#B9B4AE" : k.mix(HEAT, fr);

    let rays = "";
    if (s.current && bursting(s.index)) {
      const cols = [ACC, "#E8B04A", "#F0A8B8"];
      for (let j = 0; j < 10; j++) {
        const pr = clamp((age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    const head = b && age < 520 ? 1 + 0.18 * Math.sin(Math.PI * (age / 520)) : 1;
    return `<span class="dwa-mbadge" style="transform:scale(${(bursting(s.index) ? pop * 0.5 + 0.5 : 1).toFixed(3)})">
<svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true">
  <g><ellipse cx="38" cy="61" rx="15" ry="2.6" fill="${INK}" fill-opacity="0.12"/><g transform="${fl}"><g transform="translate(0 18) scale(0.49)">${FLAME} fill="${heat}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>${GLOW}</g></g></g>
  ${rays}
</svg>
<span class="dwa-mconf">${confettiAt(s, k, 14, 48, 20, 26, [ACC, "#E8B04A", "#F0A8B8", "#7FB3C8"])}</span>
<span class="dwa-mlbl" style="transform:translateX(-50%) scale(${head.toFixed(3)})">${esc(s.current ? s.current.label : "0%")} off</span>
</span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "ft-streak",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Teko:wght@700&family=DM+Sans:wght@500;700&display=swap",
      base: 0,
      span: SPAN,
      minGap: 1,
      idleMs: 120,
      render,
      mini,
      pill: () => ({ fill: ACC, text: INK }),
    });
  }

  window.DiscountWidgets.register("ft-streak", { mount });
})();
