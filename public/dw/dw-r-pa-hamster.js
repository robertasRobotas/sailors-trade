/*
  Renderer: pa-hamster ("Hamster wheel" theme of the Pets widget).
  A hamster runs in a spinning wheel; the rim is split into one orange arc
  per tier that fills as the cart grows, and the wheel and the hamster's
  feet speed up the closer the cart gets to the top tier. The mini badge is
  the same wheel, scaled down.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#2C1F0C";
  const BG = "#FFFBEF";
  const ACC = "#F29F3D";
  const NU = "Nunito,system-ui,sans-serif";

  const CSS = `
.dwa-pa-hamster .dwa-card{position:relative;box-sizing:border-box;width:240px;padding:12px 14px 12px;display:flex;flex-direction:column;gap:4px;border-radius:24px;box-shadow:0 18px 40px rgba(0,0,0,.16);color:${INK};font-family:'DM Sans',system-ui,sans-serif}
.dwa-pa-hamster .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-pa-hamster .dwa-confetti span{position:absolute}
.dwa-pa-hamster .dwa-head{display:flex;align-items:flex-start;justify-content:space-between;padding:2px 2px 0;position:relative;z-index:2}
.dwa-pa-hamster .dwa-now{font-family:${NU};font-weight:900;font-size:30px;line-height:1.08;color:${INK};transform-origin:left center;white-space:nowrap}
.dwa-pa-hamster .dwa-sub{margin-top:3px;font-size:10px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;opacity:.75}
.dwa-pa-hamster .dwa-x{width:26px;height:26px;margin:-2px -2px 0 0;display:flex;align-items:center;justify-content:center}
.dwa-pa-hamster .dwa-x:hover{opacity:.7}
.dwa-pa-hamster .dwa-stage{position:relative;width:212px;height:206px}
.dwa-pa-hamster .dwa-stage>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-pa-hamster .dwa-lbl{position:absolute;white-space:nowrap;width:30px;text-align:center;font-family:${NU};font-weight:900;font-size:12px;line-height:18px}
.dwa-pa-hamster .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center;padding:0 2px}
.dwa-pa-hamster .dwa-big{font-family:${NU};font-size:19px;font-weight:700;line-height:1.05;font-variant-numeric:tabular-nums}
.dwa-pa-hamster .dwa-max{font-family:${NU};font-size:16px;font-weight:700;line-height:1.1;color:#9A4E08}
.dwa-pa-hamster .dwa-mbadge{position:relative;width:84px;height:84px;flex:none}
.dwa-pa-hamster .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-pa-hamster .dwa-mconf{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none}
.dwa-pa-hamster .dwa-mconf span{position:absolute}
.dwa-pa-hamster .dwa-mlbl{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:${ACC};color:${BG};text-align:center;white-space:nowrap;font-family:${NU};font-weight:900;font-size:13px;line-height:15px;box-shadow:0 0 0 2px ${BG}}
`;

  // The scene is painted to the card's edges and 22px past them, in stage units; it
  // hangs from the card's bottom edge. .dwa-bg parts go when the background is off.
  const layer = (art) => `<svg class="dwa-fill" viewBox="-36 -136 284 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${art}</svg>`;
  // The hamster's home: a warm cage with a water bottle, a little house and wood shavings.
  const SCENE = layer(`<defs><linearGradient id="dwaHamWall" gradientUnits="userSpaceOnUse" x1="0" y1="-70" x2="0" y2="158"><stop offset="0" stop-color="#FBE0A6"/><stop offset="1" stop-color="#FEF3D4"/></linearGradient></defs><rect class="dwa-bg" x="-40" y="-190" width="292" height="470" fill="url(#dwaHamWall)"/><g class="dwa-bg"><path d="M-30 -190 V158 M-8 -190 V158 M14 -190 V158 M36 -190 V158 M58 -190 V158 M80 -190 V158 M102 -190 V158 M124 -190 V158 M146 -190 V158 M168 -190 V158 M190 -190 V158 M212 -190 V158 M234 -190 V158" stroke="#FFFFFF" stroke-opacity=".6" stroke-width="2"/>
<g transform="translate(0 14)"><path d="M4 -4 V10 M4 52 V60 L12 68" fill="none" stroke="#A58A5C" stroke-width="3" stroke-linecap="round"/><rect x="-5" y="8" width="18" height="44" rx="6" fill="#E3F1F6" stroke="#8FA9B3" stroke-width="1.400"/><path d="M-4 26 H12 V46 Q12 51 7 51 H1 Q-4 51 -4 46 Z" fill="#9CCBE0"/><rect x="-3" y="4" width="14" height="7" rx="2" fill="#E8654A"/></g>
<path d="M172 160 V124 L198 104 L224 124 V160 Z" fill="#D9A566"/><path d="M166 127 L198 101 L230 127" fill="none" stroke="#B5533C" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M188 160 V142 A10 10 0 0 1 208 142 V160 Z" fill="#6B4526"/>
<rect x="-40" y="156" width="292" height="150" fill="#F6DDAD"/><path d="M-40 156 H252" stroke="#DDB878" stroke-width="2"/><path d="M-28 166 q4 3 9 0 M-4 170 q4 -3 9 0 M26 166 q4 3 9 0 M48 172 q4 -3 9 0 M84 168 q4 3 9 0 M122 172 q4 3 9 0 M156 166 q4 -3 9 0 M184 171 q5 -3 9 0 M214 167 q5 3 9 0 M-12 206 q4 -3 9 0 M176 204 q4 -3 9 0 M206 212 q4 -3 9 0 M150 236 q4 -3 9 0 M190 246 q4 -3 9 0 M-20 250 q4 -3 9 0 M110 252 q4 -3 9 0" fill="none" stroke="#DDB878" stroke-width="1.800" stroke-linecap="round"/>
<path d="M2 150 H34 L30 162 H6 Z" fill="#E8654A"/><path d="M6 150 Q18 140 30 150 Z" fill="#A9713B"/></g>`);
  const CX = 106, CY = 92, R = 56, RD = Math.PI / 180;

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

  // Progress (0..1) through tier j's own amount range.
  function tierP(s, k, j) {
    const lo = j ? s.tiers[j - 1].threshold : 0, hi = s.tiers[j].threshold;
    return hi > lo ? k.clamp((s.shown - lo) / (hi - lo)) : s.shown >= hi ? 1 : 0;
  }

  // The wheel with its per-tier rim arcs, spokes, hamster and speed lines.
  // st carries the wheel angle between frames (it turns faster as the cart grows).
  function wheel(s, k, st) {
    const { f, clamp } = k;
    const n = s.tiers.length, fr = s.progress;
    const b = s.burst, age = b ? b.age : 1e9;
    const dt = st.last ? Math.min(130, Math.max(0, s.t - st.last)) : 16;
    st.last = s.t;
    st.hw = (st.hw + (dt / 16.7) * (0.5 + 4.2 * fr)) % 360;
    const sm = (v) => { const c = clamp(v); return c * c * (3 - 2 * c); };
    const arc = (a0, a1) => `M${f(CX + Math.cos(a0 * RD) * R)} ${f(CY + Math.sin(a0 * RD) * R)} A${R} ${R} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${f(CX + Math.cos(a1 * RD) * R)} ${f(CY + Math.sin(a1 * RD) * R)}`;
    const ph = s.t * (0.006 + 0.012 * fr), GAP = n > 10 ? 2 : 4;
    let arcs = "";
    s.tiers.forEach((x, j) => {
      const p = tierP(s, k, j);
      if (p <= 0) return;
      const a0 = -90 + (j * 360) / n + GAP / 2, a1 = a0 + (360 / n - GAP) * Math.max(0.02, sm(p));
      const sw = 5 + (b && b.index === j && age < 1300 ? 3 * Math.sin(Math.PI * clamp(age / 500)) : 0);
      arcs += `<path d="${arc(a0, a1)}" fill="none" stroke="${ACC}" stroke-width="${f(sw)}" stroke-linecap="round"/>`;
    });
    let lines = "";
    if (fr > 0.15) for (let q = 0; q < 3; q++) lines += `<path d="M${f(70 - q * 7)} ${f(118 + q * 7)} h${f(-6 - 10 * fr)}" fill="none" stroke="${INK}" stroke-width="1.8" stroke-opacity="${(0.15 + 0.35 * Math.abs(Math.sin(s.t * 0.01 + q))).toFixed(2)}" stroke-linecap="round"/>`;
    const hx = 108 + Math.sin(ph * 0.5) * 2, hy = 131 - Math.abs(Math.sin(ph)) * (1 + 2 * fr), hr = -4 - 6 * fr, f1 = Math.sin(ph) * 5;
    const frame = "M106 92 L74 158 M106 92 L138 158 M62 158 H150";
    return `<path d="${frame}" fill="none" stroke="${INK}" stroke-width="6.4" stroke-linecap="round" stroke-linejoin="round"/><path d="${frame}" fill="none" stroke="#C9B48E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="106" cy="92" r="56" fill="#FFFFFF" fill-opacity="0.55" stroke="${INK}" stroke-width="9"/><circle cx="106" cy="92" r="56" fill="none" stroke="#EADFC6" stroke-width="5"/>${arcs}<g transform="rotate(${f(st.hw)} 106 92)"><path d="M106 40 V144 M54 92 H158 M69.2 55.2 L142.8 128.8 M69.2 128.8 L142.8 55.2" stroke="${INK}" stroke-opacity="0.3" stroke-width="2" stroke-linecap="round"/></g><g transform="translate(${f(hx)} ${f(hy)}) rotate(${f(hr)})"><path d="M-12 8 l${f(f1)} 5 M8 8 l${f(-f1)} 5" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/><path d="M-22 -4 Q-22 -18 -4 -18 Q8 -18 14 -14 Q24 -12 24 -2 Q24 9 8 10 H-10 Q-22 9 -22 -4 Z" fill="#F7C98B" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M-14 2 Q-4 9 10 6 Q4 10 -8 10 Q-14 8 -14 2 Z" fill="#FFFFFF" fill-opacity="0.75"/><circle cx="8" cy="-17" r="4.6" fill="#F7C98B" stroke="${INK}" stroke-width="2"/><circle cx="8" cy="-17" r="2" fill="#FF8FA3"/><circle cx="15" cy="-6" r="1.8" fill="${INK}"/><circle cx="23.6" cy="-2.6" r="1.6" fill="#FF8FA3" stroke="${INK}" stroke-width="1"/><circle cx="12" cy="0" r="3" fill="#FF8FA3" fill-opacity="0.6"/><circle cx="-22" cy="-2" r="2.6" fill="#F7C98B" stroke="${INK}" stroke-width="1.6"/></g><circle cx="106" cy="92" r="5" fill="#C9B48E" stroke="${INK}" stroke-width="2.2"/>${lines}`;
  }

  function render(s, k, st) {
    const { f, clamp, out3, esc } = k;
    const n = s.tiers.length;
    const b = s.burst, age = b ? b.age : 1e9;
    const pa = b ? clamp((age - 260) / 520) : 1;
    const footA = b ? clamp((age - 120) / 480) : 1;
    const bursting = (i) => !!(b && b.index === i && age < 1300);
    const popOf = (i) => {
      if (!bursting(i)) return 1;
      const p = clamp(age / 520);
      return 1 + 0.4 * Math.sin(Math.PI * p) * (1 - 0.35 * p);
    };
    const sparks = (i, cx, cy, m, r0, r1, cols) => {
      if (!bursting(i)) return "";
      let o = "";
      for (let j = 0; j < m; j++) {
        const pr = clamp((age - (j % 2) * 40) / 560), a = (j / m) * Math.PI * 2 + 0.3, d0 = r0 + (r1 - r0) * out3(pr), L = 6 * (1 - pr) + 1.5;
        o += `<path d="M${f(cx + Math.cos(a) * d0)} ${f(cy + Math.sin(a) * d0)} L${f(cx + Math.cos(a) * (d0 + L))} ${f(cy + Math.sin(a) * (d0 + L))}" stroke="${cols[j % cols.length]}" stroke-width="2" stroke-linecap="round" fill="none" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(3)}"/>`;
      }
      return o;
    };

    // Labels sit along the bottom (22..190 for 7 tiers), centred for fewer.
    const lx = (j) => (n === 1 ? 106 : 22 + (j * 168) / (n - 1));
    const lw = n > 1 ? Math.min(30, 168 / (n - 1)) : 30;
    let rays = "", labels = "";
    s.tiers.forEach((x, j) => {
      const a = (-90 + ((j + 0.5) * 360) / n) * RD;
      rays += sparks(j, CX + Math.cos(a) * R, CY + Math.sin(a) * R, 8, 14, 26, [ACC, "#FFC93C", INK]);
      let st2 = `left:${f(lx(j) - lw / 2)}px;top:180px;width:${f(lw)}px;transform-origin:center;transform:scale(${popOf(j).toFixed(3)});`;
      if (x.current) st2 += `color:${BG};background:${ACC};border-radius:9px`;
      else if (x.reached) st2 += `color:${INK}`;
      else st2 += `color:${INK};opacity:${x.next ? (0.75 + 0.25 * pa).toFixed(2) : 0.55}`;
      labels += `<span class="dwa-lbl" style="${st2}">${esc(x.label)}</span>`;
    });

    const confetti = confettiAt(s, k, 10, 224, 60, 55, [ACC, "#FFC93C", INK, "#7FC8F8", "#F0508A"]);
    const head = b && age < 520 ? 1 + 0.18 * Math.sin(Math.PI * (age / 520)) : 1;
    const topLabel = s.tiers[n - 1].label;
    const headText = s.current ? `${esc(s.current.label)} off` : `Unlock ${esc(s.tiers[0].label)} off`;
    const foot = s.next
      ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span style="font-size:11px;line-height:1.4">faster at <b style="color:#9A4E08">${esc(s.next.label)}</b></span>`
      : `<span class="dwa-max">Top speed! ${esc(topLabel)} off</span><span style="font-size:10px;line-height:1.5">best price unlocked</span>`;

    return `<div class="dwa-card dwa-clear">${SCENE}
<div class="dwa-confetti">${confetti}</div>
<div class="dwa-head">
  <div style="display:flex;flex-direction:column"><span class="dwa-now" style="font-size:${s.current ? 30 : 18.6}px;transform:scale(${head.toFixed(3)})">${headText}</span><span class="dwa-sub">Faster per tier</span></div>
  <span class="dwa-x" data-dwa-close><svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"><path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5"/></svg></span>
</div>
<div class="dwa-stage">
  <svg width="212" height="206" viewBox="0 0 212 206">
    ${wheel(s, k, st)}
    ${rays}
  </svg>
  ${labels}
</div>
<div class="dwa-foot" style="opacity:${footA.toFixed(3)};transform:translateY(${(6 * (1 - out3(footA))).toFixed(1)}px)">${foot}</div>
</div>`;
  }

  // Closed state: the wheel and hamster, scaled down (no chip in this design).
  function mini(s, k, st) {
    const { f, clamp, out3, esc } = k;
    const b = s.burst, age = b ? b.age : 1e9;
    const bursting = (i) => !!(b && b.index === i && age < 1300);
    const pop = bursting(s.index) ? 1 + 0.4 * Math.sin(Math.PI * clamp(age / 520)) * (1 - 0.35 * clamp(age / 520)) : 1;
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
  <g transform="translate(38 36) scale(0.38) translate(-106 -98)">${wheel(s, k, st)}</g>
  ${rays}
</svg>
<span class="dwa-mconf">${confettiAt(s, k, 14, 48, 20, 26, [ACC, "#E8B04A", "#F0A8B8", "#7FB3C8"])}</span>
<span class="dwa-mlbl" style="transform:translateX(-50%) scale(${head.toFixed(3)})">${esc(s.current ? s.current.label : "0%")} off</span>
</span>`;
  }

  function mount(root, ctx) {
    const st = { hw: 0, last: 0 };
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "pa-hamster",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Nunito:wght@900&family=DM+Sans:wght@500;700&display=swap",
      base: 0,
      span: 140,
      minGap: 20,
      idleMs: 120,
      render: (s, k) => render(s, k, st),
      mini: (s, k) => mini(s, k, st),
      pill: () => ({ fill: ACC, text: INK }),
    });
  }

  window.DiscountWidgets.register("pa-hamster", { mount });
})();
