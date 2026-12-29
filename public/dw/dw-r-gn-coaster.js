/*
  Renderer: gn-coaster ("Rollercoaster" widget).
  A three-car train climbs the first hill of a white coaster as the cart
  grows, painting the track red behind it. Each tier is a pennant on the
  climb (the next one is labelled, the top one is a flag on the summit).
  Reaching the top tier sends the train on a victory ride over the bumps
  and round the loop, with confetti.
  The closed badge is the coaster outline with a two-car train and the
  current label.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#1F2A18";
  const PAPER = "#FBF5E6";
  const RED = "#E8503A";
  const SERIF = "'Fraunces',Georgia,serif";
  const G = 172, HEAD = 22;

  const CSS = `
.dwa-gn-coaster .dwa-card{position:relative;box-sizing:border-box;width:236px;padding:14px 16px 12px;border-radius:24px;box-shadow:0 18px 40px rgba(60,45,15,.28);color:${INK};display:flex;flex-direction:column;gap:6px;overflow:visible;font-family:'Work Sans',system-ui,sans-serif}
.dwa-gn-coaster .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-gn-coaster .dwa-confetti span{position:absolute}
.dwa-gn-coaster .dwa-head{display:flex;align-items:flex-start;justify-content:space-between;position:relative;z-index:2}
.dwa-gn-coaster .dwa-now{font-family:${SERIF};font-style:italic;font-weight:700;font-size:26px;line-height:.95;transform-origin:left center;white-space:nowrap}
.dwa-gn-coaster .dwa-x{width:28px;height:28px;margin:-4px -6px 0 0;display:flex;align-items:center;justify-content:center}
.dwa-gn-coaster .dwa-x:hover{opacity:.7}
.dwa-gn-coaster .dwa-stage{position:relative;width:208px;height:184px;margin:0 -2px}
/* Background off: the cream pennants need an outline on a white page. */
[data-dw-root][data-nobg] .dwa-gn-coaster .dwa-pennant{stroke:#2C6F6C;stroke-width:.6}
/* Background off: the land is cut to the drawing's own box, not the card. */
[data-dw-root][data-nobg] .dwa-gn-coaster .dwa-land{clip-path:url(#dwa-gn-coaster-land)}
.dwa-gn-coaster .dwa-next{position:absolute;min-width:30px;height:16px;padding:0 5px;box-sizing:border-box;border-radius:8px;text-align:center;font-size:10.5px;line-height:16px;font-weight:700;color:${INK};background:#F7D774;box-shadow:0 1px 0 rgba(20,60,60,.35);white-space:nowrap}
.dwa-gn-coaster .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center}
.dwa-gn-coaster .dwa-big{font-family:${SERIF};font-style:italic;font-weight:700;font-size:20px;line-height:1;white-space:nowrap}
.dwa-gn-coaster .dwa-mbadge{position:relative;width:84px;height:84px;flex:none;color:${INK}}
.dwa-gn-coaster .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-gn-coaster .dwa-mlbl{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:#1F7F78;color:#FFFFFF;text-align:center;font-family:${SERIF};font-style:italic;font-weight:700;font-size:13px;line-height:15px;transform:translateX(-50%);box-shadow:0 0 0 2px ${PAPER};white-space:nowrap}
`;

  const r2 = (i, j) => {
    const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
    return v - Math.floor(v);
  };
  const g1 = (v) => v.toFixed(1);

  // Top-tier confetti: n pieces launched from x0a..x0a+x0w at y0.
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

  // Track, built once: sampled points with running length, so the train
  // position is just a length along it.
  const T = (function () {
    const B = [[[8, 150], [26, 150], [34, 40], [50, 40]], [[50, 40], [66, 40], [66, 140], [84, 140]], [[84, 140], [94, 140], [98, 112], [108, 112]], [[108, 112], [118, 112], [120, 140], [130, 142]],
      [[130, 142], [150, 146], [176, 120], [174, 84]], [[174, 84], [173, 60], [166, 50], [158, 50]], [[158, 50], [150, 50], [143, 60], [142, 84]], [[142, 84], [140, 120], [170, 146], [200, 140]]];
    const P = [];
    let hillN = 0;
    B.forEach((b, bi) => {
      for (let i = bi ? 1 : 0; i <= 40; i++) {
        const u = i / 40, v = 1 - u, a = v * v * v, c = 3 * v * v * u, d = 3 * v * u * u, e = u * u * u;
        P.push([a * b[0][0] + c * b[1][0] + d * b[2][0] + e * b[3][0], a * b[0][1] + c * b[1][1] + d * b[2][1] + e * b[3][1]]);
      }
      if (bi === 3) hillN = P.length;
    });
    const S = [0];
    for (let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    const L = S[S.length - 1];
    const posAt = (s) => {
      s = Math.max(0, Math.min(L, s));
      let lo = 0, hi = S.length - 1;
      while (hi - lo > 1) { const m = (lo + hi) >> 1; if (S[m] <= s) lo = m; else hi = m; }
      const q = (s - S[lo]) / Math.max(0.0001, S[hi] - S[lo]), a = Math.max(0, lo - 2), b = Math.min(P.length - 1, hi + 2);
      return { x: P[lo][0] + (P[hi][0] - P[lo][0]) * q, y: P[lo][1] + (P[hi][1] - P[lo][1]) * q, a: Math.atan2(P[b][1] - P[a][1], P[b][0] - P[a][0]) };
    };
    const yAt = (x) => {
      for (let i = 1; i < hillN; i++) if (P[i][0] >= x) { const q = (x - P[i - 1][0]) / Math.max(0.001, P[i][0] - P[i - 1][0]); return P[i - 1][1] + (P[i][1] - P[i - 1][1]) * q; }
      return P[hillN - 1][1];
    };
    const cols = [];
    for (let x = 14; x <= 130; x += 11.6) cols.push([x, yAt(x) + 1.5]);
    [[142, 88], [174, 88], [192, 142]].forEach((q) => cols.push(q));
    let sup = "", msup = "";
    cols.forEach((q) => { sup += "M" + g1(q[0]) + " " + g1(q[1]) + " L" + g1(q[0]) + " " + G + " "; });
    cols.forEach((q, i) => { if (i % 2 === 0 || i >= cols.length - 3) msup += "M" + g1(q[0]) + " " + g1(q[1] + 3) + " L" + g1(q[0]) + " " + G + " "; });
    for (let i = 0; i < cols.length - 1; i++) {
      const a = cols[i], b = cols[i + 1], top = Math.max(a[1], b[1]) + 2;
      for (let y = G - 14; y > top; y -= 14) sup += "M" + g1(a[0]) + " " + y + " L" + g1(b[0]) + " " + y + " M" + g1(a[0]) + " " + y + " L" + g1(b[0]) + " " + (y + 14) + " M" + g1(b[0]) + " " + y + " L" + g1(a[0]) + " " + (y + 14) + " ";
    }
    let ties = "";
    for (let s = 4; s < L; s += 5) {
      const q = posAt(s), nx = Math.sin(q.a), ny = -Math.cos(q.a);
      ties += "M" + g1(q.x - nx * 1.3) + " " + g1(q.y - ny * 1.3) + " L" + g1(q.x + nx * 1.3) + " " + g1(q.y + ny * 1.3) + " ";
    }
    return { P, S, L, posAt, peakS: S[40], supD: sup.trim(), mSupD: msup.trim(), tiesD: ties.trim(), trackD: "M" + P.map((p) => g1(p[0]) + " " + g1(p[1])).join(" L") };
  })();
  // All tiers sit on the first climb: s.y(amount) is the length up the hill.
  const RUN = T.peakS - HEAD;

  const blob = (cx, cy, rx, ry, q) => {
    const n = 12, pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, w = 1 + (r2(i, q) - 0.5) * 0.22;
      pts.push([cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w]);
    }
    const m = (p, c) => [(p[0] + c[0]) / 2, (p[1] + c[1]) / 2];
    let d = "M" + g1(m(pts[n - 1], pts[0])[0]) + " " + g1(m(pts[n - 1], pts[0])[1]);
    pts.forEach((p, i) => { const c = m(p, pts[(i + 1) % n]); d += " Q" + g1(p[0]) + " " + g1(p[1]) + " " + g1(c[0]) + " " + g1(c[1]); });
    return d + " Z";
  };
  const WASH = `<path d="${blob(120, 60, 70, 40, 21)}" fill="#7FCAC4" fill-opacity="0.55"/>`;
  const CLOUD = "M-14 4 C-19 4 -19 -3 -13 -3 C-13 -9 -4 -10 -2 -5 C1 -9 9 -8 9 -3 C15 -4 16 4 11 4 Z";
  const CC = [[RED, "#F7D774", "#3A2A22"], ["#F7D774", RED, "#7A3B1E"], ["#F4A46A", "#FDF6E3", "#22343A"]];

  // The scene is painted to the card's edges and 22px past them, in stage units; it
  // hangs from the card's bottom edge. .dwa-bg parts go when the background is off.
  const layer = (art) => `<svg class="dwa-fill" viewBox="-36 -156 280 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${art}</svg>`;
  // Train position, the painted part of the track and the cars.
  function train(s, k) {
    const { f, clamp } = k;
    const t = s.t, b = s.burst, age = b ? b.age : 1e9;
    const isFinal = !!(b && s.top && age < 1400);
    const finalPop = isFinal ? 1 + 0.1 * Math.sin(Math.PI * clamp(age / 560)) : 1;
    // The top of the hill is the max goal; the rest of the track is the victory ride.
    const rp0 = s.next ? 0 : b && s.top ? clamp(age / 3000) : 1, ride = rp0 * rp0 * (3 - 2 * rp0);
    const at = HEAD + s.y(s.shown) + (T.L - 4 - T.peakS) * ride;
    let iEnd = 0;
    while (iEnd < T.S.length - 1 && T.S[iEnd + 1] <= at) iEnd++;
    const head = T.posAt(at);
    const doneD = "M" + T.P.slice(0, iEnd + 1).map((p) => f(p[0]) + " " + f(p[1])).join(" L") + " L" + f(head.x) + " " + f(head.y);
    const car = (ss, i, sc) => {
      const q = T.posAt(Math.max(3, ss)), w = Math.sin(t * 0.012 + i * 1.9) * 1.2;
      return `<g transform="translate(${f(q.x)} ${f(q.y)}) rotate(${f((q.a * 180) / Math.PI)}) scale(${(sc * finalPop).toFixed(3)}) translate(0 -1.2)">
<path d="M-1.2 -7 L${f(-3.2 + w * 0.4)} ${f(-12 - w * 0.5)} M1.2 -7 L${f(3.2 + w * 0.4)} ${f(-12 + w * 0.5)}" fill="none" stroke="#F3C9A5" stroke-width="1" stroke-linecap="round"/>
<circle cx="0" cy="-9" r="1.8" fill="#F3C9A5"/>
<path d="M-1.9 -9.4 Q0 -12.4 1.9 -9.4 Z" fill="${CC[i][2]}"/>
<rect x="-4.6" y="-6.8" width="9.2" height="5.4" rx="1.5" fill="${CC[i][0]}"/>
<rect x="-4.6" y="-4.9" width="9.2" height="1.3" fill="${CC[i][1]}"/>
<circle cx="-2.8" cy="-1" r="1.15" fill="#22343A"/><circle cx="2.8" cy="-1" r="1.15" fill="#22343A"/>
</g>`;
    };
    return { t, b, age, isFinal, at, doneD, car };
  }

  function render(s, k) {
    const { f, clamp, out3, esc } = k;
    const tr = train(s, k);
    const { t, b, age, isFinal, at, doneD } = tr;
    const footA = b ? clamp((age - 120) / 480) : 1;
    const cars = [2, 1, 0].map((i) => tr.car(at - i * 10.4, i, 1)).join("");
    const n = s.tiers.length;
    let flags = "", nextLbl = "";
    s.tiers.forEach((x, i) => {
      const q = T.posAt(HEAD + x.y), last = i === n - 1, wv = Math.sin(t * 0.005 + i) * 1.2;
      if (last) {
        const top = q.y - 17;
        flags += `<path class="dwa-pale" d="M${f(q.x)} ${f(q.y - 1)} L${f(q.x)} ${f(top)}" fill="none" stroke="#FDF6E3" stroke-width="0.9" stroke-linecap="round"/><path d="M${f(q.x)} ${f(top)} L${f(q.x + 10)} ${f(top + 3 + wv * 0.6)} L${f(q.x)} ${f(top + 6.4)} Z" fill="${x.reached ? RED : "#F7D774"}"/>`;
      } else {
        const L = x.next ? 9 : 6.5;
        flags += `<path class="dwa-pennant" d="M${f(q.x + 2)} ${f(q.y - 2.6)} L${f(q.x + 2 + L)} ${f(q.y)} L${f(q.x + 2)} ${f(q.y + 2.6)} Z" fill="${x.reached ? RED : x.next ? "#F7D774" : "#FDF6E3"}"/>`;
      }
      if (x.next && s.next) nextLbl = `<span class="dwa-next" style="left:${f(last ? q.x + 12 : q.x + 13)}px;top:${f(last ? q.y - 22 : q.y - 8)}px">${esc(s.next.label)}</span>`;
    });
    const cs = Math.sin(t * 0.0004) * 5;
    const confetti = confettiAt(s, 10, 216, 90, 60, [RED, "#F7D774", "#62B8B3", "#3F8F8B", "#F4A46A", PAPER]);
    const head = isFinal ? 1 + 0.15 * Math.sin(Math.PI * clamp(age / 560)) : 1;
    const foot = s.next
      ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span style="font-size:12px;line-height:1.4">to reach <b style="color:#B2321E">${esc(s.next.label)} off</b></span>`
      : `<span class="dwa-big" style="font-size:17px;line-height:1.05;color:#B2321E">What a ride. Maxed out</span><span style="font-size:11px;line-height:1.5">best price unlocked</span>`;
    return `<div class="dwa-card dwa-clear">${layer(`<defs><clipPath id="dwa-gn-coaster-land"><rect x="0" y="0" width="208" height="184" rx="6"/></clipPath></defs><defs><linearGradient id="dwaCoasterSky" gradientUnits="userSpaceOnUse" x1="0" y1="-20" x2="0" y2="170"><stop offset="0" stop-color="#62B8B3"/><stop offset="1" stop-color="#93D3CC"/></linearGradient></defs><rect class="dwa-bg" x="-40" y="-190" width="292" height="470" fill="url(#dwaCoasterSky)"/><g class="dwa-bg">${WASH}<g transform="translate(${f(198 + cs)} 8) scale(.7)"><path d="${CLOUD}" fill="#F6EBC8"/></g></g>
<g transform="translate(${f(104 + cs)} 26) scale(0.9)"><path class="dwa-cloud" d="${CLOUD}" fill="#F6EBC8"/></g>
<g transform="translate(${f(18 - cs)} 66) scale(0.6)"><path class="dwa-cloud" d="${CLOUD}" fill="#F6EBC8"/></g>
<path class="dwa-bg" d="M-50 176 C-46 156 -26 154 -18 166 C-10 158 4 162 6 176 Z M204 176 C208 156 226 154 232 164 C240 156 252 160 254 176 Z" fill="#F6EBC8" fill-opacity="0.9"/><g class="dwa-land"><path d="M-6 176 C4 150 26 152 34 164 C44 154 58 160 60 176 Z M150 176 C154 158 172 156 180 166 C190 156 210 160 214 176 Z" fill="#F6EBC8" fill-opacity="0.9"/></g>
<path class="dwa-bg" d="M2.4 151 V172 M-9.2 151 V172 M-20.8 151 V172 M-32.4 151 V172 M208 139 V172 M220 138 V172 M232 138.500 V172" fill="none" stroke="#FDF6E3" stroke-opacity="0.92" stroke-width="0.9" stroke-linecap="round"/>
<path class="dwa-pale" d="${T.supD}" fill="none" stroke="#FDF6E3" stroke-opacity="0.92" stroke-width="0.9" stroke-linecap="round"/>
<g class="dwa-land"><path d="M-40 173 L0 172 C50 169 150 170 208 172 L248 173 L248 210 L-40 210 Z" fill="#3F8F8B"/>
<path d="M-40 180 L0 178 C60 175 150 177 208 176 L248 175 L248 210 L-40 210 Z" fill="#35807C"/></g>
<path class="dwa-bg" d="M-40 192 C10 181 70 183 118 187 C168 190 214 186 248 181 V270 H-40 Z" fill="#F6EBC8"/>
<g class="dwa-bg" fill="none"><path d="M-40 150 H8 M200 140 C216 137 232 138 248 140" stroke="#2C6F6C" stroke-opacity="0.55" stroke-width="4.2"/><path d="M200 140 C216 137 232 138 248 140" stroke="#FDF6E3" stroke-width="2.6"/><path d="M-40 150 H8" stroke="${RED}" stroke-width="2.6"/></g>
<path d="${T.trackD}" fill="none" stroke="#2C6F6C" stroke-opacity="0.55" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="${T.trackD}" fill="none" stroke="#FDF6E3" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
<path d="${doneD}" fill="none" stroke="${RED}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
<path d="${T.tiesD}" fill="none" stroke="#2C6F6C" stroke-opacity="0.35" stroke-width="0.6"/>
${flags}
${cars}`)}
<div class="dwa-confetti">${confetti}</div>
<div class="dwa-head">
  <div style="display:flex;flex-direction:column;gap:2px"><span class="dwa-now" style="transform:scale(${head.toFixed(3)})">${esc(s.current ? s.current.label : "0%")} off</span></div>
  <span class="dwa-x" data-dwa-close><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5"/></svg></span>
</div>
<div class="dwa-stage">
  ${nextLbl}
</div>
<div class="dwa-foot" style="opacity:${footA.toFixed(3)};transform:translateY(${(6 * (1 - out3(footA))).toFixed(1)}px)">${foot}</div>
</div>`;
  }

  // Closed badge (no chip): the coaster outline with a two-car train, the
  // current label pill, and rays on the top tier. The host wraps it in the
  // dwa-mini button.
  function mini(s, k) {
    const { f, clamp, out3, esc } = k;
    const tr = train(s, k);
    const { age, isFinal, at, doneD } = tr;
    const cars = [1, 0].map((i) => tr.car(at - i * 23, i, 2.2)).join("");
    let rays = "";
    if (isFinal) {
      const cols = [RED, "#F7D774", "#62B8B3"];
      for (let j = 0; j < 10; j++) {
        const pr = clamp((age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    return `<span class="dwa-mbadge">
<svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true">
<g transform="translate(-1.5 2) scale(0.42)">
<path d="${T.mSupD}" fill="none" stroke="#62B8B3" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round"/>
<path d="M4 172 L204 172" fill="none" stroke="#3F8F8B" stroke-width="4" stroke-linecap="round"/>
<path d="${T.trackD}" fill="none" stroke="#8FCFCB" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="${doneD}" fill="none" stroke="${RED}" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round"/>
${cars}
</g>
</svg>
<svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true" style="pointer-events:none">${rays}</svg>
<span class="dwa-mlbl">${esc(s.current ? s.current.label : "0%")} off</span>
</span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "gn-coaster",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&family=Work+Sans:wght@400;600&display=swap",
      base: 0,
      span: RUN,
      minGap: RUN / 7,
      // The riders wave, the summit flag flutters and the clouds drift.
      idleMs: 120,
      render,
      mini,
      pill: () => ({ fill: RED, text: INK }),
    });
  }

  window.DiscountWidgets.register("gn-coaster", { mount });
})();
