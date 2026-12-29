/*
  Renderer: iw-climb ("Rope climber" icon widget).
  A black stick figure climbs a white rope on a tall red panel as the cart
  grows, towards the dark hole at the top. Tiers are knots on the rope with
  their labels beside them; the current one is a black pill. The climber sways
  all the time, and more once the top tier is reached.
  The mini badge is the same rope and climber in black, without the panel.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#23243A";
  const BLK = "#141414";
  const BG = "#FBF4E4";
  const CRM = "#F6F1E4";
  const Y0 = 160, Y1 = 30;
  const FR = "'Fraunces',Georgia,serif";

  const CSS = `
.dwa-iw-climb .dwa-card{position:relative;box-sizing:border-box;width:180px;padding:12px 14px 12px;display:flex;flex-direction:column;gap:4px;border-radius:24px;box-shadow:0 2px 0 rgba(75,69,53,.06),0 22px 44px rgba(75,69,53,.16);color:${INK};font-family:'DM Sans',system-ui,sans-serif}
.dwa-iw-climb .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-iw-climb .dwa-confetti span{position:absolute}
.dwa-iw-climb .dwa-head{position:relative;z-index:2;display:flex;align-items:flex-start;justify-content:space-between;padding:2px 2px 0}
.dwa-iw-climb .dwa-now{font-family:${FR};font-weight:700;font-size:30px;line-height:1.08;transform-origin:left center;white-space:nowrap}
.dwa-iw-climb .dwa-sub{margin-top:3px;font-size:10px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;opacity:.75;white-space:nowrap}
.dwa-iw-climb .dwa-x{width:26px;height:26px;margin:-2px -2px 0 0;display:flex;align-items:center;justify-content:center;flex:none}
.dwa-iw-climb .dwa-x:hover{opacity:.7}
.dwa-iw-climb .dwa-stage{position:relative;width:152px;height:206px}
.dwa-iw-climb .dwa-stage>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-iw-climb .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center;padding:0 2px}
.dwa-iw-climb .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-iw-climb .dwa-mconf{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none}
.dwa-iw-climb .dwa-mconf span{position:absolute}
.dwa-iw-climb .dwa-now.is-zero{font-size:15px}
.dwa-iw-climb .dwa-now.is-long{font-size:25px;line-height:1.3}
/* Background off: the land is cut to the drawing's own box, not the card. */
[data-dw-root][data-nobg] .dwa-iw-climb .dwa-land{clip-path:url(#dwa-iw-climb-land)}
/* Text on the painted card; without it, dark. */
.dwa-iw-climb .dwa-foot :is(b,.dwa-max){color:${BLK}}
[data-dw-root][data-nobg] .dwa-iw-climb :is(.dwa-card,.dwa-foot){color:${INK}}
[data-dw-root][data-nobg] .dwa-iw-climb .dwa-foot :is(b,.dwa-max){color:${BLK}}
.dwa-iw-climb .dwa-sub{opacity:.9}
.dwa-iw-climb .dwa-lbl{position:absolute;left:82px;min-width:30px;padding:0 3px;box-sizing:border-box;text-align:center;white-space:nowrap;font-family:${FR};font-weight:700;font-size:12px;line-height:18px;border-radius:9px;transform-origin:center}
.dwa-iw-climb .dwa-lbl.is-cur{color:${BG};background:${BLK}}
.dwa-iw-climb .dwa-big{font-family:${FR};font-weight:700;font-size:16px;line-height:1.05;white-space:nowrap;font-variant-numeric:tabular-nums}
.dwa-iw-climb .dwa-max{font-family:${FR};font-weight:700;font-size:16px;line-height:1.1}
.dwa-iw-climb .dwa-mbadge{position:relative;width:84px;height:136px;flex:none}
.dwa-iw-climb .dwa-mlbl{position:absolute;left:50%;top:120px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:${BLK};color:${BG};text-align:center;white-space:nowrap;font-family:${FR};font-weight:700;font-size:13px;line-height:15px;box-shadow:0 0 0 2px ${BG}}
`;

  // The scene is painted to the card's edges and 22px past them, in stage units; it
  // hangs from the card's bottom edge. .dwa-bg parts go when the background is off.
  const layer = (art) => `<svg class="dwa-fill" viewBox="-36 -136 224 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${art}</svg>`;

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

  // Rope, knots and climber; `col` is the rope colour, `rw` its width.
  function scene(s, k, col, rw, scale) {
    const { f } = k;
    const t = s.t, done = s.maxed;
    const qPu = 0.5 + 0.5 * Math.sin(t * 0.004);
    const hy = Y0 - posOf(s), ph = hy * 0.25, sw = Math.sin(t * 0.002) * 5;
    const kx = 8 + 4 * Math.sin(ph), fy = 39 + 4 * Math.cos(ph), foot = hy + fy * 0.85;
    let knots = "";
    s.tiers.forEach((x) => {
      knots += `<ellipse cx="52" cy="${f(Y0 - x.y)}" rx="${x.next ? f(4 + 1.4 * qPu) : 3.6}" ry="${x.next ? f(3 + qPu) : 2.8}" fill="${col}" opacity="${x.reached || x.next ? 1 : 0.6}"/>`;
    });
    return `<ellipse cx="52" cy="13" rx="38" ry="8" fill="${BLK}"/>
<path d="M52 14 L52 ${f(hy)}" fill="none" stroke="${col}" stroke-width="${rw}" stroke-linecap="round"/>
<path d="M52 ${f(foot)} Q${f(52 + sw)} ${f((foot + 194) / 2)} 54 195" fill="none" stroke="${col}" stroke-width="${rw}" stroke-linecap="round"/>
<ellipse cx="62" cy="197" rx="11" ry="2.6" fill="none" stroke="${col}" stroke-width="2.2"/>
${knots}
<g transform="translate(52 ${f(hy)}) rotate(${f(Math.sin(t * 0.0035) * (done ? 6 : 2.5))}) scale(${scale})" fill="none" stroke="${BLK}" stroke-linecap="round" stroke-linejoin="round"><path d="M-9 17 L-6 34" stroke-width="9"/><path d="M-6 33 L${f(kx)} 28 L1 ${f(fy)}" stroke-width="6.4"/><path d="M-9 15 L0 0 M-8 18 L1 ${f(7 - 5 * Math.max(0, Math.sin(ph)))}" stroke-width="5"/><circle cx="-15" cy="5" r="6.6" fill="${BLK}" stroke="none"/></g>`;
  }

  const popOf = (s, k, i) => {
    const b = s.burst;
    if (b && b.index === i && b.age < 1300) { const p = k.clamp(b.age / 520); return 1 + 0.4 * Math.sin(Math.PI * p) * (1 - 0.35 * p); }
    return 1;
  };
  const headScale = (s) => (s.burst && s.burst.age < 520 ? 1 + 0.18 * Math.sin(Math.PI * (s.burst.age / 520)) : 1).toFixed(3);

  function render(s, k) {
    const { f, clamp, out3, esc } = k;
    const b = s.burst, age = b ? b.age : 1e9;
    const pa = b ? clamp((age - 260) / 520) : 1;
    const footA = b ? clamp((age - 120) / 480) : 1;

    let rays = "", labels = "";
    s.tiers.forEach((x, i) => {
      const ky = Y0 - x.y;
      if (b && b.index === i && age < 1300) {
        const cols = [BLK, "#FFC93C", INK];
        for (let j = 0; j < 8; j++) {
          const pr = clamp((age - (j % 2) * 40) / 560), a = (j / 8) * Math.PI * 2 + 0.3, d0 = 14 + 12 * out3(pr), L = 6 * (1 - pr) + 1.5;
          rays += `<path d="M${f(52 + Math.cos(a) * d0)} ${f(ky + Math.sin(a) * d0)} L${f(52 + Math.cos(a) * (d0 + L))} ${f(ky + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" fill="none" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(3)}"/>`;
        }
      }
      const op = x.reached ? "" : `;opacity:${x.next ? (0.75 + 0.25 * pa).toFixed(2) : 0.8}`;
      labels += `<span class="dwa-lbl${x.current ? " is-cur" : ""}" style="top:${f(ky - 9)}px;transform:scale(${popOf(s, k, i).toFixed(3)})${op}">${esc(x.label)}</span>`;
    });

    const headText = s.current ? `${s.current.label} off` : `Unlock ${s.tiers[0].label} off`;
    const headCls = s.current ? (String(s.current.label).length > 3 ? " is-long" : "") : " is-zero";
    const foot = s.next
      ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span style="font-size:11px;line-height:1.4">next knot at <b>${esc(s.next.label)}</b></span>`
      : `<span class="dwa-max">At the top!</span><span style="font-size:10px;line-height:1.5">best price unlocked</span>`;

    return `<div class="dwa-card dwa-clear">${layer(`<defs><clipPath id="dwa-iw-climb-land"><rect x="0" y="0" width="152" height="206" rx="22"/></clipPath></defs><g class="dwa-land"><rect x="-40" y="-190" width="232" height="500" fill="#E5615A"/><g class="dwa-bg"><path d="M-40 190 C10 186 100 186 192 190 V310 H-40 Z" fill="#F08D82"/></g>
${scene(s, k, CRM, 2.4, 0.85)}</g>`)}
<div class="dwa-confetti">${confettiAt(s, k, 10, 164, 60, 45, [BLK, "#FFC93C", INK, "#7FC8F8", "#F0508A"])}</div>
<div class="dwa-head">
  <div style="display:flex;flex-direction:column"><span class="dwa-now${headCls}" style="transform:scale(${headScale(s)})">${esc(headText)}</span><span class="dwa-sub">Higher per tier</span></div>
  <span class="dwa-x" data-dwa-close><svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5"/></svg></span>
</div>
<div class="dwa-stage">
  <svg width="152" height="206" viewBox="0 0 152 206" aria-hidden="true">${rays}</svg>
  ${labels}
</div>
<div class="dwa-foot" style="opacity:${footA.toFixed(3)};transform:translateY(${(6 * (1 - out3(footA))).toFixed(1)}px)">${foot}</div>
</div>`;
  }

  // Closed state: the rope and climber in black, current label under them.
  function mini(s, k) {
    const { f, clamp, out3, esc } = k;
    const b = s.burst, age = b ? b.age : 1e9;
    const bursting = !!(b && s.current && b.index === s.index && age < 1300);
    let rays = "";
    if (bursting) {
      const cols = [BLK, "#E8B04A", "#F0A8B8"];
      for (let j = 0; j < 10; j++) {
        const pr = clamp((age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    const pop = bursting ? popOf(s, k, s.index) * 0.5 + 0.5 : 1;
    return `<span class="dwa-mbadge" style="transform:scale(${pop.toFixed(3)})">
<svg width="84" height="136" viewBox="0 0 76 123" aria-hidden="true">
  <g transform="translate(38 3) scale(0.5) translate(-52 0)">${scene(s, k, BLK, 3.6, 1.15)}</g>
  ${rays}
</svg>
<span class="dwa-mconf">${confettiAt(s, k, 14, 48, 20, 26, [BLK, "#E8B04A", "#F0A8B8", "#7FB3C8"])}</span>
<span class="dwa-mlbl" style="transform:translateX(-50%) scale(${headScale(s)})">${esc(s.current ? s.current.label : "0%")} off</span>
</span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "iw-climb",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=DM+Sans:wght@500;700&display=swap",
      base: 0,
      span: Y0 - Y1,
      minGap: 18,
      step: window.DiscountWidgets.art.pace(6000), // a calm climb
      idleMs: 120,
      render,
      mini,
      pill: () => ({ fill: "#E5615A", text: INK }),
    });
  }

  window.DiscountWidgets.register("iw-climb", { mount });
})();
