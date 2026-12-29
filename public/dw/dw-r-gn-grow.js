/*
  Renderer: gn-grow ("Fig. 1" theme, botanical plate).
  A seedling grows in a terracotta pot on a garden table: the stem
  climbs with the cart, leaves unfurl, then a bud forms and opens into a
  heat-coloured bloom that sheds pollen at the top tier. Each stage has a
  dotted leader line to its tier label, as in a botanical figure. The
  footer reads "amount -> next label".
  The closed badge is the same potted plant, small.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#2B2A24";
  const PAPER = "#F4EEDF";
  const RUST = "#B8452A";
  const GREEN = "#7FA04E";
  const HEAT = [[0, [74, 140, 255]], [0.35, [150, 96, 240]], [0.65, [240, 80, 138]], [0.85, [240, 80, 50]], [1, [226, 46, 34]]];
  const SERIF = "'Cormorant Garamond',Georgia,serif";
  const X = 76, Y0 = 150, LEN = 118;
  const SK = [0.2, 0.37, 0.54, 0.71];
  const P = (q) => [X + Math.sin(q * 3.2) * 7 * q, Y0 - q * LEN];

  const CSS = `
.dwa-gn-grow .dwa-card{position:relative;box-sizing:border-box;width:240px;padding:12px 14px 12px;display:flex;flex-direction:column;gap:2px;border-radius:24px;box-shadow:0 18px 36px rgba(40,30,10,.25);color:${INK};font-family:'Work Sans',system-ui,sans-serif}
.dwa-gn-grow .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-gn-grow .dwa-confetti span{position:absolute}
.dwa-gn-grow .dwa-head{display:flex;align-items:flex-start;justify-content:space-between;padding:4px 4px 0;position:relative;z-index:2}
.dwa-gn-grow .dwa-now{font-family:${SERIF};font-style:italic;font-weight:700;font-size:34px;line-height:.95;transform-origin:left center;white-space:nowrap}
.dwa-gn-grow .dwa-x{width:26px;height:26px;margin:-2px -2px 0 0;display:flex;align-items:center;justify-content:center}
.dwa-gn-grow .dwa-x:hover{opacity:.7}
.dwa-gn-grow .dwa-stage{position:relative;width:212px;height:192px}
.dwa-gn-grow .dwa-stage>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-gn-grow .dwa-lbl{position:absolute;left:136px;white-space:nowrap;font-size:10px;font-weight:600;line-height:16px;padding:0 4px;border-radius:2px;transform-origin:left center}
.dwa-gn-grow .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center;margin:0 4px}
.dwa-gn-grow .dwa-row{display:flex;align-items:center;gap:8px;white-space:nowrap}
.dwa-gn-grow .dwa-row svg{flex:none}
.dwa-gn-grow .dwa-big{font-family:${SERIF};font-style:italic;font-weight:700;font-size:24px;line-height:1}
.dwa-gn-grow .dwa-mbadge{position:relative;width:84px;height:84px;flex:none}
.dwa-gn-grow .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-gn-grow .dwa-mlbl{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:${RUST};color:#FFFFFF;text-align:center;font-family:${SERIF};font-style:italic;font-weight:700;font-size:15px;line-height:15px;transform:translateX(-50%);box-shadow:0 0 0 2px ${PAPER};white-space:nowrap}
`;

  const r2 = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };
  // The scene is painted to the card's edges and 22px past them, in stage units; it
  // hangs from the card's bottom edge. .dwa-bg parts go when the background is off.
  const layer = (art) => `<svg class="dwa-fill" viewBox="-36 -152 284 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${art}</svg>`;
  // A painted garden wall with leaves at the sides, and the table the pot stands on.
  const SCENE = layer(`<g class="dwa-bg"><defs><linearGradient id="dwaGrowWall" gradientUnits="userSpaceOnUse" x1="0" y1="-55" x2="0" y2="176"><stop offset="0" stop-color="#E3EBCB"/><stop offset="1" stop-color="#F6F0D8"/></linearGradient></defs><rect class="dwa-bg" x="-40" y="-190" width="292" height="470" fill="url(#dwaGrowWall)"/><circle cx="80" cy="84" r="78" fill="#FBF6E2" fill-opacity=".75"/><g transform="translate(-22 60) rotate(-50) scale(1.5)"><path d="M0 0 Q9 -13 28 -7 Q13 5 0 0 Z" fill="#C3D2A0"/><path d="M0 0 Q12 -6 25 -7" stroke="#F4F2DC" stroke-width=".8" fill="none"/></g><g transform="translate(-24 84) rotate(-20) scale(1.6)"><path d="M0 0 Q9 -13 28 -7 Q13 5 0 0 Z" fill="#B7C992"/><path d="M0 0 Q12 -6 25 -7" stroke="#F4F2DC" stroke-width=".8" fill="none"/></g><g transform="translate(-24 104) rotate(10) scale(1.4)"><path d="M0 0 Q9 -13 28 -7 Q13 5 0 0 Z" fill="#C3D2A0"/><path d="M0 0 Q12 -6 25 -7" stroke="#F4F2DC" stroke-width=".8" fill="none"/></g><g transform="translate(236 6) rotate(170) scale(1.5)"><path d="M0 0 Q9 -13 28 -7 Q13 5 0 0 Z" fill="#C3D2A0"/><path d="M0 0 Q12 -6 25 -7" stroke="#F4F2DC" stroke-width=".8" fill="none"/></g><g transform="translate(238 -14) rotate(150) scale(1.4)"><path d="M0 0 Q9 -13 28 -7 Q13 5 0 0 Z" fill="#B7C992"/><path d="M0 0 Q12 -6 25 -7" stroke="#F4F2DC" stroke-width=".8" fill="none"/></g><g transform="translate(238 26) rotate(195) scale(1.4)"><path d="M0 0 Q9 -13 28 -7 Q13 5 0 0 Z" fill="#B7C992"/><path d="M0 0 Q12 -6 25 -7" stroke="#F4F2DC" stroke-width=".8" fill="none"/></g><rect x="-40" y="176" width="292" height="110" fill="#EFDDB8"/><path d="M-40 176 H252" stroke="${INK}" stroke-width="1.1"/><path d="M-40 181 H252" stroke="#C9A673" stroke-width="2.4" stroke-opacity=".6"/><path d="M-6 200 q30 -3 62 0 M128 206 q40 -4 84 0 M150 238 q24 -2 50 0" fill="none" stroke="#D9BF8E" stroke-width="1.4" stroke-linecap="round"/></g>`);
  // Growth stage (1..7 in the design) reached at tier i of n.
  const stageOf = (i, n) => Math.max(1, Math.round((7 * (i + 1)) / n));
  // Growth 0..7 along the real tiers: each tier spans an even share of the stages.
  const growth = (s) => {
    const n = s.tiers.length;
    let lo = 0;
    for (let i = 0; i < n; i++) {
      const hi = s.tiers[i].threshold, g0 = (7 * i) / n, g1 = (7 * (i + 1)) / n;
      if (s.shown < hi) return g0 + (g1 - g0) * Math.max(0, (s.shown - lo) / (hi - lo || 1));
      lo = hi;
    }
    return 7;
  };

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

  // Stage target point (leaf, bud or bloom) the leader lines point at.
  const targetOf = (st) => (st <= 4 ? P(SK[st - 1]) : [X + 4, [52, 36, 20][st - 5]]);

  // The plant and pot in the card's 212x192 space (no labels).
  function scene(s, k, lead) {
    const { f, clamp, out3 } = k;
    const t = s.t, n = s.tiers.length;
    const b = s.burst, age = b ? b.age : 1e9;
    const bSt = b ? stageOf(b.index, n) : 0;
    const g = growth(s);
    const stemLen = g <= 0 ? 0 : 0.1 + 0.9 * out3(clamp(g / 5));
    let stem = "";
    if (stemLen > 0.005) {
      const pts = [];
      for (let i = 0; i <= 16; i++) pts.push(P((stemLen * i) / 16));
      stem = "M" + pts.map((p) => f(p[0]) + " " + f(p[1])).join(" L");
    }
    let leaves = "";
    SK.forEach((q, j) => {
      const gate = clamp((stemLen - q) * 10), sc = out3(clamp(g - j)) * gate, side = j % 2 ? -1 : 1, p = P(q);
      const bounce = b && bSt === j + 1 && age < 1300 ? 1 + 0.25 * Math.sin(Math.PI * clamp(age / 500)) : 1;
      const wob = Math.sin(t * 0.002 + j) * 3;
      leaves += `<g transform="translate(${f(p[0])} ${f(p[1])}) scale(${f(side * Math.max(0.001, sc * bounce))} ${f(Math.max(0.001, sc * bounce))}) rotate(${f(-18 + wob)})"><path d="M0 0 Q9 -13 28 -7 Q13 5 0 0 Z" fill="#9BBF6A" fill-opacity="0.85" stroke="${INK}" stroke-width="1.1" stroke-linejoin="round"/><path d="M0 0 Q12 -6 25 -7" stroke="${INK}" stroke-width="0.7" fill="none"/><path d="M8 -3 L11 -8 M14 -5 L18 -9 M14 -5 L16 -1" stroke="${INK}" stroke-opacity="0.5" stroke-width="0.6" fill="none"/></g>`;
    });
    const tip = P(stemLen);
    const budS = out3(clamp(g - 4));
    let open = clamp((g - 5) / 2);
    open = open < 1 ? open * open * (3 - 2 * open) : 1;
    if (b && s.top && age < 700) open = 1 + 0.12 * Math.sin((Math.PI * age) / 700);
    const pc = k.mix(HEAT, s.progress);
    let flower = "";
    if (budS > 0.01) {
      [-3, 3, -2, 2, -1, 1, 0].forEach((i) => {
        const ang = i * (3 + 22 * open), sy = budS * (0.55 + 0.45 * Math.min(1, open)), sx = budS * (0.5 + 0.5 * Math.min(1, open));
        flower += `<g transform="rotate(${f(ang)}) scale(${f(sx)} ${f(sy)})"><path d="M0 0 C-10 -6 -13 -24 0 -33 C13 -24 10 -6 0 0 Z" fill="${Math.abs(i) === 3 ? k.mix(HEAT, s.progress * 0.85) : pc}" stroke="${INK}" stroke-width="1.1" stroke-linejoin="round"/><path d="M0 -4 Q-1 -16 0 -27" stroke="${INK}" stroke-opacity="0.25" stroke-width="0.7" fill="none"/><path d="M0 0 C-10 -6 -13 -24 0 -33 Z" fill="#FFFFFF" fill-opacity="0.16"/></g>`;
      });
      flower += `<path d="M0 0 Q${f(-9 * budS)} ${f(-4 * budS)} ${f(-12 * budS - 6 * open)} ${f(-14 * budS + 8 * open)} Q${f(-4 * budS)} ${f(-6 * budS)} 0 0 Q${f(4 * budS)} ${f(-6 * budS)} ${f(12 * budS + 6 * open)} ${f(-14 * budS + 8 * open)} Q${f(9 * budS)} ${f(-4 * budS)} 0 0 Z" fill="${GREEN}" stroke="${INK}" stroke-width="1" stroke-linejoin="round"/>`;
      const coreR = open > 0.35 ? 4.5 * clamp((open - 0.35) / 0.65) : 0;
      if (coreR > 0) {
        flower += `<circle cx="0" cy="-5" r="${f(coreR)}" fill="${INK}"/>`;
        for (let i = 0; i < 9; i++) {
          const a = -Math.PI / 2 + (i - 4) * 0.32, r = 6 + 3 * clamp(open);
          flower += `<circle cx="${f(Math.cos(a) * r)}" cy="${f(-5 + Math.sin(a) * r)}" r="1.3" fill="#E8B04A" stroke="${INK}" stroke-width="0.5"/>`;
        }
      }
    }
    const swayA = Math.sin(t * 0.0016) * (1.2 + 1.5 * clamp(g / 7));
    let rays = "";
    if (b && age < 800) {
      const tg = bSt <= 4 ? P(SK[bSt - 1]) : tip, side = bSt <= 4 ? (bSt % 2 ? 1 : -1) : 0;
      const cx = tg[0] + side * 14, cy = tg[1] - (bSt <= 4 ? 6 : 16), m = s.top ? 12 : 8;
      for (let j = 0; j < m; j++) {
        const pr = clamp((age - 60 - (j % 2) * 40) / 600), a = (j / m) * Math.PI * 2, d0 = 9 + 14 * out3(pr) * (s.top ? 1.6 : 1), L = 5 * (1 - pr) + 1.5;
        rays += `<path d="M${f(cx + Math.cos(a) * d0)} ${f(cy + Math.sin(a) * d0)} L${f(cx + Math.cos(a) * (d0 + L))} ${f(cy + Math.sin(a) * (d0 + L))}" stroke="${j % 2 ? "#E8B04A" : INK}" stroke-width="1.6" stroke-linecap="round" fill="none" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(3)}"/>`;
      }
    }
    let pollen = "";
    if (s.maxed) {
      for (let i = 0; i < 10; i++) {
        const per = 2600 + r2(i, 1) * 1800, ph = ((t + r2(i, 2) * per) % per) / per;
        pollen += `<circle cx="${f(tip[0] + (r2(i, 3) - 0.5) * 30 + Math.sin(ph * 6 + i) * 6)}" cy="${f(tip[1] - 14 - ph * 60)}" r="${f(1 + r2(i, 4) * 1.4)}" fill="#E8B04A" fill-opacity="${(Math.sin(Math.PI * ph) * 0.8).toFixed(3)}"/>`;
      }
    }
    const stemSvg = stem ? `<path d="${stem}" stroke="${INK}" stroke-width="4.6" stroke-linecap="round" fill="none"/><path d="${stem}" stroke="${GREEN}" stroke-width="2.6" stroke-linecap="round" fill="none"/>` : "";
    return `${lead || ""}<ellipse cx="76" cy="186" rx="34" ry="4" fill="${INK}" fill-opacity="0.12"/>
<g transform="rotate(${f(swayA)} ${X} ${Y0})">${stemSvg}${leaves}<g transform="translate(${f(tip[0])} ${f(tip[1])})">${flower}</g>${rays}</g>${pollen}
<ellipse cx="76" cy="152" rx="27" ry="4" fill="#5B3A22"/><ellipse cx="${X}" cy="152" rx="${g <= 0.02 ? 4 : 0}" ry="2" fill="#C9A26B" stroke="${INK}" stroke-width="0.7"/>
<path d="M46 150 L106 150 L106 160 L46 160 Z" fill="#C8643B" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M50 160 L102 160 L96 186 L56 186 Z" fill="#B85A33" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M58 164 L62 182" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="3" stroke-linecap="round"/>`;
  }

  // One mark per tier: the label height and its dotted leader. Up to 7 tiers
  // each sits level with its own stage (as drawn); more than 7 are spread
  // evenly and the leaders slant to the stage.
  function marks(s, k) {
    const { f } = k, n = s.tiers.length, step = n > 1 ? 106 / (n - 1) : 0;
    return s.tiers.map((x, i) => {
      const tg = targetOf(stageOf(i, n)), ly = n <= 7 ? tg[1] : 20 + (n - 1 - i) * step;
      return { ly, lead: `<path d="M134 ${f(ly)} L${f(tg[0] + 14)} ${f(n <= 7 ? ly : tg[1])}" stroke="${INK}" stroke-opacity="${x.reached || x.next ? 0.6 : 0.2}" stroke-width="0.8" stroke-dasharray="1.5 2.5" fill="none"/>` };
    });
  }
  const leads = (s, k) => marks(s, k).map((m) => m.lead).join("");

  function render(s, k) {
    const { f, clamp, out3, esc } = k;
    const n = s.tiers.length;
    const b = s.burst, age = b ? b.age : 1e9;
    const pa = b ? clamp((age - 260) / 520) : 1;
    const footA = b ? clamp((age - 120) / 480) : 1;
    // This design never writes "off", so spell out "10% + (truck)" for the host.
    const reward = (label) => esc(label).replace("\uE010", '<span style="font-size:.7em"> + \uE011</span>');
    let labels = "";
    marks(s, k).forEach((m, i) => {
      const x = s.tiers[i];
      const pop = b && b.index === i && age < 1300 ? 1 + 0.4 * Math.sin(Math.PI * clamp(age / 520)) * (1 - 0.35 * clamp(age / 520)) : 1;
      let st2 = `top:${f(m.ly - 8)}px;transform:scale(${pop.toFixed(3)});`;
      if (x.current) st2 += `background:${INK};color:${PAPER}`;
      else if (x.reached) st2 += `color:${INK}`;
      else st2 += `color:${INK};opacity:${x.next ? (0.5 + 0.5 * pa).toFixed(2) : 0.35}`;
      labels += `<span class="dwa-lbl" style="${st2}">${esc(x.label)}</span>`;
    });
    const head = b && age < 520 ? 1 + 0.18 * Math.sin(Math.PI * (age / 520)) : 1;
    const confetti = confettiAt(s, k, 10, 220, 60, 60, ["#E8B04A", "#9BBF6A", "#C8643B", "#F2A0B5", RUST, PAPER]);
    const foot = s.next
      ? `<span class="dwa-row"><span class="dwa-big">${esc(s.money(s.remaining))}</span><svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="opacity:.7"><path d="M1 6 L20 6 M15 1.5 L20 6 L15 10.5"/></svg><span class="dwa-big" style="color:${RUST}">${reward(s.next.label)}</span></span>`
      : `<span class="dwa-row"><svg width="18" height="14" viewBox="0 0 18 14" fill="none" stroke="${RUST}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 7.5 L7 12 L16 2"/></svg><span class="dwa-big" style="color:${RUST}">${reward(s.current ? s.current.label : s.tiers[n - 1].label)}</span></span>`;
    return `<div class="dwa-card dwa-clear">${SCENE}
<div class="dwa-confetti">${confetti}</div>
<div class="dwa-head">
  <div style="display:flex;flex-direction:column"><span class="dwa-now" style="transform:scale(${head.toFixed(3)})">${reward(s.current ? s.current.label : "0%")}</span></div>
  <span class="dwa-x" data-dwa-close><svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"><path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5"/></svg></span>
</div>
<div class="dwa-stage">
  <svg width="212" height="192" viewBox="0 0 212 192" aria-hidden="true">${scene(s, k, leads(s, k))}</svg>
  ${labels}
</div>
<div class="dwa-foot" style="opacity:${footA.toFixed(3)};transform:translateY(${(6 * (1 - out3(footA))).toFixed(1)}px)">${foot}</div>
</div>`;
  }

  // Closed badge (no chip): the potted plant with its leader lines, small.
  // The terracotta pot and ink outlines keep it visible on light pages.
  function mini(s, k) {
    const { f, clamp, out3, esc } = k;
    const b = s.burst, age = b ? b.age : 1e9;
    const hot = s.index >= 0 && !!(b && b.index === s.index && age < 1400);
    let rays = "";
    if (hot) {
      const cols = [INK, "#E8B04A", "#F0A8B8"];
      for (let j = 0; j < 10; j++) {
        const pr = clamp((age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    const pop = hot ? (1 + 0.25 * Math.sin(Math.PI * clamp(age / 520))) * 0.5 + 0.5 : 1;
    return `<span class="dwa-mbadge" style="transform:scale(${pop.toFixed(3)})">
<svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true">
<g transform="translate(-17.33 -17.11) scale(0.522)">${scene(s, k, leads(s, k))}</g>
${rays}
</svg>
<span class="dwa-mlbl">${esc(s.current ? s.current.label : "0%")} off</span>
</span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "gn-grow",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;1,600;1,700&family=Work+Sans:wght@400;600&display=swap",
      // Growth is spread evenly per tier (see growth()); s.y is not used.
      base: 0,
      span: 7,
      minGap: 0.5,
      // The plant sways and leaves wobble continuously.
      idleMs: 120,
      render,
      mini,
      pill: () => ({ fill: GREEN, text: INK }),
    });
  }

  window.DiscountWidgets.register("gn-grow", { mount });
})();
