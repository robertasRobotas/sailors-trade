/*
  Renderer: pa-thermo ("Dog-bone thermometer" theme of the Pets widget).
  One upright bone on a teal watercolour panel fills from the bottom with a
  wavy orange level. Tiers are ticks beside the bone and the next tier has a
  small label. Stars twinkle and the bone pops when the top tier is reached.
  The mini badge is the same bone, scaled down.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#1F2A18";
  const ACC = "#C2622A";
  const BG = "#FBF5E6";
  const Y0 = 187, Y1 = 22;
  const FR = "'Fraunces',Georgia,serif";
  const BONE_D = "M103 62 Q100 50 93 44 Q85 36 91 28 Q98 20 108 27 Q112 30 115 25 Q124 16 133 25 Q140 34 131 45 Q123 51 121 62 L121 150 Q123 160 131 166 Q140 174 133 183 Q126 191 116 185 Q112 182 109 186 Q100 192 92 184 Q85 175 94 166 Q101 160 103 150 Z";
  const PAW = '<ellipse cx="0" cy="2" rx="4.5" ry="3.6"/><circle cx="-5" cy="-3" r="1.8"/><circle cx="-1.7" cy="-5.5" r="1.8"/><circle cx="2" cy="-5.5" r="1.8"/><circle cx="5.3" cy="-3" r="1.8"/>';
  const PAWS = [["30 34", -20, ""], ["52 66", 15, " scale(0.8)"], ["184 178", 25, " scale(0.9)"], ["176 28", -12, " scale(0.7)"], ["-6 118", 18, " scale(0.9)"], ["212 92", -20, ""], ["34 150", -8, " scale(0.7)"], ["150 -14", 14, " scale(0.8)"]]
    .map((p) => `<g transform="translate(${p[0]}) rotate(${p[1]})${p[2]}" fill="#FFFFFF" fill-opacity="0.45">${PAW}</g>`).join("");
  const STAR = "M0 -7 Q1 -1 7 0 Q1 1 0 7 Q-1 1 -7 0 Q-1 -1 0 -7 Z";

  const CSS = `
.dwa-pa-thermo .dwa-card{position:relative;box-sizing:border-box;width:236px;padding:14px 16px 12px;border-radius:24px;box-shadow:0 18px 40px rgba(60,45,15,.28);color:${INK};display:flex;flex-direction:column;gap:6px;overflow:visible;font-family:'Work Sans',system-ui,sans-serif}
.dwa-pa-thermo .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-pa-thermo .dwa-confetti span{position:absolute}
.dwa-pa-thermo .dwa-head{display:flex;align-items:flex-start;justify-content:space-between;position:relative;z-index:2}
.dwa-pa-thermo .dwa-now{font-family:${FR};font-style:italic;font-weight:700;font-size:26px;line-height:.95;transform-origin:left center;white-space:nowrap}
.dwa-pa-thermo .dwa-x{width:28px;height:28px;margin:-4px -6px 0 0;display:flex;align-items:center;justify-content:center}
.dwa-pa-thermo .dwa-x:hover{opacity:.7}
.dwa-pa-thermo .dwa-stage{position:relative;width:208px;height:208px;margin:0 -2px}
/* Background off: the land is cut to the drawing's own box, not the card. */
[data-dw-root][data-nobg] .dwa-pa-thermo .dwa-land{clip-path:url(#dwa-pa-thermo-land)}
.dwa-pa-thermo .dwa-next{position:absolute;left:150px;min-width:30px;height:16px;padding:0 5px;box-sizing:border-box;border-radius:8px;text-align:center;white-space:nowrap;font-size:10.5px;line-height:16px;font-weight:700;color:#FFFFFF;background:#3A2616}
.dwa-pa-thermo .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center}
.dwa-pa-thermo .dwa-big{font-family:${FR};font-style:italic;font-weight:700;font-size:20px;line-height:1}
.dwa-pa-thermo .dwa-max{font-family:${FR};font-style:italic;font-weight:700;font-size:17px;line-height:1.05;color:#9A4514}
.dwa-pa-thermo .dwa-mbadge{position:relative;width:84px;height:84px;flex:none}
.dwa-pa-thermo .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-pa-thermo .dwa-mlbl{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:#B25722;color:#FFFFFF;text-align:center;white-space:nowrap;font-family:${FR};font-style:italic;font-weight:700;font-size:13px;line-height:15px;transform:translateX(-50%);box-shadow:0 0 0 2px ${BG}}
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
  // The bone with its wavy fill; `id` is the clipPath id.
  function bone(s, k, id) {
    const { f } = k;
    const yS = Y0 - s.y(s.shown);
    let top = "";
    for (let x = 80; x <= 146; x += 6) top += (x === 80 ? "M" : " L") + x + " " + f(yS + Math.sin(x * 0.15 + s.t * 0.004) * 1.5 + Math.sin(x * 0.07 - s.t * 0.0026) * 1);
    const fill = s.progress > 0.004
      ? `<path d="${top} L146 194 L80 194 Z" fill="#E08A3C"/><path d="${top}" fill="none" stroke="#F6B56B" stroke-width="2.4" stroke-linecap="round"/>`
      : "";
    return `<defs><clipPath id="${id}"><path d="${BONE_D}"/></clipPath></defs>
<ellipse cx="112" cy="188" rx="36" ry="4.5" fill="#2F5F58" fill-opacity="0.22"/>
<path d="${BONE_D}" fill="#FFF8EA" stroke="#2C1F0C" stroke-width="5.5" stroke-linejoin="round"/>
<g clip-path="url(#${id})">${fill}
<path d="M116 20 L146 20 L146 192 L116 192 Z" fill="#2C1F0C" fill-opacity="0.1"/>
<path d="M107.5 66 L107.5 146" fill="none" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="3" stroke-linecap="round"/>
<path d="M93 34 Q95 30 99 29 M93 177 Q94 172 98 170" fill="none" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="2.6" stroke-linecap="round"/>
<path d="M112 31 Q116 38 113 47 Q111 41 107 38 Q111 37 112 31 Z M125 31 Q122 37 124 44 Q126 38 129 35 Q126 35 125 31 Z M112 180 Q115 173 112 165 Q110 171 106 174 Q110 175 112 180 Z" fill="#2C1F0C"/>
<path d="M118 58 Q119.5 100 118 152 Q116.5 100 118 58 Z M122 164 Q126 168 130 169 M97 48 Q100 52 101 58" fill="#2C1F0C" stroke="#2C1F0C" stroke-width="1.3" stroke-linecap="round"/>
</g>`;
  }

  function render(s, k) {
    const { f, clamp, out3, esc } = k;
    const t = s.t;
    const b = s.burst, age = b ? b.age : 1e9;
    const footA = b ? clamp((age - 120) / 480) : 1;
    const isFinal = !!(b && s.top && age < 1400);
    const finalPop = isFinal ? 1 + 0.1 * Math.sin(Math.PI * clamp(age / 560)) : 1;

    let stars = "";
    if (s.maxed) {
      [[20, 96, 1.1], [176, 60, 0.9], [150, 20, 0.6], [70, 22, 0.6], [186, 120, 0.6], [80, 100, 0.5], [160, 196, 0.5]].forEach((q, i) => {
        const tw = 0.7 + 0.3 * Math.sin(t * 0.003 + i * 1.9);
        stars += `<path d="${STAR}" fill="${["#F2B134", "#FFFFFF", ACC][i % 3]}" transform="translate(${q[0]} ${q[1]}) rotate(${f(Math.sin(t * 0.001 + i) * 12)}) scale(${(q[2] * tw * 1.4).toFixed(3)})" opacity="0.95"/>`;
      });
    }
    let ticks = "";
    s.tiers.forEach((x) => {
      const ty = f(Y0 - x.y);
      ticks += `<path ${x.reached || x.next ? "" : 'class="dwa-pale" '}d="M${x.next ? 134 : 137} ${ty} L146 ${ty}" fill="none" stroke="${x.reached ? ACC : x.next ? "#3A2616" : "#FFFFFF"}" stroke-width="${x.reached ? 2.6 : x.next ? 2.2 : 1.7}" stroke-linecap="round"/>`;
    });
    const nx = s.tiers.find((x) => x.next);
    const nextTxt = nx ? `<span class="dwa-next" style="top:${f(Y0 - nx.y - 8)}px">${esc(nx.label)}</span>` : "";

    const head = isFinal ? 1 + 0.15 * Math.sin(Math.PI * clamp(age / 560)) : 1;
    const foot = s.next
      ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span style="font-size:12px;line-height:1.4">to reach <b style="color:#9A4514">${esc(s.next.label)} off</b></span>`
      : `<span class="dwa-max">Bone is full. Maxed out</span><span style="font-size:11px;line-height:1.5">best price unlocked</span>`;

    return `<div class="dwa-card dwa-clear">${layer(`    <defs><clipPath id="dwa-pa-thermo-land"><rect x="0" y="0" width="208" height="208" rx="6"/></clipPath></defs><defs><linearGradient id="dwaBoneWall" gradientUnits="userSpaceOnUse" x1="0" y1="-45" x2="0" y2="190"><stop offset="0" stop-color="#8CC8BD"/><stop offset="1" stop-color="#B3DDD4"/></linearGradient></defs><rect class="dwa-bg" x="-40" y="-190" width="292" height="470" fill="url(#dwaBoneWall)"/><g class="dwa-bg"><circle cx="100" cy="100" r="86" fill="#C6E7E0" fill-opacity=".8"/>${PAWS}</g>
    <path class="dwa-land" d="M-40 198 Q-20 198 0 196 Q60 190 120 194 Q170 197 208 192 Q230 189 248 190 V300 H-40 Z" fill="#6FAE9F"/><path class="dwa-bg" d="M-40 214 C20 204 80 208 130 211 C176 214 214 210 248 206 V310 H-40 Z" fill="#DDF0E6"/>
    ${stars}
    ${ticks}
    <g transform="translate(98 186) scale(${finalPop.toFixed(4)}) rotate(${f(Math.sin(t * 0.0015) * 1.2)}) translate(-112 -186)">${bone(s, k, "dwa-pa-thermo-bone")}</g>`)}
<div class="dwa-confetti">${confettiAt(s, k, 10, 216, 90, 60, [ACC, "#F2B134", "#FFFFFF", "#5A3A22", "#D1495B", BG])}</div>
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

  // Closed state: the same bone, scaled down, with the current label under it.
  function mini(s, k) {
    const { f, clamp, out3, esc } = k;
    const t = s.t;
    const b = s.burst, age = b ? b.age : 1e9;
    const isFinal = !!(b && s.top && age < 1400);
    const finalPop = isFinal ? 1 + 0.1 * Math.sin(Math.PI * clamp(age / 560)) : 1;
    let stars = "", rays = "";
    if (s.maxed) {
      [[10, 20, 0.8], [74, 14, 0.55], [72, 60, 0.45]].forEach((q, i) => {
        stars += `<path d="${STAR}" fill="#F2B134" transform="translate(${q[0]} ${q[1]}) scale(${(q[2] * (0.7 + 0.3 * Math.sin(t * 0.004 + i * 2))).toFixed(3)})" opacity="0.95"/>`;
      });
    }
    if (isFinal) {
      const cols = [ACC, "#F2B134", "#5A3A22"];
      for (let j = 0; j < 10; j++) {
        const pr = clamp((age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    return `<span class="dwa-mbadge">
<svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true">
  <g transform="translate(42 40) scale(${(0.4 * finalPop).toFixed(4)}) translate(-112 -105)">${bone(s, k, "dwa-pa-thermo-mbone")}</g>
  ${stars}
</svg>
<svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true" style="pointer-events:none">${rays}</svg>
<span class="dwa-mlbl">${esc(s.current ? s.current.label : "0%")} off</span>
</span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "pa-thermo",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&family=Work+Sans:wght@400;600&display=swap",
      base: 0,
      span: Y0 - Y1,
      minGap: 23,
      idleMs: 120,
      render,
      mini,
      pill: () => ({ fill: ACC, text: INK }),
    });
  }

  window.DiscountWidgets.register("pa-thermo", { mount });
})();
