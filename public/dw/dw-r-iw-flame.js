/*
  Renderer: iw-flame ("Pastel flame" icon widget).
  A chalky three-colour flame with a percent face flickers on a charcoal
  rounded panel and grows with every tier; a dashed outline shows the full
  size and embers rise near the top. Tier labels sit in a row under the panel.
  The mini badge is the flame, outlined.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#23243A";
  const ACC = "#EE7A2E";
  const BG = "#FBF4E4";
  const SPAN = 104, SLOT = 28;
  const FR = "'Fraunces',Georgia,serif";
  const F1 = "M0 -120 C16 -96 44 -80 40 -44 C38 -14 20 0 0 0 C-20 0 -40 -14 -40 -44 C-40 -68 -24 -76 -16 -98 C-8 -84 -4 -80 0 -120 Z";
  const F2 = "M2 -86 C14 -66 28 -56 26 -32 C24 -10 12 0 0 0 C-14 0 -26 -10 -26 -30 C-26 -48 -12 -56 -8 -70 C-2 -60 0 -64 2 -86 Z";
  const F3 = "M0 -52 C10 -40 16 -28 14 -16 C12 -4 6 0 0 0 C-8 0 -14 -6 -14 -16 C-14 -28 -6 -36 0 -52 Z";
  const FACE = '<ellipse cx="-6.5" cy="-6" rx="3.9" ry="4.3" fill="none" stroke="#26262C" stroke-width="3.2"/><ellipse cx="6.5" cy="6.2" rx="3.9" ry="4.3" fill="none" stroke="#26262C" stroke-width="3.2"/><path d="M8 -10.5 Q1 0 -8 10.5" fill="none" stroke="#26262C" stroke-width="3.4" stroke-linecap="round"/>';
  // Chalk-texture filters (static). Card: chalk edge, grain.
  const DEFS = '<clipPath id="dwa-iw-flame-land"><rect x="6" y="2" width="200" height="166" rx="30"/></clipPath><radialGradient id="dwa-iw-flame-cl"><stop offset="0" stop-color="#FFF" stop-opacity=".16"/><stop offset="1" stop-color="#FFF" stop-opacity="0"/></radialGradient>' +
    '<filter id="dwa-iw-flame-cc" filterUnits="userSpaceOnUse" x="-10" y="4" width="232" height="176"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.1 1.4" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in" result="s"/><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="4" result="w"/><feDisplacementMap in="s" in2="w" scale="2.6"/></filter>' +
    '<filter id="dwa-iw-flame-cg" filterUnits="userSpaceOnUse" x="-36" y="-100" width="284" height="384"><feTurbulence type="fractalNoise" baseFrequency="1.0" numOctaves="3" seed="11"/><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.6 -0.3"/></filter>';
  const MDEFS = '<filter id="dwa-iw-flame-mc" filterUnits="userSpaceOnUse" x="-10" y="-20" width="232" height="220"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.1 1.4" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter>' +
    '<filter id="dwa-iw-flame-mo" filterUnits="userSpaceOnUse" x="-20" y="-30" width="252" height="240"><feGaussianBlur in="SourceAlpha" stdDeviation="2.6" result="bl"/><feColorMatrix in="bl" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 16 -2.2" result="d"/><feFlood flood-color="#23243A"/><feComposite in2="d" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter>';

  const CSS = `
.dwa-iw-flame .dwa-card{position:relative;isolation:isolate;box-sizing:border-box;width:240px;padding:12px 14px 12px;display:flex;flex-direction:column;gap:4px;border-radius:24px;box-shadow:0 2px 0 rgba(75,69,53,.06),0 22px 44px rgba(75,69,53,.16);color:${BG};font-family:'DM Sans',system-ui,sans-serif;text-align:left}
.dwa-iw-flame .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-iw-flame .dwa-confetti span{position:absolute}
.dwa-iw-flame .dwa-head{position:relative;z-index:2;display:flex;align-items:flex-start;justify-content:space-between;padding:2px 2px 0}
.dwa-iw-flame .dwa-now{font-family:${FR};font-weight:700;font-size:30px;line-height:1.08;transform-origin:left center;white-space:nowrap}
.dwa-iw-flame .dwa-now.is-zero{font-size:18.6px}
.dwa-iw-flame .dwa-sub{margin-top:3px;font-size:10px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;opacity:.75}
.dwa-iw-flame .dwa-x{width:26px;height:26px;margin:-2px -2px 0 0;display:flex;align-items:center;justify-content:center;flex:none}
.dwa-iw-flame .dwa-x:hover{opacity:.7}
.dwa-iw-flame .dwa-stage{position:relative;width:212px;height:206px}
.dwa-iw-flame .dwa-stage>svg{position:absolute;left:0;top:0;overflow:visible}
/* Background off: the land is cut to the drawing's own box, not the card. */
[data-dw-root][data-nobg] .dwa-iw-flame .dwa-land{clip-path:url(#dwa-iw-flame-land)}
/* Text on the painted card; without it, dark. */
.dwa-iw-flame .dwa-foot :is(b,.dwa-max){color:#FFD964}
[data-dw-root][data-nobg] .dwa-iw-flame :is(.dwa-card,.dwa-lbl:not(.is-cur),.dwa-foot){color:${INK}}
[data-dw-root][data-nobg] .dwa-iw-flame .dwa-foot :is(b,.dwa-max){color:${ACC}}
.dwa-iw-flame .dwa-lbl{position:absolute;top:180px;min-width:30px;margin-left:-15px;padding:0;box-sizing:border-box;text-align:center;white-space:nowrap;font-family:${FR};font-weight:700;font-size:12px;line-height:18px;border-radius:9px;transform-origin:center}
.dwa-iw-flame .dwa-lbl.is-long{min-width:34px;margin-left:-17px;font-size:11px;padding:0 3px}
.dwa-iw-flame .dwa-lbl.is-tight{font-size:10.5px;min-width:28px;margin-left:-14px}
.dwa-iw-flame .dwa-lbl.is-tight.is-long{min-width:32px;margin-left:-16px;padding:0 3px}
.dwa-iw-flame .dwa-lbl.is-cur{color:${BG};background:${ACC}}
.dwa-iw-flame .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center;padding:0 2px}
.dwa-iw-flame .dwa-big{font-family:${FR};font-weight:700;font-size:19px;line-height:1.05;font-variant-numeric:tabular-nums}
.dwa-iw-flame .dwa-max{font-family:${FR};font-weight:700;font-size:16px;line-height:1.1}
.dwa-iw-flame .dwa-mbadge{position:relative;display:block;width:84px;height:84px;flex:none}
.dwa-iw-flame .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-iw-flame .dwa-mconf{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none}
.dwa-iw-flame .dwa-mconf span{position:absolute}
.dwa-iw-flame .dwa-mlbl{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:${ACC};color:${BG};text-align:center;white-space:nowrap;font-family:${FR};font-weight:700;font-size:13px;line-height:15px;box-shadow:0 0 0 2px ${BG}}
`;

  // The scene is painted to the card's edges and 22px past them, in stage units; it
  // hangs from the card's bottom edge. .dwa-bg parts go when the background is off.
  const layer = (art) => `<svg class="dwa-fill" viewBox="-36 -136 284 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${art}</svg>`;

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

  // Growth 0..1: follows the host's tier positions, easing in and out of each tier.
  function grow(s) {
    let x0 = 0, y0 = 0;
    for (let i = 0; i < s.tiers.length; i++) {
      const x = s.tiers[i];
      if (s.shown < x.threshold) {
        const c = Math.max(0, Math.min(1, (s.shown - x0) / (x.threshold - x0 || 1)));
        return Math.max(0, Math.min(1, (y0 + (x.y - y0) * c * c * (3 - 2 * c)) / SPAN));
      }
      x0 = x.threshold;
      y0 = x.y;
    }
    return 1;
  }

  // The flame; `no` is the opacity of the dashed full-size outline. Embers only on the card.
  function icon(s, k, p, no, isMini) {
    const { f } = k;
    const t = s.t, g = 0.42 + (1.12 - 0.42) * p;
    const fl = 1 + 0.045 * Math.sin(t * 0.013) + 0.03 * Math.sin(t * 0.031);
    let em = "";
    if (!isMini) {
      for (let i = 0; i < 6; i++) {
        const c = (t * 0.0006 + i / 6) % 1;
        const o = !s.next ? 1 - c : p > 0.5 ? (1 - c) * (p - 0.5) * 2 : 0;
        em += `<circle cx="${f(106 + Math.sin(i * 2.1 + c * 6) * 28 * g)}" cy="${f(150 - 130 * g - c * 40)}" r="${f(2.2 * (1 - c) + 0.4)}" fill="#FFD964" opacity="${o.toFixed(2)}"/>`;
      }
    }
    return `<ellipse cx="106" cy="152" rx="${f(30 + 30 * p)}" ry="6" fill="#D8382A" opacity="0.35"/>
<g transform="translate(106 152) scale(${(g * (2 - fl)).toFixed(3)} ${(g * fl).toFixed(3)})"><path d="${F1}" fill="#D8382A"/><path d="${F2}" fill="#EE7A2E"/><path d="${F3}" fill="#F6B92B"/><g transform="translate(0 -24) scale(0.95)">${FACE}</g></g>
<g transform="translate(106 152) scale(1.12)" opacity="${no}"><path d="${F1}" fill="none" stroke="#F3E6C8" stroke-width="2.4" stroke-dasharray="5 4" vector-effect="non-scaling-stroke"/></g>${em}`;
  }

  function render(s, k) {
    const { f, clamp, out3, esc } = k;
    const b = s.burst, age = b ? b.age : 1e9;
    const pa = b ? clamp((age - 260) / 520) : 1;
    const footA = b ? clamp((age - 120) / 480) : 1;
    const headScale = (b && age < 520 ? 1 + 0.18 * Math.sin(Math.PI * (age / 520)) : 1).toFixed(3);
    const p = grow(s);
    const no = s.next ? (0.45 + 0.45 * (0.5 + 0.5 * Math.sin(s.t * 0.004))).toFixed(2) : 0;

    // Sparks around the icon when a tier is reached.
    let rays = "";
    if (b && age < 1300) {
      const cols = [ACC, "#FFC93C", INK];
      for (let j = 0; j < 8; j++) {
        const pr = clamp((age - (j % 2) * 40) / 560), a = (j / 8) * Math.PI * 2 + 0.3, d0 = 14 + 12 * out3(pr), L = 6 * (1 - pr) + 1.5;
        rays += `<path d="M${f(106 + Math.cos(a) * d0)} ${f(84 + Math.sin(a) * d0)} L${f(106 + Math.cos(a) * (d0 + L))} ${f(84 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" fill="none" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(3)}"/>`;
      }
    }

    // Tier labels: up to seven slots in a row, centred (a window around the current tier when there are more).
    const n = s.tiers.length, vis = Math.min(n, 7);
    const first = Math.max(0, Math.min(n - vis, s.index - 3));
    const step = vis > 1 ? Math.min(44, (6 * SLOT) / (vis - 1)) : 0;
    let labels = "";
    for (let j = first; j < first + vis; j++) {
      const x = s.tiers[j];
      let pop = 1;
      if (b && b.index === j && age < 1300) { const q = clamp(age / 520); pop = 1 + 0.4 * Math.sin(Math.PI * q) * (1 - 0.35 * q); }
      const op = x.reached ? 1 : x.next ? (0.75 + 0.25 * pa).toFixed(2) : 0.72;
      labels += `<span class="dwa-lbl${x.current ? " is-cur" : ""}${String(x.label).length > 3 ? " is-long" : ""}${vis > 5 ? " is-tight" : ""}" style="left:${f(106 + (j - first - (vis - 1) / 2) * step)}px;transform:scale(${pop.toFixed(3)});opacity:${op}">${esc(x.label)}</span>`;
    }

    const head = s.current ? esc(s.current.label) + " off" : "Unlock " + esc(s.tiers[0].label) + " off";
    const foot = s.next
      ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span style="font-size:11px;line-height:1.4">bigger at <b>${esc(s.next.label)}</b></span>`
      : `<span class="dwa-max">On fire! Best price</span><span style="font-size:10px;line-height:1.5">best price unlocked</span>`;

    return `<div class="dwa-card dwa-clear">${layer(`<defs>${DEFS}</defs><g class="dwa-land"><rect x="-40" y="-190" width="292" height="500" fill="#26262C"/>
<ellipse cx="30" cy="20" rx="110" ry="70" fill="url(#dwa-iw-flame-cl)"/><ellipse cx="190" cy="120" rx="90" ry="80" fill="url(#dwa-iw-flame-cl)"/><ellipse cx="40" cy="220" rx="120" ry="60" fill="url(#dwa-iw-flame-cl)"/><g class="dwa-bg"><path d="M-40 158 C-4 150 40 154 106 152 C170 150 214 156 252 151 V310 H-40 Z" fill="#1A191E"/><path d="M4 163 h9 M30 168 h6 M176 166 h10 M204 161 h6 M148 171 h5 M60 172 h5" stroke="#D8382A" stroke-width="2.4" stroke-linecap="round" opacity=".7"/></g>
<g filter="url(#dwa-iw-flame-cc)">${icon(s, k, p, no, false)}</g><rect x="-36" y="-100" width="284" height="384" filter="url(#dwa-iw-flame-cg)" style="mix-blend-mode:multiply"/></g>`)}
<div class="dwa-confetti">${confettiAt(s, k, 10, 224, 60, 55, [ACC, "#FFC93C", INK, "#7FC8F8", "#F0508A"])}</div>
<div class="dwa-head">
  <div style="display:flex;flex-direction:column"><span class="dwa-now${s.current ? "" : " is-zero"}" style="transform:scale(${headScale})">${head}</span><span class="dwa-sub">Bigger flame per tier</span></div>
  <span class="dwa-x" data-dwa-close><svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5"/></svg></span>
</div>
<div class="dwa-stage">
  <svg width="212" height="206" viewBox="0 0 212 206" aria-hidden="true">${rays}</svg>
  ${labels}
</div>
<div class="dwa-foot" style="opacity:${footA.toFixed(3)};transform:translateY(${(6 * (1 - out3(footA))).toFixed(1)}px)">${foot}</div>
</div>`;
  }

  // Closed state: the icon alone with a dark chalk outline and the current label under it.
  function mini(s, k) {
    const { f, clamp, out3, esc } = k;
    const b = s.burst, age = b ? b.age : 1e9;
    const p = grow(s);
    const on = !!(b && age < 1300);
    const q = clamp(age / 520);
    const pop = on ? (1 + 0.4 * Math.sin(Math.PI * q) * (1 - 0.35 * q)) * 0.5 + 0.5 : 1;
    const headScale = (b && age < 520 ? 1 + 0.18 * Math.sin(Math.PI * (age / 520)) : 1).toFixed(3);
    let rays = "";
    if (on) {
      const cols = [ACC, "#E8B04A", "#F0A8B8"];
      for (let j = 0; j < 10; j++) {
        const pr = clamp((age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    return `<span class="dwa-mbadge" style="transform:scale(${pop.toFixed(3)})">
<svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true">
  <g transform="translate(38 34) scale(0.37) translate(-106 -88)"><defs>${MDEFS}</defs><g filter="url(#dwa-iw-flame-mo)"><g filter="url(#dwa-iw-flame-mc)">${icon(s, k, p, 0, true)}</g></g></g>
  ${rays}
</svg>
<span class="dwa-mconf">${confettiAt(s, k, 14, 48, 20, 26, [ACC, "#E8B04A", "#F0A8B8", "#7FB3C8"])}</span>
<span class="dwa-mlbl" style="transform:translateX(-50%) scale(${headScale})">${esc(s.current ? s.current.label : "0%")} off</span>
</span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "iw-flame",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=DM+Sans:wght@500;700&display=swap",
      base: 0,
      span: SPAN,
      minGap: SPAN / 7,
      idleMs: 120,
      render,
      mini,
      pill: () => ({ fill: ACC, text: INK }),
    });
  }

  window.DiscountWidgets.register("iw-flame", { mount });
})();
