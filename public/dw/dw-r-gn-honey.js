/*
  Renderer: gn-honey ("Hive fills the jar").
  A meadow painted to the card edges: a beehive hangs from a branch and
  drips honey into a glass jar that fills with the cart. Each tier is a tick
  on the jar, the next one carries its label. Bees circle the hive (more of
  them as the jar fills, faster once it is full) and the jar pops with
  confetti at the top tier.
  The closed badge is the same jar with two bees.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#1F2A18";
  const PAPER = "#FBF5E6";
  const RED = "#9A3214";
  const COLS = ["#F2B632", "#E9A227", "#F9D469", "#C97F14", "#6E9A63"];
  const SERIF = "'Fraunces',Georgia,serif";
  // Jar geometry: centre x, rim and base y, honey surface when empty / full.
  const X0 = 96, TOP = 114, BOT = 196, EMPTY = 191, FULLY = 122, HB = 71;

  const CSS = `
.dwa-gn-honey .dwa-card{position:relative;box-sizing:border-box;width:236px;padding:14px 16px 12px;border-radius:24px;box-shadow:0 18px 40px rgba(60,45,15,.28);color:${INK};display:flex;flex-direction:column;gap:6px;overflow:visible;font-family:'Work Sans',system-ui,sans-serif}
.dwa-gn-honey .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-gn-honey .dwa-confetti span{position:absolute}
.dwa-gn-honey .dwa-head{display:flex;align-items:flex-start;justify-content:space-between;position:relative;z-index:2}
.dwa-gn-honey .dwa-now{font-family:${SERIF};font-style:italic;font-weight:700;font-size:26px;line-height:.95;transform-origin:left center;white-space:nowrap}
.dwa-gn-honey .dwa-x{width:28px;height:28px;margin:-4px -6px 0 0;display:flex;align-items:center;justify-content:center}
.dwa-gn-honey .dwa-x:hover{opacity:.7}
.dwa-gn-honey .dwa-stage{position:relative;width:208px;height:204px;margin:0 -2px}
/* Background off: the land is cut to the drawing's own box, not the card. */
[data-dw-root][data-nobg] .dwa-gn-honey .dwa-land{clip-path:url(#dwa-gn-honey-land)}
.dwa-gn-honey .dwa-off{display:none}
[data-dw-root][data-nobg] .dwa-gn-honey .dwa-off{display:inline}
.dwa-gn-honey .dwa-next{position:absolute;left:139px;min-width:30px;height:16px;padding:0 5px;box-sizing:border-box;border-radius:8px;text-align:center;font-size:10.5px;line-height:16px;font-weight:700;color:${INK};background:#F7D774;box-shadow:0 1px 0 rgba(120,80,10,.25);white-space:nowrap}
.dwa-gn-honey .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center}
.dwa-gn-honey .dwa-big{font-family:${SERIF};font-style:italic;font-weight:700;font-size:20px;line-height:1}
.dwa-gn-honey .dwa-small{font-size:12px;line-height:1.4}
.dwa-gn-honey .dwa-mbadge{position:relative;width:84px;height:84px;flex:none}
.dwa-gn-honey .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-gn-honey .dwa-mlbl{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:#E9A227;color:${INK};text-align:center;font-family:${SERIF};font-style:italic;font-weight:700;font-size:13px;line-height:15px;transform:translateX(-50%);box-shadow:0 0 0 2px ${PAPER};white-space:nowrap}
`;

  // The scene is painted to the card's edges and 22px past them, in stage units; it
  // hangs from the card's bottom edge. .dwa-bg parts go when the background is off.
  const layer = (art) => `<svg class="dwa-fill" viewBox="-36 -136 280 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${art}</svg>`;
  // The still parts of the scene: sky, glows, ground, flowers, branch and leaves.
  const BACKDROP = `<defs><clipPath id="dwa-gn-honey-land"><rect x="0" y="0" width="208" height="204" rx="6"/></clipPath></defs><defs><linearGradient id="dwaHoneySky" gradientUnits="userSpaceOnUse" x1="0" y1="-45" x2="0" y2="190"><stop offset="0" stop-color="#FBE3A2"/><stop offset="0.75" stop-color="#FDF6DC"/></linearGradient></defs><rect class="dwa-bg" x="-40" y="-190" width="292" height="470" fill="url(#dwaHoneySky)"/><g class="dwa-bg"><circle cx="98" cy="58" r="56" fill="#F9E7AE" fill-opacity="0.55"/>
<path d="M-40 176 C-10 160 34 158 74 170 C116 156 170 154 248 172 V210 H-40 Z" fill="#E9E6AE"/><path d="M-40 188 C0 176 46 178 92 184 C140 174 196 176 248 186 V210 H-40 Z" fill="#DADF9B"/></g>
<g class="dwa-land"><path class="dwa-bg" d="M-40 200 C-20 200 -10 198 0 196 C40 188 150 188 208 195 C222 197 236 198 248 198 V300 H-40 Z" fill="#CBD68A"/><path class="dwa-bg" d="M-40 210 C30 200 90 206 140 209 C180 211 214 208 248 204 V300 H-40 Z" fill="#DDE3A8"/><path class="dwa-bg" d="M-7 205 q3 -14 -1 -24 M-3 205 q1 -9 6 -15 M212 204 q0 -13 5 -22 M208 204 q1 -8 -4 -13" fill="none" stroke="#7FA45E" stroke-width="1.4" stroke-linecap="round"/><circle class="dwa-bg" cx="-8" cy="179" r="3" fill="#F2B632"/><circle class="dwa-bg" cx="217" cy="180" r="3" fill="#E58FA6"/><path class="dwa-off" d="M0 196 C40 188 150 188 208 195 L208 204 L0 204 Z" fill="#EADFBF"/>
<path d="M26 200 C27 186 22 176 25 164 M25 182 C19 178 16 174 15 169 M26 174 C31 171 34 167 35 162" fill="none" stroke="#4F8062" stroke-width="1.5" stroke-linecap="round"/>
<circle cx="25" cy="161" r="4.2" fill="#C77DB5"/><circle cx="15" cy="167" r="3" fill="#E58FA6"/><circle cx="36" cy="160" r="3.2" fill="#E58FA6"/>
<path d="M44 201 C44 192 41 186 43 180 M43 190 C47 188 49 185 50 182" fill="none" stroke="#6E9A63" stroke-width="1.3" stroke-linecap="round"/>
<circle cx="43" cy="178" r="2.6" fill="#F2B632"/>
<path d="M176 201 C175 184 180 172 177 158 M177 186 C183 183 186 178 187 173 M177 174 C172 171 169 167 168 163" fill="none" stroke="#4F8062" stroke-width="1.5" stroke-linecap="round"/>
<circle cx="177" cy="155" r="2.6" fill="#8E7CC3"/><circle cx="179" cy="161" r="2.6" fill="#8E7CC3"/><circle cx="175" cy="166" r="2.6" fill="#A292D1"/><circle cx="188" cy="171" r="2.4" fill="#8E7CC3"/><circle cx="167" cy="161" r="2.4" fill="#A292D1"/>
<path d="M194 201 C194 194 197 190 196 184" fill="none" stroke="#6E9A63" stroke-width="1.3" stroke-linecap="round"/>
<circle cx="196" cy="182" r="2.6" fill="#E58FA6"/>
<path d="M250 13 C238 8 226 6.5 212 6 C176 5 142 17 98 19 C80 20 62 15 40 20" fill="none" stroke="#8A5A33" stroke-width="3.4" stroke-linecap="round"/>
<path d="M154 12 C144 4 132 1 120 2 M72 18 C64 25 57 29 49 30" fill="none" stroke="#8A5A33" stroke-width="1.8" stroke-linecap="round"/>
<path d="M0 0 Q8 -6 16 0 Q8 6 0 0 Z" fill="#6E9A63" transform="translate(122 2) rotate(168)"/>
<path d="M0 0 Q7 -5 14 0 Q7 5 0 0 Z" fill="#9DB56A" transform="translate(130 3) rotate(-128)"/>
<path d="M0 0 Q8 -6 16 0 Q8 6 0 0 Z" fill="#4F8062" transform="translate(42 20) rotate(170)"/>
<path d="M0 0 Q7 -5 14 0 Q7 5 0 0 Z" fill="#6E9A63" transform="translate(50 30) rotate(140)"/>
<path d="M0 0 Q7 -5 14 0 Q7 5 0 0 Z" fill="#9DB56A" transform="translate(56 28) rotate(70)"/>
<path d="M0 0 Q8 -6 16 0 Q8 6 0 0 Z" fill="#4F8062" transform="translate(176 8) rotate(-60)"/>
<path d="M0 0 Q7 -5 14 0 Q7 5 0 0 Z" fill="#6E9A63" transform="translate(190 7) rotate(60)"/></g>`;

  const r2 = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };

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

  // Jar half-width at height y (shoulder near the rim, rounded base).
  const hw = (y) => (y < 119 ? 28 : y < 131 ? 28 + 8 * Math.sin(((y - 119) / 12) * Math.PI / 2) : y <= 184 ? 36 : 36 - (12 - Math.sqrt(Math.max(0, 144 - (y - 184) * (y - 184)))));

  // Shared by card and badge: the jar with its honey and tier ticks, the
  // honey surface height, and the bee drawing.
  function kit(s, k) {
    const { f, clamp } = k;
    const t = s.t, b = s.burst, age = b ? b.age : 1e9;
    const isFinal = !!(b && s.top && age < 1400);
    const finalPop = isFinal ? 1 + 0.1 * Math.sin(Math.PI * clamp(age / 560)) : 1;
    const P = (a) => a.map((p) => f(p[0]) + " " + f(p[1])).join(" L");
    const wall = (y0, y1, inset) => {
      const L = [], R = [];
      for (let y = y0; y < y1; y += 3) { L.push([X0 - hw(y) + inset, y]); R.push([X0 + hw(y) - inset, y]); }
      L.push([X0 - hw(y1) + inset, y1]);
      R.push([X0 + hw(y1) - inset, y1]);
      return { L, R };
    };
    const poly = (w) => "M" + P(w.L) + " L" + P(w.R.slice().reverse()) + " Z";
    const jarD = poly(wall(TOP, BOT, 0));
    // Honey level: the host's tier positions, 0 at empty to 69 at the top tier.
    const lvl = (y) => EMPTY - y;
    const yL = lvl(s.y(s.shown)) - 2;
    const hwL = hw(yL) - 2.4, sp = [0, 1, 2, 3, 4, 5, 6].map((i) => [X0 + hwL - i * (2 * hwL / 6), yL + Math.sin(t * 0.003 + i * 1.1) * 0.9]);
    const hw2 = wall(yL, BOT - 2.2, 2.4);
    const surf = P(sp.slice().reverse());
    const honeyD = "M" + surf + " L" + P(hw2.R.slice(1)) + " L" + P(hw2.L.slice(1).reverse()) + " Z";
    const honeyDeep = poly(wall(Math.max(yL + 6, 176), BOT - 2.2, 2.4));
    let ticks = "";
    s.tiers.forEach((x) => {
      const ty = lvl(x.y), xr = X0 + hw(ty) - 2.5;
      ticks += `<path d="M${f(xr - (x.next ? 12 : 7))} ${f(ty)} L${f(xr)} ${f(ty)}" fill="none" stroke="${x.reached ? "#FFF1C4" : x.next ? "#8A5A14" : "#B9A27A"}" stroke-width="1.2" stroke-linecap="round"/>`;
    });
    const jar = `<g transform="translate(${X0} ${BOT}) scale(${finalPop.toFixed(4)}) translate(${-X0} ${-BOT})">
<path d="${jarD}" fill="#FFFFFF" fill-opacity="0.6"/>
<path d="${honeyD}" fill="#E9A227"/>
<path d="${honeyDeep}" fill="#C97F14" fill-opacity="0.35"/>
<path d="M${surf}" fill="none" stroke="#F9D469" stroke-width="2.4" stroke-linecap="round"/>
${ticks}<path d="${jarD}" fill="none" stroke="#7F969C" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M66 107 L126 107 Q129 107 129 110 L129 112 Q129 115 126 115 L66 115 Q63 115 63 112 L63 110 Q63 107 66 107 Z" fill="#FFFFFF" fill-opacity="0.75" stroke="#7F969C" stroke-width="1.3"/>
<path d="M67 136 C65 150 65 166 68 180" fill="none" stroke="#FFFFFF" stroke-opacity="0.75" stroke-width="2.6" stroke-linecap="round"/>
</g>`;
    const spd = !s.next ? 2.3 : 1;
    const bee = (bx, by, i, ax, ay, o) => {
      if (o < 0.005) return "";
      const p1 = t * 0.0011 * spd + i * 2.1, p2 = t * 0.0017 * spd + i * 1.3, x = bx + ax * Math.sin(p1), y = by + ay * Math.sin(p2), dx = Math.cos(p1), dy = Math.cos(p2);
      const flap = 22 + 26 * Math.sin(t * 0.06 + i * 1.7);
      return `<g transform="translate(${f(x)} ${f(y)}) scale(${dx >= 0 ? 1 : -1} 1) rotate(${f(Math.max(-25, Math.min(25, dy * 18)))})" opacity="${o.toFixed(2)}">
<ellipse cx="-1.4" cy="-4.2" rx="2.3" ry="4.2" fill="#7F8794" fill-opacity="0.5" transform="rotate(${f(-flap)} 0 -1)"/>
<ellipse cx="1.4" cy="-4" rx="2" ry="3.8" fill="#9AA1AD" fill-opacity="0.5" transform="rotate(${f(flap)} 0 -1)"/>
<ellipse cx="0" cy="0" rx="4.8" ry="3.2" fill="#F2B632"/>
<path d="M-2.2 -2.6 L-2.2 2.6 M0.4 -3 L0.4 3" fill="none" stroke="#2B2520" stroke-width="1.4" stroke-linecap="round"/>
<circle cx="4.6" cy="0.1" r="2.1" fill="#2B2520"/>
</g>`;
    };
    return { t, age, isFinal, jar, yL, bee, streamW: f(2 + 0.5 * Math.sin(t * 0.006)), fr: clamp(s.progress) };
  }

  function render(s, k) {
    const { f, clamp, out3, esc } = k;
    const K = kit(s, k), { t, age, yL } = K;
    const b = s.burst;
    const footA = b ? clamp((age - 120) / 480) : 1;

    let stream = "";
    if (s.next) {
      const sw = Math.sin(t * 0.004) * 1.2;
      stream = `<path d="M98 ${HB} C${f(98 + sw)} ${f(HB + 14)} ${f(X0 - sw)} ${f(yL - 26)} ${X0} ${f(yL + 1)}" fill="none" stroke="#E9A227" stroke-width="${K.streamW}" stroke-linecap="round"/>`;
      for (let j = 0; j < 2; j++) {
        const span = Math.max(8, yL - HB - 6), dy = HB + 4 + ((t * 0.045 + j * span / 2) % span), r = 2.1;
        stream += `<path d="M98 ${f(dy - r * 1.9)} Q${f(98 + r * 1.2)} ${f(dy)} 98 ${f(dy + r)} Q${f(98 - r * 1.2)} ${f(dy)} 98 ${f(dy - r * 1.9)} Z" fill="#F2B632"/>`;
      }
    }
    const blob = (cx, cy, rx, ry, j) => {
      const pts = [];
      for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, w = 1 + (r2(i, j) - 0.5) * 0.08; pts.push([cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w]); }
      return k.smooth(pts, true);
    };
    const HR = [[66, 13], [58, 19.5], [49.5, 22.5], [41, 20], [33, 14]];
    let rings = "", hatch = "";
    HR.forEach((q, i) => {
      rings += `<path d="${blob(98, q[0], q[1], 6.6, 80 + i)}" fill="${i % 2 ? "#F0B63C" : "#ECA92E"}" stroke="#B9791C" stroke-width="0.9"/>`;
      for (let j = 0; j < 3; j++) hatch += `M${f(98 - q[1] * 0.55 + j * q[1] * 0.3)} ${f(q[0] - 3)} q2 2.4 4.4 0 `;
    });
    const hive = `<g transform="rotate(${f(Math.sin(t * 0.0013) * 1.6)} 98 19)">
<path d="M98 19 L98 27" fill="none" stroke="#8A5A33" stroke-width="2.2" stroke-linecap="round"/>
${rings}<path d="${hatch}" fill="none" stroke="#B9791C" stroke-opacity="0.55" stroke-width="0.9" stroke-linecap="round"/>
<ellipse cx="98" cy="59" rx="4.4" ry="3.2" fill="#6B3F10"/>
</g>`;
    const BP = [[58, 40], [138, 36], [146, 66], [52, 70], [128, 88], [66, 92], [158, 96], [38, 100]];
    const bees = BP.map((q, i) => K.bee(q[0], q[1], i, 8, 5.5, i < 3 ? 1 : clamp(K.fr * 5 * 1.2 - (i - 3)))).join("");

    const nx = s.tiers.find((x) => x.next);
    const nextLbl = nx ? `<span class="dwa-next" style="top:${f(EMPTY - nx.y - 8)}px">${esc(nx.label)}</span>` : "";
    const head = K.isFinal ? 1 + 0.15 * Math.sin(Math.PI * clamp(age / 560)) : 1;
    const confetti = confettiAt(s, 10, 216, 90, 60, COLS.concat([PAPER]));
    const foot = s.next
      ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span class="dwa-small">to reach <b style="color:${RED}">${esc(s.next.label)} off</b></span>`
      : `<span class="dwa-big" style="font-size:17px;line-height:1.05;color:${RED}">Jar is full. Maxed out</span><span class="dwa-small" style="font-size:11px;line-height:1.5">best price unlocked</span>`;

    return `<div class="dwa-card dwa-clear">${layer(`${BACKDROP}${stream}${hive}${K.jar}${bees}`)}
<div class="dwa-confetti">${confetti}</div>
<div class="dwa-head">
  <div style="display:flex;flex-direction:column;gap:2px"><span class="dwa-now" style="transform:scale(${head.toFixed(3)})">${esc(s.current ? s.current.label : "0%")} off</span></div>
  <span class="dwa-x" data-dwa-close><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"><path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5"/></svg></span>
</div>
<div class="dwa-stage">
  ${nextLbl}
</div>
<div class="dwa-foot" style="opacity:${footA.toFixed(3)};transform:translateY(${(6 * (1 - out3(footA))).toFixed(1)}px)">${foot}</div>
</div>`;
  }

  // Closed badge (no chip): the jar filling under a thin stream of honey, two
  // bees, and rays when the top tier is reached. The jar's grey outline keeps
  // it visible on light pages.
  function mini(s, k) {
    const { f, clamp, out3, esc } = k;
    const K = kit(s, k), age = K.age;
    let rays = "";
    if (K.isFinal) {
      const cols = ["#1A1A1A", "#E8B04A", "#F0A8B8"];
      for (let j = 0; j < 10; j++) {
        const pr = clamp((age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    const stream = s.next ? `<path d="M${X0} 100 L${X0} ${f(K.yL + 1)}" fill="none" stroke="#E9A227" stroke-width="${K.streamW}" stroke-linecap="round"/>` : "";
    const bees = K.bee(12, 18, 3, 5, 4, 1) + K.bee(72, 30, 4, 5, 4, clamp(K.fr * 2));
    return `<span class="dwa-mbadge">
<svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true"><g transform="translate(-27.1 -70.6) scale(0.72)">${stream}${K.jar}</g>${bees}</svg>
<svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true" style="pointer-events:none">${rays}</svg>
<span class="dwa-mlbl">${esc(s.current ? s.current.label : "0%")} off</span>
</span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "gn-honey",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&family=Work+Sans:wght@400;600&display=swap",
      // Honey height above the empty level: 0 at an empty cart, 69px at the
      // top tier; ticks at least 9px apart.
      base: 0,
      span: EMPTY - FULLY,
      minGap: 9,
      // Bees fly, the hive sways and the honey ripples all the time.
      idleMs: 120,
      render,
      mini,
      pill: () => ({ fill: "#E9A227", text: INK }),
    });
  }

  window.DiscountWidgets.register("gn-honey", { mount });
})();
