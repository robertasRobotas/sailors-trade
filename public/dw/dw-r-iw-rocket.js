/*
  Renderer: iw-rocket ("Rocket" icon widget).
  A chalky red rocket on a rounded panel climbs a curved path from the bottom
  left to the top right as the cart grows, leaving a dotted trail. Its flame
  grows and flickers, the sand-coloured sky turns to night and stars come out
  tier by tier. The tier labels sit in a row under the panel (the current one
  in a blue pill). Sparks pop at a new tier and confetti falls at the top one.
  The mini badge is the same rocket, trail and cloud, scaled down with a dark
  outline.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const NAME = "iw-rocket";
  const INK = "#23243A";
  const ACC = "#2346C8";
  const BG = "#FBF4E4";
  const CREAM = "#F3E6C8";
  const FR = "'Fraunces',Georgia,serif";
  const ID = "dwa-" + NAME + "-";
  const TXT = { sub: "Higher per tier", next: "higher at", max: "Lift off! Best price" };
  const RAYS = [ACC, "#FFC93C", INK];
  const MINI_COLS = [ACC, "#E8B04A", "#F0A8B8", "#7FB3C8"];
  const CONF_COLS = [ACC, "#FFC93C", INK, "#7FC8F8", "#F0508A"];
  const STAR = "M0 -6 L1.6 -1.6 L6 0 L1.6 1.6 L0 6 L-1.6 1.6 L-6 0 L-1.6 -1.6 Z";
  const STARS = [[40, 30], [80, 22], [168, 96], [182, 24], [30, 90], [140, 128]];
  const PCT = (c, w1, w2) => `<ellipse cx="-6.5" cy="-6" rx="3.9" ry="4.3" fill="none" stroke="${c}" stroke-width="${w1}"/><ellipse cx="6.5" cy="6.2" rx="3.9" ry="4.3" fill="none" stroke="${c}" stroke-width="${w1}"/><path d="M8 -10.5 Q1 0 -8 10.5" fill="none" stroke="${c}" stroke-width="${w2}" stroke-linecap="round"/>`;

  const CSS = `
.dwa-${NAME} .dwa-card{position:relative;box-sizing:border-box;width:240px;padding:12px 14px 12px;display:flex;flex-direction:column;gap:4px;border-radius:24px;box-shadow:0 2px 0 rgba(75,69,53,.06),0 22px 44px rgba(75,69,53,.16);color:${BG};font-family:'DM Sans',system-ui,sans-serif;font-size:14px;font-weight:500;line-height:normal;text-align:left}
.dwa-${NAME} .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-${NAME} .dwa-confetti span{position:absolute}
.dwa-${NAME} .dwa-head{position:relative;z-index:2;display:flex;align-items:flex-start;justify-content:space-between;padding:2px 2px 0}
.dwa-${NAME} .dwa-now{font-family:${FR};font-weight:700;line-height:1.08;transform-origin:left center;white-space:nowrap}
.dwa-${NAME} .dwa-sub{margin-top:3px;font-size:10px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;opacity:.75}
.dwa-${NAME} .dwa-x{width:26px;height:26px;margin:-2px -2px 0 0;display:flex;align-items:center;justify-content:center;flex:none}
.dwa-${NAME} .dwa-x:hover{opacity:.7}
.dwa-${NAME} .dwa-stage{position:relative;width:212px;height:206px}
.dwa-${NAME} .dwa-stage>svg{position:absolute;left:0;top:0;overflow:visible}
/* Background off: the land is cut to the drawing's own box, not the card. */
[data-dw-root][data-nobg] .dwa-${NAME} .dwa-land{clip-path:url(#dwa-${NAME}-land)}
/* Text on the painted card; without it, dark. */
.dwa-${NAME} :is(.dwa-lbl,.dwa-foot){color:${INK}}
.dwa-${NAME} .dwa-foot :is(b,.dwa-max){color:#1A3299}
[data-dw-root][data-nobg] .dwa-${NAME} :is(.dwa-card,.dwa-lbl:not(.is-cur),.dwa-foot){color:${INK}}
[data-dw-root][data-nobg] .dwa-${NAME} .dwa-foot :is(b,.dwa-max){color:${ACC}}
.dwa-${NAME} .dwa-off{display:none}
[data-dw-root][data-nobg] .dwa-${NAME} .dwa-off{display:inline}
.dwa-${NAME} .dwa-lbl{position:absolute;top:180px;min-width:30px;box-sizing:border-box;padding:0 2px;border-radius:9px;text-align:center;white-space:nowrap;font-family:${FR};font-weight:700;font-size:12px;line-height:18px}
.dwa-${NAME} .dwa-lbl.is-long{font-size:10.5px}
.dwa-${NAME} .dwa-lbl.is-tight{font-size:11px;min-width:27px;padding:0 1px}
.dwa-${NAME} .dwa-lbl.is-tight.is-long{font-size:9.5px}
.dwa-${NAME} .dwa-lbl.is-cur{color:${BG};background:${ACC}}
.dwa-${NAME} .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center;padding:0 2px}
.dwa-${NAME} .dwa-big{font-family:${FR};font-weight:700;font-size:19px;line-height:1.05;font-variant-numeric:tabular-nums}
.dwa-${NAME} .dwa-max{font-family:${FR};font-weight:700;font-size:16px;line-height:1.1}
.dwa-${NAME} .dwa-mbadge{position:relative;width:84px;height:84px;flex:none}
.dwa-${NAME} .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-${NAME} .dwa-mconf{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none}
.dwa-${NAME} .dwa-mconf span{position:absolute}
.dwa-${NAME} .dwa-mlbl{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:${ACC};color:${BG};text-align:center;white-space:nowrap;font-family:${FR};font-weight:700;font-size:13px;line-height:15px;box-shadow:0 0 0 2px ${BG}}
`;

  // Chalk and grain filters for the card.
  const DEFS = `<defs><clipPath id="${ID}land"><rect x="6" y="2" width="200" height="166" rx="30"/></clipPath><radialGradient id="${ID}cl"><stop offset="0" stop-color="#FFF" stop-opacity=".16"/><stop offset="1" stop-color="#FFF" stop-opacity="0"/></radialGradient><filter id="${ID}cc" filterUnits="userSpaceOnUse" x="-10" y="-20" width="232" height="200"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.1 1.4" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in" result="s"/><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="4" result="w"/><feDisplacementMap in="s" in2="w" scale="2.6"/></filter><filter id="${ID}cg" filterUnits="userSpaceOnUse" x="-36" y="-100" width="284" height="384"><feTurbulence type="fractalNoise" baseFrequency="1.0" numOctaves="3" seed="11"/><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.6 -0.3"/></filter></defs>`;
  // Chalk and dark-outline filters for the mini badge.
  const MDEFS = `<defs><filter id="${ID}mc" filterUnits="userSpaceOnUse" x="-10" y="-20" width="232" height="220"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.1 1.4" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter><filter id="${ID}mo" filterUnits="userSpaceOnUse" x="-20" y="-30" width="252" height="240"><feGaussianBlur in="SourceAlpha" stdDeviation="2.6" result="bl"/><feColorMatrix in="bl" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 16 -2.2" result="d"/><feFlood flood-color="${INK}"/><feComposite in2="d" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;

  // Progress: every tier is one equal step, eased inside the step.
  function prog(s, k) {
    const n = s.tiers.length, b = s.burst, age = b ? b.age : 1e9;
    const sm = (v) => { const c = k.clamp(v); return c * c * (3 - 2 * c); };
    const P = (j) => { const a = j ? s.tiers[j - 1].threshold : 0, th = s.tiers[j].threshold; return k.clamp((s.shown - a) / (th - a || 1)); };
    let sum = 0, nxI = -1;
    for (let j = 0; j < n; j++) { const q = P(j); sum += sm(q); if (nxI < 0 && q < 1) nxI = j; }
    const done = nxI < 0;
    const bursting = (i) => !!(b && b.index === i && age < 1300);
    return {
      n, P, sm, age, done, bursting,
      p: sum / n,
      nq: done ? 1 : (nxI + 1) / n,
      no: done ? 0 : 0.45 + 0.45 * (0.5 + 0.5 * Math.sin(s.t * 0.004)),
      // How many of the design's 7 steps are lit (for extras like stars).
      lit: Math.floor(((n - (done ? 0 : n - nxI)) / n) * 7 + 1e-6),
      pa: b ? k.clamp((age - 260) / 520) : 1,
      popOf: (i) => { if (!bursting(i)) return 1; const q = k.clamp(age / 520); return 1 + 0.4 * Math.sin(Math.PI * q) * (1 - 0.35 * q); },
      headScale: (b && age < 520 ? 1 + 0.18 * Math.sin(Math.PI * (age / 520)) : 1).toFixed(3),
    };
  }

  // The drawing, in panel coordinates. Returns the panel background and the chalk layer.
  function art(s, k, G, mini) {
    const { f } = k;
    const t = s.t, p = G.p, lr = (a, c, q) => a + (c - a) * q;
    const pos = (q) => [lr(50, 150, q), lr(132, 46, q) - Math.sin(q * Math.PI) * 12];
    const at = pos(p);
    let tr = "";
    if (p > 0.02) {
      for (let i = 0; i <= 12; i++) { const a = pos((p * i) / 12); tr += (i ? " L" : "M") + f(a[0] - 10) + " " + f(a[1] + 10); }
    }
    const fl = 26 + lr(8, 26, p) * (1 + 0.12 * Math.sin(t * 0.03));
    let fg = `<path d="${tr}" fill="none" stroke="#F6B92B" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 9"/>`;
    if (!mini) {
      STARS.forEach((q, i) => {
        if (G.lit > i) fg += `<path transform="translate(${q[0]} ${q[1]}) scale(${(0.6 + 0.4 * Math.sin(t * 0.005 + i)).toFixed(2)})" d="${STAR}" fill="#F6B92B"/>`;
      });
    }
    fg += `<g transform="translate(${f(at[0])} ${f(at[1])}) rotate(45)"><path d="M-6 26 Q0 ${f(fl)} 6 26 Z" fill="#F6B92B"/><path d="M-3 26 Q0 ${f(26 + (fl - 26) * 0.6)} 3 26 Z" fill="#EE7A2E"/><path d="M-11 10 L-22 26 L-10 22 Z M11 10 L22 26 L10 22 Z" fill="#2346C8"/><path d="M0 -34 C14 -20 13 6 10 24 L-10 24 C-13 6 -14 -20 0 -34 Z" fill="#D8382A"/><circle cx="0" cy="-4" r="8" fill="${CREAM}"/><g transform="translate(0 -4) scale(0.5)">${PCT("#2346C8", "3.4", "3.6")}</g></g><path d="M10 160 Q30 140 52 156 Q70 138 92 158 Q112 144 130 160 Z" fill="#B9C6EE"/>`;
    return { bg: `<rect x="6" y="2" width="200" height="166" fill="#EBD6AA"/><rect x="6" y="2" width="200" height="166" fill="#1E2350" opacity="${lr(0, 0.94, G.sm(p)).toFixed(3)}"/>`, fg };
  }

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

  function render(s, k) {
    const { f, clamp, out3, esc } = k;
    const G = prog(s, k), n = G.n, age = G.age, b = s.burst;
    const A = art(s, k, G, false);
    const footA = b ? clamp((age - 120) / 480) : 1;

    // Label row: up to 7 slots; with more tiers, a window around the current one.
    const show = Math.min(n, 7), from = Math.max(0, Math.min(n - show, s.index - 2));
    let labels = "", rays = "";
    for (let j = from; j < from + show; j++) {
      const x = s.tiers[j], lx = show > 1 ? 22 + (168 * (j - from)) / (show - 1) : 106;
      let st = `left:${f(lx)}px;transform:translateX(-50%) scale(${G.popOf(j).toFixed(3)})`;
      if (!x.reached) st += `;opacity:${x.next ? (0.75 + 0.25 * G.pa).toFixed(2) : 0.72}`;
      labels += `<span class="dwa-lbl${x.current ? " is-cur" : ""}${String(x.label).length > 3 ? " is-long" : ""}${show > 5 ? " is-tight" : ""}" style="${st}">${esc(x.label)}</span>`;
      if (G.bursting(j)) {
        for (let i = 0; i < 8; i++) {
          const pr = clamp((age - (i % 2) * 40) / 560), a = (i / 8) * Math.PI * 2 + 0.3, d0 = 14 + 12 * out3(pr), L = 6 * (1 - pr) + 1.5;
          rays += `<path d="M${f(106 + Math.cos(a) * d0)} ${f(84 + Math.sin(a) * d0)} L${f(106 + Math.cos(a) * (d0 + L))} ${f(84 + Math.sin(a) * (d0 + L))}" stroke="${RAYS[i % 3]}" stroke-width="2" stroke-linecap="round" fill="none" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(3)}"/>`;
        }
      }
    }

    const head = s.current ? `${esc(s.current.label)} off` : `Unlock ${esc(s.tiers[0].label)} off`;
    const foot = s.next
      ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span style="font-size:11px;line-height:1.4">${TXT.next} <b>${esc(s.next.label)}</b></span>`
      : `<span class="dwa-max">${TXT.max}</span><span style="font-size:10px;line-height:1.5">best price unlocked</span>`;

    return `<div class="dwa-card dwa-clear">${layer(`${DEFS}<g class="dwa-land"><rect x="-40" y="-190" width="292" height="500" fill="#4656AE"/>
<ellipse cx="30" cy="20" rx="110" ry="70" fill="url(#${ID}cl)"/><ellipse cx="190" cy="120" rx="90" ry="80" fill="url(#${ID}cl)"/><ellipse cx="40" cy="220" rx="120" ry="60" fill="url(#${ID}cl)"/><rect x="-40" y="-190" width="292" height="500" fill="#1B2050" opacity="${(0.94 * G.sm(G.p)).toFixed(3)}"/><g class="dwa-off">${A.bg}</g>
<g filter="url(#${ID}cc)">${A.fg}</g><g class="dwa-bg"><path d="M-40 166 C-34 144 -14 142 -4 154 C6 146 14 150 20 156 H124 C132 146 152 144 162 156 C172 142 194 142 202 154 C214 140 238 142 252 160 V310 H-40 Z" fill="#B9C6EE"/><path d="M-40 206 C-24 194 -4 196 8 206 C26 194 50 196 62 207 C84 198 104 200 116 209 C140 198 166 198 178 208 C200 198 228 198 252 206 V310 H-40 Z" fill="#CDD7F5"/></g><rect x="-36" y="-100" width="284" height="384" filter="url(#${ID}cg)" style="mix-blend-mode:multiply"/></g>`)}
<div class="dwa-confetti">${confettiAt(s, k, 10, 224, 60, 55, CONF_COLS)}</div>
<div class="dwa-head">
  <div style="display:flex;flex-direction:column"><span class="dwa-now" style="font-size:${s.current ? 30 : 18.6}px;transform:scale(${G.headScale})">${head}</span><span class="dwa-sub">${TXT.sub}</span></div>
  <span class="dwa-x" data-dwa-close><svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5"/></svg></span>
</div>
<div class="dwa-stage">
  <svg width="212" height="206" viewBox="0 0 212 206" aria-hidden="true">${rays}</svg>
  ${labels}
</div>
<div class="dwa-foot" style="opacity:${footA.toFixed(3)};transform:translateY(${(6 * (1 - out3(footA))).toFixed(1)}px)">${foot}</div>
</div>`;
  }

  // Closed state: the drawing without its panel, outlined, with the current label under it.
  function mini(s, k) {
    const { f, clamp, out3, esc } = k;
    const G = prog(s, k), age = G.age;
    const A = art(s, k, G, true);
    const on = !!s.current && G.bursting(s.index);
    let rays = "";
    if (on) {
      for (let j = 0; j < 10; j++) {
        const pr = clamp((age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${[ACC, "#E8B04A", "#F0A8B8"][j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    const pop = on ? G.popOf(s.index) * 0.5 + 0.5 : 1;
    return `<span class="dwa-mbadge" style="transform:scale(${pop.toFixed(3)})">
<svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true"><g transform="translate(38 34) scale(0.37) translate(-106 -88)">${MDEFS}<g filter="url(#${ID}mo)"><g filter="url(#${ID}mc)">${A.fg}</g></g></g>${rays}</svg>
<span class="dwa-mconf">${confettiAt(s, k, 14, 48, 20, 26, MINI_COLS)}</span>
<span class="dwa-mlbl" style="transform:translateX(-50%) scale(${G.headScale})">${esc(s.current ? s.current.label : "0%")} off</span>
</span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: NAME,
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=DM+Sans:wght@500;700&display=swap",
      base: 0,
      span: 168,
      minGap: 28,
      idleMs: 120,
      render,
      mini,
      pill: () => ({ fill: ACC, text: INK }),
    });
  }

  window.DiscountWidgets.register(NAME, { mount });
})();
