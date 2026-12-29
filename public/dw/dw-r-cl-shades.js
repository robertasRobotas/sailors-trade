/*
  Renderer: cl-shades ("Sunglasses" theme of the Fashion widget).
  A pair of round shades on a sunny beach painted to the card edges. The lenses hold a beach scene
  under a pale veil; the colour line rises with the cart until the whole view
  is in full colour. Tier ticks sit beside the right lens, with a pill on the
  next one. Closed, the same shades become the badge.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#1F2A18";
  const NAVY = "#1F4A63";
  const CORAL = "#D9634A";
  const PAPER = "#FBF5E6";
  const LB = 116.5, LT = 47.5; // colour line: empty and full (lens units)

  const CSS = `
.dwa-cl-shades .dwa-card{position:relative;box-sizing:border-box;width:236px;padding:14px 16px 12px;border-radius:24px;box-shadow:0 18px 40px rgba(60,45,15,.28);color:${INK};display:flex;flex-direction:column;gap:6px;overflow:visible;font-family:'Work Sans',system-ui,sans-serif}
.dwa-cl-shades .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-cl-shades .dwa-head{display:flex;align-items:flex-start;justify-content:space-between;position:relative;z-index:2}
.dwa-cl-shades .dwa-head>div{display:flex;flex-direction:column;gap:2px}
.dwa-cl-shades .dwa-now{font-family:'Fraunces',Georgia,serif;font-style:italic;font-weight:700;font-size:26px;line-height:.95;transform-origin:left center;white-space:nowrap}
.dwa-cl-shades .dwa-x{width:28px;height:28px;margin:-4px -6px 0 0;display:flex;align-items:center;justify-content:center;flex:none}
.dwa-cl-shades .dwa-x:hover{opacity:.7}
.dwa-cl-shades .dwa-view{position:relative;width:208px;height:150px;margin:0 -2px}
.dwa-cl-shades .dwa-next{position:absolute;right:4px;min-width:28px;height:16px;padding:0 4px;box-sizing:border-box;border-radius:8px;text-align:center;white-space:nowrap;font-size:10px;line-height:16px;font-weight:700;color:${PAPER};background:${NAVY}}
.dwa-cl-shades .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center}
.dwa-cl-shades .dwa-big{font-family:'Fraunces',Georgia,serif;font-style:italic;font-weight:700;font-size:20px;line-height:1;font-variant-numeric:tabular-nums}
.dwa-cl-shades .dwa-max{font-family:'Fraunces',Georgia,serif;font-style:italic;font-weight:700;font-size:17px;line-height:1.05;color:#A63A26}
.dwa-cl-shades .dwa-mini{color:${INK};font-family:'Work Sans',system-ui,sans-serif}
.dwa-cl-shades .dwa-mbadge{position:relative;width:84px;height:84px;flex:none}
.dwa-cl-shades .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-cl-shades .dwa-mpill{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:${NAVY};color:#FFFFFF;text-align:center;white-space:nowrap;font-family:'Fraunces',Georgia,serif;font-style:italic;font-weight:700;font-size:13px;line-height:15px;transform:translateX(-50%);box-shadow:0 0 0 2px ${PAPER}}
`;

  // The scene is painted to the card's edges and 22px past them, in stage units; it
  // hangs from the card's bottom edge. .dwa-bg parts go when the background is off.
  const layer = (art) => `<svg class="dwa-fill" viewBox="-36 -190 280 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${art}</svg>`;
  // A sunny beach: warm sky with a big pale sun, and the sand the shades lie on.
  const SCENE = `<defs><linearGradient id="dwaShadesSky" gradientUnits="userSpaceOnUse" x1="0" y1="-45" x2="0" y2="110"><stop offset="0" stop-color="#FCEBBB"/><stop offset="1" stop-color="#F9D182"/></linearGradient></defs><rect class="dwa-bg" x="-40" y="-190" width="292" height="470" fill="url(#dwaShadesSky)"/><g class="dwa-bg"><circle cx="176" cy="20" r="62" fill="#FFF3CF" fill-opacity=".55"/><circle cx="176" cy="20" r="40" fill="#FFF6DC" fill-opacity=".8"/>
<path d="M88 2 q5 -6 10 0 q5 -6 10 0 M78 16 q4 -5 8 0 q4 -5 8 0" fill="none" stroke="#B98A3E" stroke-width="1.5" stroke-linecap="round"/>
<path d="M-40 102 C0 90 50 96 96 101 C146 106 200 98 248 90 V280 H-40 Z" fill="#F4DDAC"/><path d="M-40 142 C10 132 70 138 122 144 C172 149 214 144 248 137 V280 H-40 Z" fill="#F8E8C6"/>
<path d="M-8 118 q14 -4 28 0 M176 112 q16 -4 34 -1 M130 160 q24 -4 52 0 M96 196 q26 -4 56 0" fill="none" stroke="#DDBE85" stroke-width="1.6" stroke-linecap="round"/>
<path transform="translate(198 128) rotate(14)" d="M0 -9 L2.6 -3 L9 -2.6 L4 1.6 L5.6 8 L0 4.4 L-5.6 8 L-4 1.6 L-9 -2.6 L-2.6 -3 Z" fill="#E58B62" stroke="#E58B62" stroke-width="2.4" stroke-linejoin="round"/>
<g transform="translate(206 158) rotate(-14)"><path d="M0 7 L-8 -2 Q-6 -8 0 -8 Q6 -8 8 -2 Z" fill="#FFF8E8" stroke="#D9A97C" stroke-width="1"/><path d="M0 6 L-4.400 -6 M0 6 V-7.500 M0 6 L4.400 -6" stroke="#D9A97C" stroke-width=".8"/></g></g>`;

  // The top-tier moment: the only one-off animation in this design.
  function finale(s, k) {
    const b = s.burst, age = b ? b.age : 1e9;
    const isFinal = !!(b && b.index === s.tiers.length - 1 && age < 1400);
    const pop = isFinal ? 1 + 0.1 * Math.sin(Math.PI * k.clamp(age / 560)) : 1;
    return { b, age, isFinal, pop };
  }

  // The shades with their beach scene, in lens units (170 x ~124).
  // `id` keeps the card's and the badge's clip paths apart.
  function shades(s, k, id) {
    const { f, clamp } = k, t = s.t;
    const { age, isFinal } = finale(s, k);
    const fr = s.progress;
    const yL = LB - s.y(s.shown) - (fr >= 1 ? 4 : 0);
    const wave = (x) => Math.sin(x * 0.11 + t * 0.003) * 1.4 + Math.sin(x * 0.05 - t * 0.002) * 0.9;
    const xs = [];
    for (let x = 4; x <= 164; x += 8) xs.push(x);
    const surf = xs.map((x) => f(x) + " " + f(yL + wave(x))).join(" L");
    const veilD = "M4 40 L164 40 L" + xs.slice().reverse().map((x) => f(x) + " " + f(yL + wave(x))).join(" L") + " Z";
    const surfD = fr > 0.01 && fr < 1 ? "M" + surf : "";
    const gp = isFinal ? clamp(age / 900) : -1, gx = -30 + 230 * gp;
    const glintD = gp >= 0 && gp < 1
      ? "M" + f(gx) + " 40 L" + f(gx + 14) + " 40 L" + f(gx - 16) + " 124 L" + f(gx - 30) + " 124 Z M" + f(gx + 20) + " 40 L" + f(gx + 25) + " 40 L" + f(gx - 5) + " 124 L" + f(gx - 10) + " 124 Z"
      : "";
    const foamD = "M0 " + f(98 + Math.sin(t * 0.002) * 0.8) + " Q20 " + f(95.5 + Math.sin(t * 0.002 + 1) * 1.2) + " 42 98 T84 98 T126 98 T170 98";
    const cloudTf = "translate(" + f(40 + Math.sin(t * 0.0005) * 5) + " 58) scale(0.8)";
    const boatTf = "translate(" + f(146 + Math.sin(t * 0.0006) * 4) + " " + f(89 + Math.sin(t * 0.003) * 0.6) + ") rotate(" + f(Math.sin(t * 0.003) * 3) + ")";
    const palmTf = "rotate(" + f(Math.sin(t * 0.0016) * 2.5) + " 140 88)";
    return `<defs><clipPath id="${id}"><circle cx="44" cy="82" r="34"/><circle cx="124" cy="82" r="34"/></clipPath></defs>
<g clip-path="url(#${id})">
<rect x="0" y="40" width="170" height="42" fill="#BFE0EA"/>
<rect x="0" y="68" width="170" height="12" fill="#E2F0EA"/>
<circle cx="112" cy="64" r="13" fill="#F6C36A"/>
<circle cx="112" cy="64" r="18" fill="#F6C36A" fill-opacity="0.3"/>
<g transform="${cloudTf}"><path d="M-14 4 C-19 4 -19 -3 -13 -3 C-13 -9 -4 -10 -2 -5 C1 -9 9 -8 9 -3 C15 -4 16 4 11 4 Z" fill="#FFFFFF"/></g>
<path d="M6 80 L22 71 Q34 62 46 70 L60 75 L80 80 Z" fill="#D9634A"/>
<path d="M30 80 Q44 70 56 75 L70 80 Z" fill="#C24F3A"/>
<path d="M92 80 Q108 68 122 73 Q136 64 152 72 L166 80 Z" fill="#D9634A"/>
<path d="M118 80 Q132 71 146 75 L160 80 Z" fill="#C24F3A"/>
<rect x="0" y="79.5" width="170" height="20" fill="#7FB7D6"/>
<path d="M14 85 h12 M40 88 h16 M96 85 h14 M124 89 h18 M66 91 h8 M144 84 h8" fill="none" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="1" stroke-linecap="round"/>
<g transform="${boatTf}"><path d="M0 0 L0 -9 L6 -1.5 Z" fill="#FFFFFF"/><path d="M-1 -1 L-1 -7 L-4.5 -1.5 Z" fill="#F4A259"/><path d="M-5.5 0 L7 0 L5 2.4 L-4 2.4 Z" fill="#1F4A63"/></g>
<rect x="0" y="97" width="170" height="26" fill="#F3E6CF"/>
<path d="${foamD}" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
<path d="M0 110 Q40 106 90 111 T170 108 L170 123 L0 123 Z" fill="#EAD9BB"/>
<path d="M57 113 L50 88" fill="none" stroke="#7A5A3A" stroke-width="1.3" stroke-linecap="round"/>
<path d="M34 93 Q48 72 68 86 Q60 85 55.5 88 Q50 88 44.5 90 Q39 90 34 93 Z" fill="#E2583E"/>
<path d="M44.5 90 Q46 80 51 77.5 Q52 83 55.5 88 Q50 88 44.5 90 Z" fill="#FBEFD8"/>
<path d="M34 113 l12 0 l3 -5" fill="none" stroke="#1F4A63" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="24" cy="108" r="3.4" fill="#FFFFFF"/><path d="M24 104.6 A3.4 3.4 0 0 1 27.4 108 L24 108 Z M24 111.4 A3.4 3.4 0 0 1 20.6 108 L24 108 Z" fill="#E2583E"/>
<path d="M132 116 Q133 100 140 88" fill="none" stroke="#8A5A33" stroke-width="2.6" stroke-linecap="round"/>
<g transform="${palmTf}"><path d="M140 88 Q130 80 120 85 Q130 83 140 88 Z M140 88 Q134 76 124 74 Q134 78 140 88 Z M140 88 Q142 76 150 72 Q146 80 140 88 Z M140 88 Q150 80 159 84 Q150 84 140 88 Z M140 88 Q150 88 156 95 Q148 91 140 88 Z M140 88 Q131 88 126 95 Q133 91 140 88 Z" fill="#3F8F6B" stroke="#2F7355" stroke-width="1.2" stroke-linejoin="round"/></g>
<path d="M108 112 l8 -8 M108 104 l9 8 M106 112 l12 0" fill="none" stroke="#1F4A63" stroke-width="1.3" stroke-linecap="round"/>
<path d="${veilD}" fill="#F8F1E2" fill-opacity="0.9"/>
${surfD ? `<path d="${surfD}" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/>` : ""}
${glintD ? `<path d="${glintD}" fill="#FFFFFF" fill-opacity="0.55"/>` : ""}
</g>
<path d="M20 66 A28 28 0 0 1 36 55 M100 66 A28 28 0 0 1 116 55" fill="none" stroke="#FFFFFF" stroke-opacity="0.75" stroke-width="2.6" stroke-linecap="round"/>
<circle cx="44" cy="82" r="34" fill="none" stroke="${NAVY}" stroke-width="5.4"/>
<circle cx="124" cy="82" r="34" fill="none" stroke="${NAVY}" stroke-width="5.4"/>
<path d="M77 76 Q84 68 91 76" fill="none" stroke="${NAVY}" stroke-width="5" stroke-linecap="round"/>
<path d="M9 72 L2 69 L2 75 Z M159 72 L166 69 L166 75 Z" fill="${NAVY}" stroke="${NAVY}" stroke-width="3" stroke-linejoin="round"/>
<circle cx="13" cy="73" r="1.3" fill="#F6C36A"/><circle cx="155" cy="73" r="1.3" fill="#F6C36A"/>`;
  }

  // Top-tier confetti: n pieces launched from x0a..x0a+x0w at y0.
  function confettiAt(s, k, x0a, x0w, y0, n, cols) {
    const b = s.burst, age = b ? b.age : 1e9;
    if (!(b && b.index === s.tiers.length - 1 && age < 2600)) return "";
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
      o += `<span style="position:absolute;left:${xx.toFixed(1)}px;top:${yy.toFixed(1)}px;width:${w}px;height:${h}px;border-radius:${rad};background:${cols[i % cols.length]};box-shadow:inset 0 0 0 1px rgba(27,27,58,.35);opacity:${op.toFixed(3)};transform:rotate(${rot.toFixed(0)}deg) scaleX(${flip})"></span>`;
    }
    return o;
  }

  function render(s, k) {
    const { f, clamp, out3, esc } = k;
    const { b, age, isFinal, pop } = finale(s, k);
    const footA = b ? clamp((age - 120) / 480) : 1;
    const lvl = (v) => LB - s.y(v);
    const glTf = "translate(84 82) scale(" + pop.toFixed(4) + ") rotate(" + f(isFinal ? Math.sin(Math.PI * clamp(age / 560)) * -3 : 0) + ") translate(-84 -82)";

    let ticks = "";
    s.tiers.forEach((x) => {
      const ty = lvl(x.threshold);
      ticks += `<path d="M${x.next ? 166 : 168.5} ${f(ty)} L174 ${f(ty)}" fill="none" stroke="${x.reached ? CORAL : x.next ? INK : "#A07C34"}" stroke-width="${x.next ? 1.8 : 1.3}" stroke-linecap="round"/>`;
    });
    // Long labels ("100%") get a tighter pill so it stays clear of the ticks.
    const long = s.next && String(s.next.label).length > 3;
    const nextPill = s.next
      ? `<span class="dwa-next" style="top:${f(lvl(s.next.threshold) - 8)}px${long ? ";font-size:9px;padding:0 3px" : ""}">${esc(s.next.label)}</span>`
      : "";

    const head = isFinal ? 1 + 0.15 * Math.sin(Math.PI * clamp(age / 560)) : 1;
    const foot = s.next
      ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span style="font-size:12px;line-height:1.4">to reach <b style="color:#A63A26">${esc(s.next.label)} off</b></span>`
      : `<span class="dwa-max">Full colour. Maxed out</span><span style="font-size:11px;line-height:1.5">best price unlocked</span>`;

    return `<div class="dwa-card dwa-clear">${layer(`${SCENE}<ellipse cx="46" cy="124" rx="34" ry="5" fill="#E9A66A" fill-opacity="0.45"/>
    <ellipse cx="126" cy="124" rx="34" ry="5" fill="#E9A66A" fill-opacity="0.45"/>
    <g transform="${glTf}">${shades(s, k, "dwa-cl-shades-shl")}</g>
    ${ticks}`)}
<div class="dwa-confetti">${confettiAt(s, k, 10, 216, 90, 60, [CORAL, "#F6C36A", "#7FB7D6", NAVY, "#3F8F6B", PAPER])}</div>
<div class="dwa-head">
  <div><span class="dwa-now" style="transform:scale(${head.toFixed(3)})">${esc(s.current ? s.current.label : "0%")} off</span></div>
  <span class="dwa-x" data-dwa-close><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"><path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5"/></svg></span>
</div>
<div class="dwa-view">
  ${nextPill}
</div>
<div class="dwa-foot" style="opacity:${footA.toFixed(3)};transform:translateY(${(6 * (1 - out3(footA))).toFixed(1)}px)">${foot}</div>
</div>`;
  }

  // Closed state (no chip): the same shades at half size, rays on the top tier.
  function mini(s, k) {
    const { f, clamp, out3, esc } = k;
    const { age, isFinal, pop } = finale(s, k);
    let rays = "";
    if (isFinal) {
      const cols = [CORAL, "#F6C36A", NAVY];
      for (let j = 0; j < 10; j++) {
        const pr = clamp((age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    return `<span class="dwa-mbadge"><svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true"><g transform="translate(42 38) scale(${(0.5 * pop).toFixed(4)}) translate(-84 -82)">${shades(s, k, "dwa-cl-shades-mshl")}</g></svg><svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true" style="pointer-events:none">${rays}</svg><span class="dwa-mpill">${esc(s.current ? s.current.label : "0%")} off</span></span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "cl-shades",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&family=Work+Sans:wght@400;600&display=swap",
      base: 0,
      span: LB - LT,
      minGap: (LB - LT) / 7,
      idleMs: 120,
      render,
      pill: () => ({ fill: CORAL, text: INK }),
      mini,
    });
  }

  window.DiscountWidgets.register("cl-shades", { mount });
})();
