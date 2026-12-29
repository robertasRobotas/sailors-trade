/*
  Renderer: iw-rope ("Tightrope walker" icon widget).
  A black stick figure with a balance pole walks a sagging rope from left to
  right as the cart grows, towards a red flag at the far end. Tiers are dots on
  the rope with their labels underneath; the current one is a red pill. The
  walker wobbles all the time and hops when the top tier is reached.
  The mini badge is the same rope, walker and flag, drawn bolder.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#23243A";
  const BLK = "#141414";
  const ACC = "#D8382A";
  const BG = "#FBF4E4";
  const SW = 240, X0 = 12, X1 = 218;
  const FR = "'Fraunces',Georgia,serif";

  const CSS = `
.dwa-iw-rope .dwa-card{position:relative;box-sizing:border-box;width:268px;padding:12px 14px 12px;display:flex;flex-direction:column;gap:4px;border-radius:24px;box-shadow:0 2px 0 rgba(75,69,53,.06),0 22px 44px rgba(75,69,53,.16);color:${INK};font-family:'DM Sans',system-ui,sans-serif}
.dwa-iw-rope .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-iw-rope .dwa-confetti span{position:absolute}
.dwa-iw-rope .dwa-head{position:relative;z-index:2;display:flex;align-items:flex-start;justify-content:space-between;padding:2px 2px 0}
.dwa-iw-rope .dwa-now{font-family:${FR};font-weight:700;font-size:30px;line-height:1.08;transform-origin:left center;white-space:nowrap}
.dwa-iw-rope .dwa-now.is-zero{font-size:18.6px}
.dwa-iw-rope .dwa-sub{margin-top:3px;font-size:10px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;opacity:.75}
.dwa-iw-rope .dwa-x{width:26px;height:26px;margin:-2px -2px 0 0;display:flex;align-items:center;justify-content:center;flex:none}
.dwa-iw-rope .dwa-x:hover{opacity:.7}
.dwa-iw-rope .dwa-stage{position:relative;width:${SW}px;height:120px}
.dwa-iw-rope .dwa-stage>svg{position:absolute;left:0;top:0;overflow:visible}
/* Background off: the land is cut to the drawing's own box, not the card. */
[data-dw-root][data-nobg] .dwa-iw-rope .dwa-land{clip-path:url(#dwa-iw-rope-land)}
/* Text on the painted card; without it, dark. */
.dwa-iw-rope .dwa-foot :is(b,.dwa-max){color:#A3200F}
[data-dw-root][data-nobg] .dwa-iw-rope :is(.dwa-card,.dwa-lbl:not(.is-cur),.dwa-foot){color:${INK}}
[data-dw-root][data-nobg] .dwa-iw-rope .dwa-foot :is(b,.dwa-max){color:${ACC}}
.dwa-iw-rope .dwa-lbl{position:absolute;top:98px;min-width:30px;padding:0 3px;box-sizing:border-box;text-align:center;white-space:nowrap;font-family:${FR};font-weight:700;font-size:12px;line-height:18px;border-radius:9px;transform-origin:center}
.dwa-iw-rope .dwa-lbl.is-sm{font-size:10px;min-width:22px;padding:0 2px}
.dwa-iw-rope .dwa-lbl.is-cur{color:${BG};background:${ACC}}
.dwa-iw-rope .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center;padding:0 2px}
.dwa-iw-rope .dwa-big{font-family:${FR};font-weight:700;font-size:19px;line-height:1.05;font-variant-numeric:tabular-nums}
.dwa-iw-rope .dwa-max{font-family:${FR};font-weight:700;font-size:16px;line-height:1.1}
.dwa-iw-rope .dwa-mbadge{position:relative;width:150px;height:84px;flex:none}
.dwa-iw-rope .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-iw-rope .dwa-mconf{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none}
.dwa-iw-rope .dwa-mconf span{position:absolute}
.dwa-iw-rope .dwa-mlbl{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:${ACC};color:${BG};text-align:center;white-space:nowrap;font-family:${FR};font-weight:700;font-size:13px;line-height:15px;box-shadow:0 0 0 2px ${BG}}
`;

  // The scene is painted to the card's edges and 22px past them, in stage units; it
  // hangs from the card's bottom edge. .dwa-bg parts go when the background is off.
  const layer = (art) => `<svg class="dwa-fill" viewBox="-36 -222 312 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${art}</svg>`;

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

  // Walker position: eased (smoothstep) between tier marks, like the design.
  function posOf(s) {
    const n = s.tiers.length;
    let a0 = 0, p0 = s.y(0);
    for (let i = 0; i < n; i++) {
      const a1 = s.tiers[i].threshold, p1 = s.tiers[i].y;
      if (s.shown < a1) {
        const c = Math.max(0, Math.min(1, (s.shown - a0) / (a1 - a0 || 1)));
        return p0 + (p1 - p0) * c * c * (3 - 2 * c);
      }
      a0 = a1;
      p0 = p1;
    }
    return p0;
  }

  let lastShown = null, moveUntil = 0;

  const STRIDE = 6.8; // how far a foot swings each way

  // Rope, flag and walker for a stage `w` px wide (card: 240, mini: 312).
  // `size` is the walker's scale.
  function scene(s, k, w, inset, size) {
    const { f, clamp } = k;
    const t = s.t, sc = w / SW, done = s.maxed;
    if (s.shown !== lastShown) { lastShown = s.shown; moveUntil = t + 160; }
    const mv = t < moveUntil ? 1 : 0;
    const lr = (a, c, q) => a + (c - a) * q;
    const x = posOf(s) * sc;
    const sag = 3 + 8 * Math.sin(Math.PI * clamp(x / w)), y = 78 + sag;
    const ry = (q) => (q <= x ? lr(75, y, q / (x || 1)) : lr(y, 75, (q - x) / (w - x || 1)));
    const wob = Math.sin(t * 0.0031) * 4 + Math.sin(t * 0.0073) * 2.5 * (0.5 + mv);
    // A step covers as much rope as the feet swing, so they don't slide.
    const ph = (x * Math.PI) / (2 * STRIDE * size), fx = Math.sin(ph) * STRIDE, kn = Math.cos(ph) * 2;
    const hop = done ? -Math.abs(Math.sin(t * 0.006)) * 4 : 0;
    return {
      sc, ry,
      rd: `M0 75 L${f(x)} ${f(y)} L${w} 75`,
      x: f(x), y: f(y + hop),
      ln: f(wob * 0.35),
      pr: f(done ? Math.sin(t * 0.006) * 9 : wob * 1.6),
      ex: w - inset, ey: f(ry(w - inset)),
      lg: `M${f(fx)} 0 L${f(fx * 0.3 + kn)} -10 L0 -19 L${f(-fx * 0.3 - kn)} -10 L${f(-fx)} 0`,
      fd: `M0 -26 Q7 ${f(-25 + Math.sin(t * 0.006) * 1.5)} 13 -21 Q7 ${f(-18 + Math.sin(t * 0.006 + 1) * 1.5)} 0 -16 Z`,
    };
  }
  const walker = (W, scale) => `<g transform="translate(${W.x} ${W.y}) rotate(${W.ln}) scale(${scale})"><path d="${W.lg}" fill="none" stroke="${BLK}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 -19 L0 -33" stroke="${BLK}" stroke-width="6" stroke-linecap="round"/><circle cx="0" cy="-41" r="4.4" fill="${BLK}"/><g transform="translate(0 -27) rotate(${W.pr})"><path d="M-6 -4 L-7 0 M6 -4 L7 0" stroke="${BLK}" stroke-width="2.6" stroke-linecap="round"/><path d="M-28 2 Q0 -2 28 2" fill="none" stroke="${BLK}" stroke-width="1.7" stroke-linecap="round"/></g></g>`;
  const flag = (W, scale) => `<g transform="translate(${W.ex} ${W.ey})${scale ? ` scale(${scale})` : ""}"><path d="M0 0 V-26" stroke="${BLK}" stroke-width="1.6" stroke-linecap="round"/><path d="${W.fd}" fill="${ACC}"/></g>`;

  // Morning sky, rooftops far below and the rope's ends up to the card's edges.
  const SCENE = layer(`<g class="dwa-bg"><defs><linearGradient id="dwaRopeSky" gradientUnits="userSpaceOnUse" x1="0" y1="-56" x2="0" y2="100"><stop offset="0" stop-color="#A9D5EF"/><stop offset="0.65" stop-color="#DCEEF2"/><stop offset="1" stop-color="#FCE9C9"/></linearGradient></defs><rect class="dwa-bg" x="-40" y="-190" width="328" height="470" fill="url(#dwaRopeSky)"/><circle cx="196" cy="58" r="17" fill="#FFF3CF"/><path transform="translate(60 12) scale(0.75)" d="M0 0 C-10 0 -12 -12 0 -13 C2 -24 20 -25 24 -15 C34 -20 44 -10 38 0 Z" fill="#FFF" fill-opacity=".85"/><path transform="translate(150 22) scale(0.6)" d="M0 0 C-10 0 -12 -12 0 -13 C2 -24 20 -25 24 -15 C34 -20 44 -10 38 0 Z" fill="#FFF" fill-opacity=".85"/><path transform="translate(-26 42) scale(0.7)" d="M0 0 C-10 0 -12 -12 0 -13 C2 -24 20 -25 24 -15 C34 -20 44 -10 38 0 Z" fill="#FFF" fill-opacity=".85"/><path transform="translate(232 24) scale(0.8)" d="M0 0 C-10 0 -12 -12 0 -13 C2 -24 20 -25 24 -15 C34 -20 44 -10 38 0 Z" fill="#FFF" fill-opacity=".85"/><path d="M-40 100 H-22 V92 H-4 V104 H14 V88 L25 80 L36 88 V102 H58 V94 H78 V106 H98 V90 H116 V102 H134 L146 92 L158 102 V96 H178 V106 H196 V88 H214 V100 H232 V92 H254 V102 H282 V210 H-40 Z" fill="#BCD4E3"/><path d="M-40 124 H-14 V119 H18 V127 H70 V121 H112 V128 H160 V120 H204 V126 H240 V119 H282 V210 H-40 Z" fill="#CFE1EA"/><path d="M-40 75 H0 M240 75 H282" stroke="${BLK}" stroke-width="1.5"/></g>`);

  const popOf = (s, k, i) => {
    const b = s.burst;
    if (b && b.index === i && b.age < 1300) { const p = k.clamp(b.age / 520); return 1 + 0.4 * Math.sin(Math.PI * p) * (1 - 0.35 * p); }
    return 1;
  };
  const headScale = (s) => (s.burst && s.burst.age < 520 ? 1 + 0.18 * Math.sin(Math.PI * (s.burst.age / 520)) : 1).toFixed(3);

  function render(s, k) {
    const { f, clamp, out3, esc } = k;
    const t = s.t;
    const b = s.burst, age = b ? b.age : 1e9;
    const pa = b ? clamp((age - 260) / 520) : 1;
    const footA = b ? clamp((age - 120) / 480) : 1;
    const qPu = 0.5 + 0.5 * Math.sin(t * 0.004);
    const W = scene(s, k, SW, 2, 1.15);

    let dots = "", rays = "", labels = "";
    const sm = s.tiers.length > 5 ? " is-sm" : "";
    s.tiers.forEach((x, i) => {
      const tx = x.y;
      dots += `<circle cx="${f(tx)}" cy="${f(W.ry(tx))}" r="${x.next ? f(2.6 + 1.2 * qPu) : 2.4}" fill="${x.reached ? BLK : BG}" stroke="${BLK}" stroke-width="1.2" opacity="${x.reached || x.next ? 1 : 0.45}"/>`;
      if (b && b.index === i && age < 1300) {
        const cols = [ACC, "#FFC93C", INK];
        for (let j = 0; j < 8; j++) {
          const pr = clamp((age - (j % 2) * 40) / 560), a = (j / 8) * Math.PI * 2 + 0.3, d0 = 14 + 12 * out3(pr), L = 6 * (1 - pr) + 1.5;
          rays += `<path d="M${f(tx + Math.cos(a) * d0)} ${f(70 + Math.sin(a) * d0)} L${f(tx + Math.cos(a) * (d0 + L))} ${f(70 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" fill="none" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(3)}"/>`;
        }
      }
      const op = x.reached ? "" : `;opacity:${x.next ? (0.75 + 0.25 * pa).toFixed(2) : 0.72}`;
      labels += `<span class="dwa-lbl${sm}${x.current ? " is-cur" : ""}" style="left:${f(tx)}px;transform:translateX(-50%) scale(${popOf(s, k, i).toFixed(3)})${op}">${esc(x.label)}</span>`;
    });

    const headText = s.current ? `${s.current.label} off` : `Unlock ${s.tiers[0].label} off`;
    const foot = s.next
      ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span style="font-size:11px;line-height:1.4">one step closer at <b>${esc(s.next.label)}</b></span>`
      : `<span class="dwa-max">Made it across! Best price</span><span style="font-size:10px;line-height:1.5">best price unlocked</span>`;

    return `<div class="dwa-card dwa-clear">${SCENE}
<div class="dwa-confetti">${confettiAt(s, k, 10, 248, 40, 60, [ACC, "#FFC93C", INK, "#7FC8F8", "#F0508A"])}</div>
<div class="dwa-head">
  <div style="display:flex;flex-direction:column"><span class="dwa-now${s.current ? "" : " is-zero"}" style="transform:scale(${headScale(s)})">${esc(headText)}</span><span class="dwa-sub">Closer per tier</span></div>
  <span class="dwa-x" data-dwa-close><svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5"/></svg></span>
</div>
<div class="dwa-stage">
  <svg width="${SW}" height="120" viewBox="0 0 ${SW} 120" aria-hidden="true">
    <defs><clipPath id="dwa-iw-rope-rc"><rect x="-12" y="0" width="${SW + 24}" height="120"/></clipPath></defs>
    <g clip-path="url(#dwa-iw-rope-rc)">
      <path d="${W.rd}" fill="none" stroke="${BLK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      ${dots}
      ${flag(W)}
      ${walker(W, 1.15)}
    </g>
    ${rays}
  </svg>
  ${labels}
</div>
<div class="dwa-foot" style="opacity:${footA.toFixed(3)};transform:translateY(${(6 * (1 - out3(footA))).toFixed(1)}px)">${foot}</div>
</div>`;
  }

  // Closed state: the rope, walker and flag drawn bolder, current label under it.
  function mini(s, k) {
    const { f, clamp, out3, esc } = k;
    const b = s.burst, age = b ? b.age : 1e9;
    const W = scene(s, k, 312, 6, 2.1);
    const bursting = !!(b && s.current && b.index === s.index && age < 1300);
    let rays = "";
    if (bursting) {
      const cols = [ACC, "#E8B04A", "#F0A8B8"];
      for (let j = 0; j < 10; j++) {
        const pr = clamp((age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    const pop = bursting ? popOf(s, k, s.index) * 0.5 + 0.5 : 1;
    return `<span class="dwa-mbadge" style="transform:scale(${pop.toFixed(3)})">
<svg width="150" height="84" viewBox="-29.86 0 135.7 76" aria-hidden="true">
  <g transform="translate(38 22) scale(0.42) translate(-156 0)">
    <path d="${W.rd}" fill="none" stroke="${BLK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    ${flag(W, 1.7)}
    ${walker(W, 2.1)}
  </g>
  ${rays}
</svg>
<span class="dwa-mconf">${confettiAt(s, k, 47, 48, 20, 26, [ACC, "#E8B04A", "#F0A8B8", "#7FB3C8"])}</span>
<span class="dwa-mlbl" style="transform:translateX(-50%) scale(${headScale(s)})">${esc(s.current ? s.current.label : "0%")} off</span>
</span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "iw-rope",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=DM+Sans:wght@500;700&display=swap",
      base: X0,
      span: X1 - X0,
      minGap: 28,
      step: window.DiscountWidgets.art.pace(6000), // a calm walk
      idleMs: 120,
      render,
      mini,
      pill: () => ({ fill: ACC, text: INK }),
    });
  }

  window.DiscountWidgets.register("iw-rope", { mount });
})();
