/*
  Renderer: bs-cof-pour ("Coffee: pour a cup").
  A kettle pours coffee into a glass mug; the level climbs a tier mark at a
  time and steam curls off it. The closed badge is the same mug, small.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#2B1D14";
  const PAPER = "#F5EFE8";
  const ACC = "#B4612E";
  const HEAT = [[0, [74, 140, 255]], [0.35, [150, 96, 240]], [0.65, [240, 80, 138]], [0.85, [240, 80, 50]], [1, [226, 46, 34]]];
  const HF = "'Abril Fatface',Georgia,serif";
  const STAR = "M0 -6 L1.7 -1.7 L6 0 L1.7 1.7 L0 6 L-1.7 1.7 L-6 0 L-1.7 -1.7 Z";

  const CSS = `
.dwa-bs-cof-pour .dwa-card{position:relative;box-sizing:border-box;width:240px;padding:12px 14px 12px;display:flex;flex-direction:column;gap:4px;border-radius:24px;box-shadow:0 18px 40px rgba(0,0,0,.16);color:${INK};font-family:'DM Sans',system-ui,sans-serif}
.dwa-bs-cof-pour .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-bs-cof-pour .dwa-confetti span{position:absolute}
.dwa-bs-cof-pour .dwa-head{display:flex;align-items:flex-start;justify-content:space-between;padding:2px 2px 0;position:relative;z-index:2}
.dwa-bs-cof-pour .dwa-now{font-family:${HF};font-weight:400;font-size:30px;line-height:1.08;color:${INK};transform-origin:left center;white-space:nowrap}
.dwa-bs-cof-pour .dwa-sub{margin-top:3px;font-size:10px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;opacity:.75}
.dwa-bs-cof-pour .dwa-x{width:26px;height:26px;margin:-2px -2px 0 0;display:flex;align-items:center;justify-content:center}
.dwa-bs-cof-pour .dwa-x:hover{opacity:.7}
.dwa-bs-cof-pour .dwa-stage{position:relative;width:212px;height:206px}
.dwa-bs-cof-pour .dwa-stage>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-bs-cof-pour .dwa-lbl{position:absolute;top:180px;box-sizing:border-box;padding:0 2px;white-space:nowrap;text-align:center;font-family:${HF};font-weight:400;font-size:12px;line-height:18px;transform-origin:center}
.dwa-bs-cof-pour .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center;padding:0 2px}
.dwa-bs-cof-pour .dwa-big{font-family:${HF};font-weight:700;font-size:19px;line-height:1.05;font-variant-numeric:tabular-nums}
.dwa-bs-cof-pour .dwa-max{font-family:${HF};font-weight:700;font-size:16px;line-height:1.1;color:#8A4318}
.dwa-bs-cof-pour .dwa-mbadge{position:relative;width:84px;height:84px;flex:none}
.dwa-bs-cof-pour .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-bs-cof-pour .dwa-mconf{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none}
.dwa-bs-cof-pour .dwa-mconf span{position:absolute}
.dwa-bs-cof-pour .dwa-mlbl{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:${ACC};color:${PAPER};text-align:center;font-family:${HF};font-weight:400;font-size:13px;line-height:15px;box-shadow:0 0 0 2px ${PAPER};white-space:nowrap}
`;

  // The scene is painted to the card's edges and 22px past them, in stage units; it
  // hangs from the card's bottom edge. .dwa-bg parts go when the background is off.
  const layer = (art) => `<svg class="dwa-fill" viewBox="-36 -136 284 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${art}</svg>`;
  // A warm cafe wall and the wooden counter the mug stands on.
  const SCENE = layer(`<g class="dwa-bg"><defs><linearGradient id="dwaCofWall" gradientUnits="userSpaceOnUse" x1="0" y1="-70" x2="0" y2="156"><stop offset="0" stop-color="#F3DFC4"/><stop offset="1" stop-color="#E9C9A3"/></linearGradient></defs><rect class="dwa-bg" x="-40" y="-190" width="292" height="470" fill="url(#dwaCofWall)"/><circle cx="90" cy="92" r="84" fill="#F9EBD6" fill-opacity=".7"/><rect x="-40" y="156" width="292" height="150" fill="#F1DCBC"/><path d="M-40 156 H252" stroke="#B98A5A" stroke-width="2.4"/><path d="M-14 171 q30 -3 58 0 M140 170 q36 -3 74 0 M20 206 q60 -4 120 0 M150 244 q30 -3 60 0" fill="none" stroke="#DDBF94" stroke-width="1.5" stroke-linecap="round"/><g transform="translate(172 166) rotate(20)"><ellipse rx="4.6" ry="3.1" fill="#7A4524"/><path d="M-4 0 Q-1 -1.600 0 0 Q1 1.600 4 0" fill="none" stroke="#4A2C1A" stroke-width=".9"/></g><g transform="translate(184 170) rotate(-30)"><ellipse rx="4.6" ry="3.1" fill="#7A4524"/><path d="M-4 0 Q-1 -1.600 0 0 Q1 1.600 4 0" fill="none" stroke="#4A2C1A" stroke-width=".9"/></g><g transform="translate(8 167) rotate(-15)"><ellipse rx="4.6" ry="3.1" fill="#7A4524"/><path d="M-4 0 Q-1 -1.600 0 0 Q1 1.600 4 0" fill="none" stroke="#4A2C1A" stroke-width=".9"/></g></g>`);

  // Burst helpers shared by the card and the closed badge (s.tiers indexes).
  function burstKit(s, k) {
    const b = s.burst, age = b ? b.age : 1e9;
    const bursting = (i) => !!(b && b.index === i && age < 1300);
    const popOf = (i) => {
      if (!bursting(i)) return 1;
      const p = k.clamp(age / 520);
      return 1 + 0.4 * Math.sin(Math.PI * p) * (1 - 0.35 * p);
    };
    return { b, age, bursting, popOf };
  }

  // Top-tier confetti: n pieces launched from x0a..x0a+x0w at y0.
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
      const w = 5 + Math.round(r2(i, 7) * 4), h = i % 3 === 0 ? w : w + 3;
      const rad = [8, 10, 11, 12].map((j) => Math.round(1 + r2(i, j) * 4) + "px").join(" ");
      o += `<span style="left:${xx.toFixed(1)}px;top:${yy.toFixed(1)}px;width:${w}px;height:${h}px;border-radius:${rad};background:${cols[i % cols.length]};box-shadow:inset 0 0 0 1px rgba(27,27,58,.35);opacity:${op.toFixed(3)};transform:rotate(${rot.toFixed(0)}deg) scaleX(${flip})"></span>`;
    }
    return o;
  }

  // Scene progress. The design's tiers are evenly spaced, so the drawing
  // moves by tiers: p is the eased fill of each tier, averaged (0..1).
  function kitOf(s, k) {
    const { clamp } = k;
    const n = s.tiers.length;
    const sm = (v) => { const c = clamp(v); return c * c * (3 - 2 * c); };
    const P = (j) => {
      const lo = j ? s.tiers[j - 1].threshold : 0, hi = s.tiers[j].threshold;
      return clamp((s.shown - lo) / (hi - lo || 1));
    };
    let qC = 0, qNx = -1;
    for (let j = 0; j < n; j++) {
      qC += sm(P(j));
      if (qNx < 0 && P(j) < 1) qNx = j;
    }
    const p = qC / n, lr = (a, c, q) => a + (c - a) * q;
    const mx = (a, c, q) => {
      const A = parseInt(a.slice(1), 16), C = parseInt(c.slice(1), 16);
      const ch = (sh) => Math.round(lr((A >> sh) & 255, (C >> sh) & 255, clamp(q))).toString(16).padStart(2, "0");
      return "#" + ch(16) + ch(8) + ch(0);
    };
    return {
      n, P, p, qNx, lr, mx, t: s.t,
      done: qNx < 0,
      qPu: 0.5 + 0.5 * Math.sin(s.t * 0.004),
      H: (i) => k.mix(HEAT, i / n), // i = 1..n
      sg: (a, c) => sm((p - a) / (c - a)),
    };
  }

  // A tier mark per tier at q(j) = [x, y]; the next one pulses.
  function marks(K, k, q) {
    const { f } = k;
    // Shrink the marks when many tiers crowd them (design: ~13px apart).
    const a0 = q(0), a1 = K.n > 1 ? q(1) : [a0[0], a0[1] + 13];
    const sc = Math.min(1, Math.hypot(a1[0] - a0[0], a1[1] - a0[1]) / 12);
    let o = "";
    for (let j = 0; j < K.n; j++) {
      const [x, y] = q(j), on = K.P(j) >= 1, nx = j === K.qNx;
      o += `<circle cx="${f(x)}" cy="${f(y)}" r="${f((nx ? 3.2 + K.qPu * 1.4 : 3) * sc)}" stroke-width="${f(1.3 * Math.max(0.75, sc))}" fill="${on ? K.H(j + 1) : nx ? ACC : "#FFFFFF"}" stroke="${INK}" opacity="${on || nx ? 1 : 0.75}"/>`;
    }
    return o;
  }

  // Twinkling sparkles once every tier is reached.
  function stars(K, k, zQ) {
    if (!K.done) return "";
    const { f } = k;
    let o = "";
    for (let j = 0; j < 7; j++) {
      const q = zQ(j), tw = 0.55 + 0.45 * Math.sin(K.t * 0.005 + j * 1.7);
      o += `<path transform="translate(${f(q[0])} ${f(q[1])}) scale(${f(tw * 0.5)})" d="${STAR}" fill="#FFFFFF" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>`;
    }
    return o;
  }

  // The drawing in the card's 212x206 space; the badge draws it scaled down.
  // pre keeps the card's and the badge's SVG ids apart.
  function scene(s, k, K, pre) {
    const { f } = k;
    const { n, p, t, done, lr, mx, sg } = K;
    // A kettle pours into a glass mug: the coffee rises to the next tier
    // mark, steam curls once it's going, and the kettle sits level when full.
    const ly = lr(156, 100, p), ka = done ? 0 : -28 + Math.sin(t * 0.004) * 1.5, kr = (ka * Math.PI) / 180;
    const tip = [150 - 58 * Math.cos(kr) + 20 * Math.sin(kr), 54 - 58 * Math.sin(kr) - 20 * Math.cos(kr)];
    const st = done ? "" : `<path d="M${f(tip[0])} ${f(tip[1])} Q${f(tip[0] - 4)} ${f((tip[1] + ly) / 2)} ${f(88 + Math.sin(t * 0.01))} ${f(ly)}" fill="none" stroke="#D7EBF5" stroke-width="3.4" stroke-linecap="round"/>`;
    let gr = "", sm = "";
    if (p < 0.1) for (let i = 0; i < 8; i++) gr += `<circle cx="${70 + ((i * 7) % 32)}" cy="${f(156 + (i % 2) * 2)}" r="1.6" fill="#6B3E1E" opacity="0.9"/>`;
    if (p > 0.1) {
      for (let i = 0; i < 3; i++) {
        const q = (t * 0.0009 + i / 3) % 1;
        sm += `<path d="M${72 + i * 14} ${f(ly - 8 - q * 30)} q5 -6 0 -12 q-5 -6 0 -12" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity="${((1 - q) * 0.75).toFixed(2)}"/>`;
      }
    }
    const MUG = "M50 96 V146 Q50 162 66 162 H106 Q122 162 122 146 V96 Z";
    const HND = "M122 108 Q142 108 142 126 Q142 144 122 144";
    const SPOUT = "M-20 10 Q-36 8 -44 -8 Q-50 -20 -58 -20";
    return `<defs><clipPath id="${pre}mg"><path d="${MUG}"/></clipPath></defs><ellipse cx="86" cy="165" rx="44" ry="4" fill="${INK}" opacity="0.10"/><path d="${MUG}" fill="#EEF4F6" fill-opacity="0.7"/><g clip-path="url(#${pre}mg)"><rect x="46" y="${f(ly)}" width="80" height="70" fill="#4A2C1A"/></g><path d="${MUG}" fill="none" stroke="${INK}" stroke-width="2.2"/><path d="M58 104 V146" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.7"/><path d="${HND}" fill="none" stroke="${INK}" stroke-width="7"/><path d="${HND}" fill="none" stroke="#EEF4F6" stroke-width="4"/><ellipse cx="86" cy="96" rx="36" ry="8" fill="none" stroke="${INK}" stroke-width="2"/><ellipse cx="86" cy="${f(ly)}" rx="35" ry="7" fill="#5A3622"/><ellipse cx="86" cy="${f(ly)}" rx="35" ry="7" fill="none" stroke="#C89B6A" stroke-width="${f(1 + 3 * p)}" opacity="0.9"/>${gr}${st}<g transform="translate(150 54) rotate(${f(ka)})"><path d="M-22 -12 Q-24 18 -14 22 H18 Q26 18 24 -12 Q22 -22 0 -22 Q-20 -22 -22 -12 Z" fill="#E7E3DC" stroke="${INK}" stroke-width="2"/><rect x="-12" y="-30" width="24" height="8" rx="3" fill="#2A2420" stroke="${INK}" stroke-width="1.6"/><path d="M22 -10 Q40 -8 36 8 Q34 16 24 14" fill="none" stroke="#2A2420" stroke-width="5" stroke-linecap="round"/><path d="${SPOUT}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="${SPOUT}" fill="none" stroke="#E7E3DC" stroke-width="3" stroke-linecap="round"/></g>${sm}${marks(K, k, (j) => [36, lr(156, 100, (j + 1) / n)])}${stars(K, k, (q) => [60 + ((q * 23) % 56), 104 + ((q * 13) % 50)])}`;
  }

  // Burst sparks centre for tier j.
  const sparkAt = (K, j) => [86, K.lr(156, 100, (j + 0.5) / K.n)];

  // Label slots: the design's 22 + j*28 row, centred: spread wider for
  // fewer tiers and across the whole stage (narrower pills) for more.
  const slots = (n) => {
    const g = n > 1 ? Math.min(56, 200 / (n - 1)) : 56;
    return { g, X: (j) => 106 + (j - (n - 1) / 2) * g };
  };

  function render(s, k) {
    const { f, clamp, out3, esc } = k;
    const n = s.tiers.length;
    const { b, age, bursting, popOf } = burstKit(s, k);
    const pa = b ? clamp((age - 260) / 520) : 1;
    const footA = b ? clamp((age - 120) / 480) : 1;
    const K = kitOf(s, k);
    const { g, X } = slots(n);
    const sparks = (i, cx, cy, m, r0, r1, cols) => {
      if (!bursting(i)) return "";
      let o = "";
      for (let j = 0; j < m; j++) {
        const pr = clamp((age - (j % 2) * 40) / 560), a = (j / m) * Math.PI * 2 + 0.3, d0 = r0 + (r1 - r0) * out3(pr), L = 6 * (1 - pr) + 1.5;
        o += `<path d="M${f(cx + Math.cos(a) * d0)} ${f(cy + Math.sin(a) * d0)} L${f(cx + Math.cos(a) * (d0 + L))} ${f(cy + Math.sin(a) * (d0 + L))}" stroke="${cols[j % cols.length]}" stroke-width="2" stroke-linecap="round" fill="none" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(3)}"/>`;
      }
      return o;
    };

    let rays = "", labels = "";
    const lw = Math.min(30, g + 2), small = g < 31;
    s.tiers.forEach((x, i) => {
      const c = sparkAt(K, i);
      rays += sparks(i, c[0], c[1], 8, 14, 26, [ACC, "#FFC93C", INK]);
      let st = `left:${f(X(i))}px;min-width:${f(lw)}px;${small ? "min-width:20px;padding:0 2px;font-size:10px;letter-spacing:-.4px;" : ""}transform:translateX(-50%) scale(${popOf(i).toFixed(3)});`;
      if (x.current) st += `color:${PAPER};background:${ACC};border-radius:9px`;
      else if (x.reached) st += `color:${INK}`;
      else st += `color:${INK};opacity:${x.next ? (0.75 + 0.25 * pa).toFixed(2) : 0.55}`;
      labels += `<span class="dwa-lbl" style="${st}">${esc(x.label)}</span>`;
    });

    const confetti = confettiAt(s, k, 10, 224, 60, 55, [ACC, "#FFC93C", INK, "#7FC8F8", "#F0508A"]);
    const head = b && age < 520 ? 1 + 0.18 * Math.sin(Math.PI * (age / 520)) : 1;
    const foot = s.next
      ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span style="font-size:11px;line-height:1.4">fuller at <b style="color:#8A4318">${esc(s.next.label)}</b></span>`
      : `<span class="dwa-max">Fresh cup! Best price</span><span style="font-size:10px;line-height:1.5">best price unlocked</span>`;

    return `<div class="dwa-card dwa-clear">${SCENE}
<div class="dwa-confetti">${confetti}</div>
<div class="dwa-head">
  <div style="display:flex;flex-direction:column"><span class="dwa-now" style="font-size:${s.current ? 30 : f(30 * 0.62)}px;transform:scale(${head.toFixed(3)})">${esc(s.current ? s.current.label + " off" : "Unlock " + s.tiers[0].label + " off")}</span><span class="dwa-sub">Fuller per tier</span></div>
  <span class="dwa-x" data-dwa-close><svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"><path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5"/></svg></span>
</div>
<div class="dwa-stage">
  <svg width="212" height="206" viewBox="0 0 212 206">
    ${scene(s, k, K, "dwa-bs-cof-pour-")}
    ${rays}
  </svg>
  ${labels}
</div>
<div class="dwa-foot" style="opacity:${footA.toFixed(3)};transform:translateY(${(6 * (1 - out3(footA))).toFixed(1)}px)">${foot}</div>
</div>`;
  }

  // Closed badge (no chip): the same drawing, small, with the current
  // discount in a pill below. The host wraps it in the dwa-mini button.
  function mini(s, k) {
    const { f, clamp, out3, esc } = k;
    const { b, age, bursting, popOf } = burstKit(s, k);
    const cur = s.index, hot = cur >= 0 && bursting(cur);
    let rays = "";
    if (hot) {
      const cols = [ACC, "#E8B04A", "#F0A8B8"];
      for (let j = 0; j < 10; j++) {
        const pr = clamp((age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    const conf = confettiAt(s, k, 14, 48, 20, 26, [ACC, "#E8B04A", "#F0A8B8", "#7FB3C8"]);
    const pop = hot ? popOf(cur) * 0.5 + 0.5 : 1;
    const head = b && age < 520 ? 1 + 0.18 * Math.sin(Math.PI * (age / 520)) : 1;
    const label = esc(s.current ? s.current.label : "0%");
    return `<span class="dwa-mbadge" style="transform:scale(${pop.toFixed(3)})">
<svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true">
<g transform="translate(38 36) scale(0.36) translate(-100 -104)">${scene(s, k, kitOf(s, k), "dwa-bs-cof-pour-m-")}</g>
${rays}
</svg>
<span class="dwa-mconf">${conf}</span>
<span class="dwa-mlbl" style="transform:translateX(-50%) scale(${head.toFixed(3)})">${label} off</span>
</span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "bs-cof-pour",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Abril+Fatface&family=DM+Sans:wght@500;700&display=swap",
      base: 22,
      span: 168,
      minGap: 28,
      // The scene loops (stirring, steam, wobble) and the next mark pulses.
      idleMs: 120,
      render,
      mini,
      pill: () => ({ fill: ACC, text: INK }),
    });
  }

  window.DiscountWidgets.register("bs-cof-pour", { mount });
})();
