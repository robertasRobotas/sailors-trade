/*
  Renderer: iw-ufo-retro ("Cow abduction, retro print" icon widget).
  Two-ink print on a coral panel: a black saucer beams up a black cow that
  carries a cream percent mark. The cow rises and the beam widens with every
  tier; at the top tier the saucer lifts off with it. The saucer lights chase.
  Tier labels sit in a row below. The mini badge is the same scene as a round
  sticker.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const NAME = "iw-ufo-retro";
  const ACC = "#1A1718";
  const SKY = "#E5615A";
  const SUB = "Higher per tier", VERB = "higher", MAXTXT = "Beamed up! Best price";
  const SPARK = [ACC, "#FFC93C", "#23243A"];

  // The scene inside the print filter (shared by the card and the mini badge).
  function art(s, k, p, done, age) {
    const { f, clamp, out3 } = k;
    const t = s.t;
    const ux = Math.sin(t * 0.0013) * 3, uy = Math.sin(t * 0.0021) * 2 - (done ? 6 * out3(clamp(age / 900)) : 0);
    const cy = 136 - 60 * p + (done ? uy : 0), hw = 30 + 22 * p;
    const cr = Math.sin(t * 0.003) * 7 * (p > 0.02 && !done ? 1 : 0.3);
    let lights = "";
    [82, 94, 106, 118, 130].forEach((x, i) => { lights += `<circle cx="${x}" cy="43" r="2.2" fill="#EDE3CE" opacity="${(Math.floor(t / 240) + i) % 5 === 0 ? 1 : 0.35}"/>`; });
    return `<path d="M${f(94 + ux)} ${f(48 + uy)} L${f(118 + ux)} ${f(48 + uy)} L${f(106 + hw)} 158 L${f(106 - hw)} 158 Z" fill="#EDE3CE"/>
<path d="M0 156 Q50 149 106 154 Q160 159 212 151 V184 H0 Z" fill="#1A1718"/>
<g transform="translate(106 ${f(cy)}) rotate(${f(cr)}) scale(0.95)"><path d="M-24 -6 Q-30 -2 -30 6" fill="none" stroke="#1A1718" stroke-width="2.6" stroke-linecap="round"/><path d="M-24 -8 Q-24 -14 -16 -14 H12 Q18 -14 20 -10 L24 -16 Q30 -20 34 -16 L38 -12 Q40 -4 34 -2 L26 -2 Q22 4 18 8 L18 18 H13 L12 10 H-12 L-13 18 H-18 L-18 8 Q-24 4 -24 -2 Z" fill="#1A1718"/><path d="M28 -18 L30 -24 M34 -16 L38 -21" stroke="#1A1718" stroke-width="2.4" stroke-linecap="round"/><g transform="translate(-3 -1) scale(0.55)" fill="none" stroke="#EDE3CE" stroke-width="3.4">${TAG}</g></g>
<g transform="translate(${f(ux)} ${f(uy)})"><path d="M82 31 Q84 11 106 11 Q128 11 130 31 Z" fill="#1A1718"/><path d="M92 27 Q94 17 102 15 M110 15 Q118 17 120 27" fill="none" stroke="#EDE3CE" stroke-width="1.8" stroke-linecap="round"/><path d="M52 36 Q106 20 160 36 Q150 50 106 50 Q62 50 52 36 Z" fill="#1A1718"/><path d="M64 36 Q106 27 148 36" fill="none" stroke="#EDE3CE" stroke-width="2" stroke-linecap="round"/>${lights}</g>`;
  }

  const INK = "#23243A";
  const BG = "#FBF4E4";
  const FR = "'Fraunces',Georgia,serif";
  const ID = "dwa-" + NAME + "-";
  const TAG = '<ellipse cx="-6.5" cy="-6" rx="3.9" ry="4.3"/><ellipse cx="6.5" cy="6.2" rx="3.9" ry="4.3"/><path d="M8 -10.5 Q1 0 -8 10.5" stroke-linecap="round"/>';

  const CSS = `
.dwa-${NAME} .dwa-card{position:relative;box-sizing:border-box;width:240px;padding:12px 14px 12px;display:flex;flex-direction:column;gap:4px;border-radius:24px;box-shadow:0 2px 0 rgba(75,69,53,.06),0 22px 44px rgba(75,69,53,.16);color:${INK};font-family:'DM Sans',system-ui,sans-serif}
.dwa-${NAME} .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-${NAME} .dwa-confetti span{position:absolute}
.dwa-${NAME} .dwa-head{position:relative;z-index:2;display:flex;align-items:flex-start;justify-content:space-between;padding:2px 2px 0}
.dwa-${NAME} .dwa-now{font-family:${FR};font-weight:700;line-height:1.08;transform-origin:left center;white-space:nowrap}
.dwa-${NAME} .dwa-sub{margin-top:3px;font-size:10px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;opacity:.75}
.dwa-${NAME} .dwa-x{width:26px;height:26px;margin:-2px -2px 0 0;display:flex;align-items:center;justify-content:center}
.dwa-${NAME} .dwa-x:hover{opacity:.7}
.dwa-${NAME} .dwa-stage{position:relative;width:212px;height:206px}
.dwa-${NAME} .dwa-stage>svg{position:absolute;left:0;top:0;overflow:visible}
/* Background off: the land is cut to the drawing's own box, not the card. */
[data-dw-root][data-nobg] .dwa-${NAME} .dwa-land{clip-path:url(#dwa-${NAME}-land)}
/* Text on the painted card; without it, dark. */
.dwa-${NAME} :is(.dwa-lbl,.dwa-foot){color:${BG}}
.dwa-${NAME} .dwa-foot :is(b,.dwa-max){color:#FFB3A6}
[data-dw-root][data-nobg] .dwa-${NAME} :is(.dwa-card,.dwa-lbl:not(.is-cur),.dwa-foot){color:${INK}}
[data-dw-root][data-nobg] .dwa-${NAME} .dwa-foot :is(b,.dwa-max){color:${ACC}}
.dwa-${NAME} .dwa-sub{opacity:.9}
[data-dw-root][data-nobg] .dwa-${NAME} .dwa-lbl.is-cur{color:${BG};background:${ACC}}
.dwa-${NAME} .dwa-lbl{position:absolute;top:180px;min-width:30px;padding:0 2px;box-sizing:border-box;text-align:center;white-space:nowrap;font-family:${FR};font-weight:700;font-size:12px;line-height:18px;transform-origin:center}
.dwa-${NAME} .dwa-lbl.is-cur{color:${ACC};background:#EDE3CE;border-radius:9px}
.dwa-${NAME} .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center;padding:0 2px}
.dwa-${NAME} .dwa-big{font-family:${FR};font-weight:700;font-size:19px;line-height:1.05;font-variant-numeric:tabular-nums}
.dwa-${NAME} .dwa-max{font-family:${FR};font-weight:700;font-size:16px;line-height:1.1}
.dwa-${NAME} .dwa-mbadge{position:relative;width:84px;height:84px;flex:none;color:${INK}}
.dwa-${NAME} .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-${NAME} .dwa-mconf{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none}
.dwa-${NAME} .dwa-mconf span{position:absolute}
.dwa-${NAME} .dwa-mlbl{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:${ACC};color:${BG};text-align:center;white-space:nowrap;font-family:${FR};font-weight:700;font-size:13px;line-height:15px;box-shadow:0 0 0 2px ${BG}}
`;

  // Static filters: chalky print edge (cc), grain (cg), pale light (cl).
  const DEFS = `<defs><clipPath id="${ID}land"><rect x="6" y="2" width="200" height="166" rx="30"/></clipPath><radialGradient id="${ID}cl"><stop offset="0" stop-color="#FFF" stop-opacity=".16"/><stop offset="1" stop-color="#FFF" stop-opacity="0"/></radialGradient>
<filter id="${ID}cc" filterUnits="userSpaceOnUse" x="-10" y="-20" width="232" height="200"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.1 1.4" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in" result="s"/><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="4" result="w"/><feDisplacementMap in="s" in2="w" scale="2.6"/></filter>
<filter id="${ID}cg" filterUnits="userSpaceOnUse" x="-36" y="-100" width="284" height="384"><feTurbulence type="fractalNoise" baseFrequency="1.0" numOctaves="3" seed="11"/><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.6 -0.3"/></filter></defs>`;
  const MDEFS = `<defs><clipPath id="${ID}mq"><circle cx="106" cy="84" r="84"/></clipPath>
<filter id="${ID}mc" filterUnits="userSpaceOnUse" x="-10" y="-20" width="232" height="220"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.1 1.4" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter>
<filter id="${ID}mo" filterUnits="userSpaceOnUse" x="-20" y="-30" width="252" height="240"><feGaussianBlur in="SourceAlpha" stdDeviation="2.6" result="bl"/><feColorMatrix in="bl" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 16 -2.2" result="d"/><feFlood flood-color="${INK}"/><feComposite in2="d" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;

  // The scene is painted to the card's edges and 22px past them, in stage units; it
  // hangs from the card's bottom edge. .dwa-bg parts go when the background is off.
  const layer = (art) => `<svg class="dwa-fill" viewBox="-36 -136 284 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${art}</svg>`;

  // Falling confetti spans for a top-tier burst.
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

  // Overall progress 0..1: every tier is an equal, eased step.
  function prog(s) {
    const sm = (v) => { const c = Math.max(0, Math.min(1, v)); return c * c * (3 - 2 * c); };
    let q = 0, prev = 0, nx = -1;
    s.tiers.forEach((x, j) => {
      const pj = (s.shown - prev) / (x.threshold - prev || 1);
      if (pj < 1 && nx < 0) nx = j;
      q += sm(pj);
      prev = x.threshold;
    });
    return { p: q / s.tiers.length, done: nx < 0 };
  }

  function render(s, k) {
    const { f, clamp, out3, esc } = k;
    const b = s.burst, age = b ? b.age : 1e9;
    const pa = b ? clamp((age - 260) / 520) : 1;
    const footA = b ? clamp((age - 120) / 480) : 1;
    const hot = !!(b && age < 1300);
    const { p, done } = prog(s);

    let rays = "";
    if (hot) {
      for (let j = 0; j < 8; j++) {
        const pr = clamp((age - (j % 2) * 40) / 560), a = (j / 8) * Math.PI * 2 + 0.3, d0 = 14 + 12 * out3(pr), L = 6 * (1 - pr) + 1.5;
        rays += `<path d="M${f(106 + Math.cos(a) * d0)} ${f(84 + Math.sin(a) * d0)} L${f(106 + Math.cos(a) * (d0 + L))} ${f(84 + Math.sin(a) * (d0 + L))}" stroke="${SPARK[j % 3]}" stroke-width="2" stroke-linecap="round" fill="none" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(3)}"/>`;
      }
    }

    // Tier labels sit in up to 7 slots under the picture; with more tiers the
    // row follows the current one.
    const n = s.tiers.length, m = Math.min(n, 7);
    let cur = -1;
    s.tiers.forEach((x, i) => { if (x.reached) cur = i; });
    const first = Math.max(0, Math.min(n - m, cur - 3));
    const gap = m > 1 ? Math.min(56, 168 / (m - 1)) : 0;
    let labels = "";
    for (let j = 0; j < m; j++) {
      const i = first + j, x = s.tiers[i];
      const lx = 106 + (j - (m - 1) / 2) * gap;
      let pop = 1;
      if (hot && b.index === i) { const q = clamp(age / 520); pop = 1 + 0.4 * Math.sin(Math.PI * q) * (1 - 0.35 * q); }
      const op = i === cur || x.reached ? "" : `;opacity:${x.next ? (0.75 + 0.25 * pa).toFixed(2) : 0.72}`;
      const fs = String(x.label).length > 3 ? ";font-size:10.5px" : "";
      labels += `<span class="dwa-lbl${i === cur ? " is-cur" : ""}" style="left:${f(lx)}px;transform:translateX(-50%) scale(${pop.toFixed(3)})${fs}${op}">${esc(x.label)}</span>`;
    }

    const headScale = b && age < 520 ? 1 + 0.18 * Math.sin(Math.PI * (age / 520)) : 1;
    const headText = s.current ? s.current.label + " off" : "Unlock " + s.tiers[0].label + " off";
    const foot = s.next
      ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span style="font-size:11px;line-height:1.4">${VERB} at <b>${esc(s.next.label)}</b></span>`
      : `<span class="dwa-max">${MAXTXT}</span><span style="font-size:10px;line-height:1.5">best price unlocked</span>`;

    return `<div class="dwa-card dwa-clear">${layer(`${DEFS}<g class="dwa-land"><rect x="-40" y="-190" width="292" height="500" fill="${SKY}"/>
<ellipse cx="30" cy="20" rx="110" ry="70" fill="url(#${ID}cl)"/><ellipse cx="190" cy="120" rx="90" ry="80" fill="url(#${ID}cl)"/><ellipse cx="40" cy="220" rx="120" ry="60" fill="url(#${ID}cl)"/><path d="M-40 160 C-26 160 -12 158 0 156.500 Q50 149.500 106 154.500 Q160 159.500 212 151.500 C224 149.500 236 151 252 154 V310 H-40 Z" fill="#1A1718"/>
<g filter="url(#${ID}cc)">${art(s, k, p, done, age, false)}</g><rect x="-36" y="-100" width="284" height="384" filter="url(#${ID}cg)" style="mix-blend-mode:multiply"/></g>`)}
<div class="dwa-confetti">${confettiAt(s, k, 10, 224, 60, 55, [ACC, "#FFC93C", INK, "#7FC8F8", "#F0508A"])}</div>
<div class="dwa-head">
  <div style="display:flex;flex-direction:column"><span class="dwa-now" style="font-size:${s.current ? 30 : 18.6}px;transform:scale(${headScale.toFixed(3)})">${esc(headText)}</span><span class="dwa-sub">${SUB}</span></div>
  <span class="dwa-x" data-dwa-close><svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5"/></svg></span>
</div>
<div class="dwa-stage">
  <svg width="212" height="206" viewBox="0 0 212 206" aria-hidden="true">${rays}</svg>
  ${labels}
</div>
<div class="dwa-foot" style="opacity:${footA.toFixed(3)};transform:translateY(${(6 * (1 - out3(footA))).toFixed(1)}px)">${foot}</div>
</div>`;
  }

  // Closed state: the same picture cut to a round sticker with an ink outline,
  // and the current label under it.
  function mini(s, k) {
    const { f, clamp, out3, esc } = k;
    const b = s.burst, age = b ? b.age : 1e9;
    const hot = !!(b && age < 1300);
    const { p, done } = prog(s);
    let pop = 1, rays = "";
    if (hot) {
      const q = clamp(age / 520);
      pop = (1 + 0.4 * Math.sin(Math.PI * q) * (1 - 0.35 * q)) * 0.5 + 0.5;
      for (let j = 0; j < 10; j++) {
        const pr = clamp((age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${[ACC, "#E8B04A", "#F0A8B8"][j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    const headScale = b && age < 520 ? 1 + 0.18 * Math.sin(Math.PI * (age / 520)) : 1;
    return `<span class="dwa-mbadge" style="transform:scale(${pop.toFixed(3)})">
<svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true">
  <g transform="translate(38 32) scale(0.37) translate(-106 -88)">${MDEFS}<g filter="url(#${ID}mo)"><g clip-path="url(#${ID}mq)"><g filter="url(#${ID}mc)">${art(s, k, p, done, age, true)}</g></g></g></g>
  ${rays}
</svg>
<span class="dwa-mconf">${confettiAt(s, k, 14, 48, 20, 26, [ACC, "#E8B04A", "#F0A8B8", "#7FB3C8"])}</span>
<span class="dwa-mlbl" style="transform:translateX(-50%) scale(${headScale.toFixed(3)})">${esc(s.current ? s.current.label : "0%")} off</span>
</span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: NAME,
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=DM+Sans:wght@500;700&display=swap",
      base: 0,
      span: 100,
      minGap: 14,
      idleMs: 120,
      render,
      mini,
      pill: () => ({ fill: ACC, text: BG }),
    });
  }

  window.DiscountWidgets.register(NAME, { mount });
})();
