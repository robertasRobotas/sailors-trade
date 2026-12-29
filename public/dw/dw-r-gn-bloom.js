/*
  Renderer: gn-bloom ("Growing grove").
  A landscape painted to the card edges: one tree grows with the cart.
  Its trunk gets taller and thicker, branches sprout one after another, each
  grows a leaf pad, and fruit ripens late. Tier labels sit on the left with
  dotted lines at the height the tree has to reach; the sun crosses the sky,
  clouds drift, and at the top tier birds fly by and leaves scatter.
  The closed badge is the same tree on a little hill.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#1F2A18";
  const PAPER = "#FBF5E6";
  const RED = "#9A3214";
  const COLS = ["#4E8F4A", "#2F7A5C", "#6FA545", "#3C8468", "#5B9A3E", "#2E6E52", "#E8744F"];
  const GREENS = ["#2F7A5C", "#4E8F4A", "#3C8468", "#6FA545", "#2E6E52"];
  const SERIF = "'Fraunces',Georgia,serif";
  // Ground point of the tree, and the tree-top height range (px above ground).
  const GX = 124, GY = 148, FULL = 126, BASE = 16.5, SPAN = 109.5;

  const CSS = `
.dwa-gn-bloom .dwa-card{position:relative;box-sizing:border-box;width:236px;padding:14px 16px 12px;border-radius:24px;box-shadow:0 18px 40px rgba(60,45,15,.28);color:${INK};display:flex;flex-direction:column;gap:6px;overflow:visible;font-family:'Work Sans',system-ui,sans-serif}
.dwa-gn-bloom .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-gn-bloom .dwa-confetti span{position:absolute}
.dwa-gn-bloom .dwa-head{display:flex;align-items:flex-start;justify-content:space-between;position:relative;z-index:2}
.dwa-gn-bloom .dwa-now{font-family:${SERIF};font-style:italic;font-weight:700;font-size:26px;line-height:.95;transform-origin:left center;white-space:nowrap}
.dwa-gn-bloom .dwa-x{width:28px;height:28px;margin:-4px -6px 0 0;display:flex;align-items:center;justify-content:center}
.dwa-gn-bloom .dwa-x:hover{opacity:.7}
.dwa-gn-bloom .dwa-stage{position:relative;width:208px;height:176px;margin:0 -2px}
/* Background off: the sun and clouds stay; cream clouds would vanish on a white
   page, so they turn pale blue, and they fade out at the sides. */
[data-dw-root][data-nobg] .dwa-gn-bloom .dwa-clouds{mask:url(#dwa-gn-bloom-fade)}
[data-dw-root][data-nobg] .dwa-gn-bloom .dwa-clouds path{fill:#C5DAF1}
/* Background off: the land is cut to the drawing's own box, not the card. */
[data-dw-root][data-nobg] .dwa-gn-bloom .dwa-land{clip-path:url(#dwa-gn-bloom-land)}
.dwa-gn-bloom .dwa-lbl{position:absolute;left:8px;min-width:30px;box-sizing:border-box;padding:0 2px;height:14px;border-radius:7px;text-align:center;font-size:10.5px;line-height:14px;font-weight:700;color:${INK};white-space:nowrap}
.dwa-gn-bloom .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center}
.dwa-gn-bloom .dwa-big{font-family:${SERIF};font-style:italic;font-weight:700;font-size:20px;line-height:1}
.dwa-gn-bloom .dwa-small{font-size:12px;line-height:1.4}
.dwa-gn-bloom .dwa-mbadge{position:relative;width:84px;height:84px;flex:none}
.dwa-gn-bloom .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-gn-bloom .dwa-mlbl{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:#3C7A3A;color:#FFFFFF;text-align:center;font-family:${SERIF};font-style:italic;font-weight:700;font-size:13px;line-height:15px;transform:translateX(-50%);box-shadow:0 0 0 2px ${PAPER};white-space:nowrap}
`;

  const r2 = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };
  // The scene is painted to the card's edges and 22px past them, in stage units; it
  // hangs from the card's bottom edge. .dwa-bg parts go when the background is off.
  const layer = (art) => `<svg class="dwa-fill" viewBox="-36 -164 280 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${art}</svg>`;
  const hy = (x) => 128 - 9 * Math.sin((x / 208) * Math.PI * 0.9 + 0.3);

  function confettiAt(s, x0a, x0w, y0, n, cols) {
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

  // Tree growth 0..1: follows the tier marks, so the crown reaches a mark as
  // its tier unlocks.
  const growth = (s, k) => k.clamp((s.y(s.shown) - BASE) / SPAN);
  const finalOf = (s) => {
    const b = s.burst, age = b ? b.age : 1e9;
    const isFinal = !!(b && s.top && age < 1400);
    return { isFinal, age, pop: isFinal ? 1 + 0.22 * Math.sin(Math.PI * Math.max(0, Math.min(1, age / 560))) : 1 };
  };

  // The tree itself (drawn around its ground point), from growth g.
  function tree(g, k) {
    const { f, clamp } = k;
    const es = (v) => v * v * (3 - 2 * v);
    const Ht = 12 + 96 * g, wb = 1.6 + 6 * g, wt = 0.9 + 1.4 * g, bend = -5 * g, tipX = 3 * g;
    const P = (u) => { const q = 1 - u; return [2 * q * u * bend + u * u * tipX, -(2 * q * u * Ht / 2 + u * u * Ht)]; };
    const trunkD = `M${f(-wb)} 0 Q${f(bend - wb * 0.45)} ${f(-Ht / 2)} ${f(tipX - wt)} ${f(-Ht)} L${f(tipX + wt)} ${f(-Ht)} Q${f(bend + wb * 0.5)} ${f(-Ht / 2)} ${f(wb)} 0 Q0 ${f(1.5 + g)} ${f(-wb)} 0 Z`;
    const trunkHi = `M${f(-wb * 0.45)} -2 Q${f(bend - wb * 0.1)} ${f(-Ht / 2)} ${f(tipX - wt * 0.3)} ${f(-Ht * 0.92)}`;
    const shadowD = `M0 -1 L${f(8 + 38 * g)} -2.5 Q${f(14 + 42 * g)} 1 ${f(8 + 38 * g)} 4.5 L0 2.5 Z`;
    const BR = [[0.40, -1, 30, 0.50, 0.16], [0.52, 1, 28, 0.55, 0.28], [0.64, -1, 24, 0.62, 0.42], [0.76, 1, 20, 0.70, 0.54], [0.88, -1, 14, 0.85, 0.66]];
    const blob = (cx, cy, rx, ry, j) => {
      const pts = [];
      for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, w = 1 + (r2(i, j) - 0.5) * 0.2; pts.push([cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w]); }
      return k.smooth(pts, true);
    };
    let branchD = "", hatchD = "", clumps = "";
    const pads = [];
    const clump = (d, c) => { clumps += `<path d="${d}" fill="${c}"/>`; };
    BR.forEach((q, i) => {
      const bg = es(clamp((g - q[4]) / 0.3));
      if (bg <= 0.01) return;
      const o = P(q[0]), L = q[2] * bg * (0.75 + 0.25 * g), ex = o[0] + q[1] * L * Math.cos(q[3]), ey = o[1] - L * Math.sin(q[3]);
      branchD += `M${f(o[0])} ${f(o[1])} Q${f(o[0] + q[1] * L * 0.55)} ${f(o[1] - L * 0.1)} ${f(ex)} ${f(ey)} `;
      pads.push({ x: ex + q[1] * 2, y: ey - 3, r: (4 + 9.5 * g) * bg, k: i });
    });
    pads.forEach((c) => {
      clump(blob(c.x - c.r * 0.5, c.y + c.r * 0.25, c.r * 0.9, c.r * 0.62, 50 + c.k), GREENS[(c.k + 2) % 5]);
      clump(blob(c.x + c.r * 0.2, c.y - c.r * 0.1, c.r * 1.15, c.r * 0.78, 60 + c.k), GREENS[c.k % 5]);
    });
    const tr = 4.5 + 15.5 * g, tp = P(1), tc = { x: tp[0], y: tp[1] - tr * 0.15, r: tr, k: 9 };
    clump(blob(tc.x - tr * 0.75, tc.y + tr * 0.3, tr * 0.8, tr * 0.6, 71), GREENS[0]);
    clump(blob(tc.x + tr * 0.8, tc.y + tr * 0.2, tr * 0.75, tr * 0.58, 72), GREENS[2]);
    clump(blob(tc.x, tc.y - tr * 0.2, tr * 1.05, tr * 0.95, 73), GREENS[1]);
    pads.concat([tc]).forEach((c) => {
      if (c.r < 5) return;
      for (let j = 0; j < 3; j++) hatchD += `M${f(c.x + c.r * (0.25 + 0.22 * j))} ${f(c.y - c.r * 0.35 + j * c.r * 0.3)} l${f(c.r * 0.22)} ${f(c.r * 0.3)} `;
    });
    const FR = [[9, -0.3, -0.5], [1, 0.3, 0.1], [9, 0.45, 0.2], [0, -0.2, 0.1], [9, -0.5, 0.25], [2, 0.1, 0], [3, -0.1, 0.1], [9, 0.05, 0.45]];
    let blossoms = "";
    FR.forEach((q, i) => {
      const c = q[0] === 9 ? tc : pads.find((x) => x.k === q[0]);
      if (!c) return;
      const st = 0.3 + i * 0.03, gg = clamp((g - st) / (1 - st)), rr = 5.4 * Math.pow(gg, 0.6) * Math.min(1, c.r / 9);
      if (rr < 0.05) return;
      blossoms += `<circle cx="${f(c.x + q[1] * c.r * 1.2)}" cy="${f(c.y + q[2] * c.r)}" r="${f(rr)}" fill="${i % 3 === 0 ? "#F7D774" : i % 2 ? "#F2A0B5" : "#E8744F"}"/>`;
    });
    return `<path d="${shadowD}" fill="#24331F" fill-opacity="0.32"/>
<path d="${branchD}" fill="none" stroke="#7A4420" stroke-width="${f(1 + 2.2 * g)}" stroke-linecap="round"/>
<path d="${trunkD}" fill="#8F4F24"/>
<path d="${trunkHi}" fill="none" stroke="#E0953F" stroke-opacity="0.85" stroke-width="${f(0.5 + 1.6 * g)}" stroke-linecap="round"/>
${clumps}<path d="${hatchD}" fill="none" stroke="#16301F" stroke-opacity="0.34" stroke-width="1.3" stroke-linecap="round"/>
${blossoms}`;
  }

  function render(s, k) {
    const { f, clamp, out3, esc } = k;
    const t = s.t, n = s.tiers.length;
    const b = s.burst, age = b ? b.age : 1e9;
    const footA = b ? clamp((age - 120) / 480) : 1;
    const fr = clamp(s.progress), g = growth(s, k);
    const fin = finalOf(s);

    let hill = "M-40 " + f(hy(-40)), bush = "M-42 " + f(hy(-42));
    for (let x = -32; x <= 248; x += 8) hill += ` L${x} ${f(hy(x))}`;
    hill += " L248 260 L-40 260 Z";
    for (let x = -36; x <= 246; x += 6) {
      const up = x > 40 && x < 96 ? 0 : 3 + r2(x, 71) * 5;
      bush += ` Q${x - 3} ${f(hy(x - 3) - up * 1.6)} ${x} ${f(hy(x) - up * 0.4)}`;
    }
    bush += " L246 150 L-42 150 Z";
    const crownD = (j) => {
      const pts = [];
      for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, w = 1 + (r2(i, 20 + j) - 0.5) * 0.14; pts.push([Math.cos(a) * 9.5 * w, -23 + Math.sin(a) * 13 * w]); }
      return k.smooth(pts, true);
    };
    const backTrees = [[170, 0.5, 5], [188, 0.62, 2], [60, 0.42, 4]]
      .map((q) => `<g transform="translate(${q[0]} ${f(hy(q[0]) + 2)}) scale(${q[1]})"><path d="M0 0 L0 -13" fill="none" stroke="#24331F" stroke-width="2.4" stroke-linecap="round"/><path d="${crownD(q[2])}" fill="${COLS[q[2]]}"/></g>`)
      .join("");

    let lines = "", labels = "";
    s.tiers.forEach((x) => {
      const my = GY - x.y;
      const o = x.reached ? 0 : x.next ? 0.6 : 0.3;
      lines += `<path d="M42 ${f(my)} L${GX - 4} ${f(my)}" fill="none" stroke="${INK}" stroke-opacity="${o}" stroke-width="1.1" stroke-dasharray="1.5 3" stroke-linecap="round"/>`;
      labels += `<span class="dwa-lbl" style="top:${f(my - 7)}px;background:${x.reached ? "#F7D774" : PAPER};opacity:${x.reached || x.next ? 1 : 0.82}">${esc(x.label)}</span>`;
    });

    let bits = "";
    if (fin.isFinal) {
      const p = clamp((age - 60) / 900), topY = GY - FULL * 0.78;
      for (let m = 0; m < 14; m++) {
        const aa = -Math.PI / 2 + (r2(m, 40) - 0.5) * 3.4, dd = 24 + 44 * out3(p) * (0.5 + r2(m, 41)), cx = GX + Math.cos(aa) * dd, cy = topY + Math.sin(aa) * dd + 18 * p * p, rr = 1.8 + r2(m, 42) * 2;
        bits += `<path d="M${f(cx - rr)} ${f(cy)} Q${f(cx)} ${f(cy - rr * 1.4)} ${f(cx + rr)} ${f(cy)} Q${f(cx)} ${f(cy + rr * 1.4)} ${f(cx - rr)} ${f(cy)} Z" fill="${m % 3 ? "#4E8F4A" : "#F7D774"}" fill-opacity="${(1 - p).toFixed(2)}"/>`;
      }
    }
    let birds = "";
    if (!s.next) {
      for (let i = 0; i < 3; i++) {
        const bx = ((t * 0.035 + i * 26) % 330) - 45, by = 30 + i * 9 + Math.sin(t * 0.004 + i) * 3, fl = 2.5 + Math.sin(t * 0.02 + i * 2) * 1.8;
        birds += `<path d="M${f(bx - 5)} ${f(by - fl)} Q${f(bx - 2)} ${f(by - fl - 1)} ${f(bx)} ${f(by)} Q${f(bx + 2)} ${f(by - fl - 1)} ${f(bx + 5)} ${f(by - fl)}" fill="none" stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`;
      }
    }
    const treeTf = `translate(${GX} ${GY}) rotate(${f(Math.sin(t * 0.0014) * (!s.next ? 2 : 0.9))}) scale(${fin.pop.toFixed(4)})`;
    const confetti = confettiAt(s, 10, 216, 90, 60, COLS.concat(["#F7D774", "#F8EEDC"]));
    const foot = s.next
      ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span class="dwa-small">to grow to <b style="color:${RED}">${esc(s.next.label)} off</b></span>`
      : `<span class="dwa-big" style="font-size:17px;line-height:1.05;color:${RED}">Fully grown. Maxed out</span><span class="dwa-small" style="font-size:11px;line-height:1.5">best price unlocked</span>`;

    return `<div class="dwa-card dwa-clear">${layer(`<defs><linearGradient id="dwa-gn-bloom-edge"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".14" stop-color="#fff"/><stop offset=".86" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="dwa-gn-bloom-fade" maskUnits="userSpaceOnUse" x="0" y="0" width="208" height="176"><rect width="208" height="176" fill="url(#dwa-gn-bloom-edge)"/></mask><clipPath id="dwa-gn-bloom-land"><rect x="0" y="0" width="208" height="176" rx="6"/></clipPath></defs><defs><linearGradient id="dwaBloomSky" gradientUnits="userSpaceOnUse" x1="0" y1="-45" x2="0" y2="110"><stop offset="0" stop-color="#7DADE4"/><stop offset="1" stop-color="#CFE3F3"/></linearGradient></defs><rect class="dwa-bg" x="-40" y="-190" width="292" height="470" fill="url(#dwaBloomSky)"/>
<circle cx="${f(22 + 164 * fr)}" cy="${f(66 - 44 * Math.sin(Math.PI * Math.min(1, fr * 0.9)))}" r="12" fill="#F7D774"/>
<g class="dwa-clouds">${[0, -330].map((o) => `<g transform="translate(${f(((t * 0.004) % 330) + o)} 0)"><path d="M-40 34 C-30 24 -8 24 0 31 C10 27 26 30 30 36 C10 40 -22 40 -40 34 Z" fill="#F8EEDC"/><path d="M96 20 C104 13 122 13 130 19 C138 16 150 19 152 24 C134 27 108 27 96 20 Z" fill="#F8EEDC"/></g>`).join("")}</g>
<path class="dwa-bg" d="M-40 92 C-26 84 -12 96 0 98 C18 80 42 82 58 92 C76 70 118 72 136 90 C158 76 190 80 208 94 C222 102 234 96 248 88 L248 150 L-40 150 Z" fill="#F8EEDC"/>
${birds}<g class="dwa-land"><path d="${bush}" fill="#E8744F"/>
<path d="${hill}" fill="#A9B870"/>
<path d="M12 169 C50 163 92 165 130 171 M120 166 C150 162 178 163 200 167" fill="none" stroke="#F8EEDC" stroke-opacity="0.55" stroke-width="1.6" stroke-linecap="round"/>
<path d="M-40 168 C-26 168 -12 163 0 160 C40 150 90 156 130 162 C160 166 190 160 208 156 C222 153 234 154 248 158 L248 260 L-40 260 Z" fill="#8FA255"/></g>
<path class="dwa-bg" d="M-40 184 C10 170 70 174 120 179 C168 183 214 178 248 172 L248 280 L-40 280 Z" fill="#CFDB9E"/><path class="dwa-bg" d="M-8 188 q18 -4 40 -1 M150 190 q26 -2 58 -5 M120 226 q24 -3 52 0" fill="none" stroke="#B3C47C" stroke-width="1.6" stroke-linecap="round"/>
${backTrees}${lines}<g transform="${treeTf}">${tree(g, k)}</g>${bits}`)}
<div class="dwa-confetti">${confetti}</div>
<div class="dwa-head">
  <div style="display:flex;flex-direction:column;gap:2px"><span class="dwa-now" style="transform:scale(${fin.pop.toFixed(3)})">${esc(s.current ? s.current.label : "0%")} off</span></div>
  <span class="dwa-x" data-dwa-close><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"><path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5"/></svg></span>
</div>
<div class="dwa-stage">
  ${labels}
</div>
<div class="dwa-foot" style="opacity:${footA.toFixed(3)};transform:translateY(${(6 * (1 - out3(footA))).toFixed(1)}px)">${foot}</div>
</div>`;
  }

  // Closed badge (no chip): the tree on a small hill under the sun and two
  // clouds; rays when the top tier is reached. The pale clouds get a faint
  // edge so they show on light pages.
  function mini(s, k) {
    const { f, clamp, out3, esc } = k;
    const fr = clamp(s.progress), g = growth(s, k);
    const fin = finalOf(s), age = fin.age;
    let rays = "";
    if (fin.isFinal) {
      const cols = ["#1A1A1A", "#E8B04A", "#F0A8B8"];
      for (let j = 0; j < 10; j++) {
        const pr = clamp((age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    const mTree = `translate(40 66) rotate(${f(Math.sin(s.t * 0.0014) * 1.2)}) scale(${((0.7 - 0.2 * g) * fin.pop).toFixed(4)})`;
    const edge = `stroke="${INK}" stroke-opacity="0.22" stroke-width="0.8"`;
    return `<span class="dwa-mbadge">
<svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true">
<circle cx="${f(16 + 52 * fr)}" cy="${f(22 - 10 * Math.sin(Math.PI * Math.min(1, fr * 0.9)))}" r="8" fill="#F7D774"/>
<path d="M0 30 C3 24 12 23 16 27 C20 23 29 24 31 30 C22 33 8 33 0 30 Z" fill="#FFFDF6" ${edge} transform="translate(0 -12)"/>
<path d="M52 44 C55 39 63 38 67 42 C71 39 80 40 83 45 C74 48 60 48 52 44 Z" fill="#FFFDF6" ${edge} transform="translate(0 -12)"/>
<path d="M4 68 C14 57 66 56 80 67 C72 76 12 77 4 68 Z" fill="#A9B870"/>
<path d="M14 70 C30 66 52 66 70 69" fill="none" stroke="#8FA255" stroke-width="1.6" stroke-linecap="round"/>
<g transform="${mTree}">${tree(g, k)}</g>
</svg>
<svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true" style="pointer-events:none">${rays}</svg>
<span class="dwa-mlbl">${esc(s.current ? s.current.label : "0%")} off</span>
</span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "gn-bloom",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&family=Work+Sans:wght@400;600&display=swap",
      // Tree-top height above the ground at cart 0 and at the top tier; the
      // tier labels are 14px tall.
      base: BASE,
      span: SPAN,
      minGap: 15,
      // The tree sways and the clouds drift all the time.
      idleMs: 120,
      // The tree rises at a steady pace, 7s from sapling to full size, and
      // eases out at the end. Plain easing made most of the growth a jump.
      step: (shown, target, dt, max) => {
        const left = target - shown, cap = (max * dt) / 7000;
        const v = shown + Math.max(-cap, Math.min(cap, left * Math.min(1, dt / 600)));
        return Math.abs(target - v) < 0.002 * max ? target : v;
      },
      render,
      mini,
      pill: () => ({ fill: "#4E8F4A", text: INK }),
    });
  }

  window.DiscountWidgets.register("gn-bloom", { mount });
})();
