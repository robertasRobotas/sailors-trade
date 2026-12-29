/*
  Renderer: cl-bow ("The velvet bow", fashion and gifts).
  A velvet ribbon ties itself into a bow as the cart fills, and sways a little
  when the top tier is reached. Closed, the badge is the ribbon with the discount below.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#292929";
  const RED = "#941D24";
  const FONT = "'Jost','Century Gothic',system-ui,sans-serif";

  const CSS = `
.dwa-cl-bow .dwa-card{position:relative;box-sizing:border-box;width:276px;padding:14px 14px 13px;background:#FFFFFF;border:1px solid #E8E4DF;box-shadow:0 2px 14px rgba(0,0,0,.07);color:${INK};font-family:${FONT};font-weight:400}
.dwa-cl-bow .dwa-card>svg{display:block;width:100%;height:auto;overflow:hidden}
.dwa-cl-bow .dwa-x{position:absolute;right:4px;top:4px;width:30px;height:30px;display:flex;align-items:center;justify-content:center;z-index:2}
.dwa-cl-bow .dwa-x:hover{opacity:.6}
.dwa-cl-bow .dwa-note{padding-top:12px;text-align:center;font-size:14px;line-height:1.25;font-variant-numeric:tabular-nums}
.dwa-cl-bow .dwa-tiers{display:flex;justify-content:center;padding-top:8px;line-height:1.3}
.dwa-cl-bow .dwa-tier{flex:0 1 52px;min-width:0;text-align:center;white-space:nowrap;color:#6B665F}
.dwa-cl-bow .dwa-tier.is-reached{color:${RED}}
.dwa-cl-bow .dwa-tier.is-current{font-weight:500}
.dwa-cl-bow .dwa-tier.is-current span{border-bottom:1px solid ${RED}}
.dwa-cl-bow .dwa-badge{position:relative;display:block;width:88px;height:63px}
.dwa-cl-bow .dwa-ribbon{display:block;width:88px;height:48px}
.dwa-cl-bow .dwa-ribbon>svg{display:block;width:100%;height:100%;overflow:visible}
.dwa-cl-bow .dwa-mlbl{position:absolute;left:50%;bottom:0;transform:translateX(-50%);min-width:34px;padding:2px 8px;box-sizing:border-box;border-radius:10px;background:${INK};color:#FFFFFF;text-align:center;white-space:nowrap;font-family:${FONT};font-weight:500;font-size:12.5px;line-height:15px;box-shadow:0 0 0 2px #FFFFFF}
`;

  // ---------- the ribbon ----------
  const cl = (v) => Math.max(0, Math.min(1, v));
  const ph = (t, a, b) => { const c = cl((t - a) / (b - a)); return c * c * (3 - 2 * c); };
  const mix = (a, b, k) => a + (b - a) * k;
  const r1 = (v) => Math.round(v * 100) / 100;
  const poly = (pts, z) => "M" + pts.map((q) => r1(q[0]) + " " + r1(q[1])).join(" L") + (z ? " Z" : "");
  const S = (d, o) => {
    const op = o.o == null ? 1 : r1(cl(o.o));
    if (!op) return "";
    return `<path d="${d}" fill="${o.fill || "none"}" stroke="${o.stroke}"${o.stroke === "none" ? "" : ` stroke-width="${o.w}"`}${op < 1 ? ` opacity="${op}"` : ""}${o.tr ? ` transform="${o.tr}"` : ""}/>`;
  };

  // One ribbon, 28 guide points [x, y, depth]. It makes a loop, wraps its neck, pulls a second loop through and tightens.
  const K6 = [[80, 124, 0], [97, 101, 0], [113, 80, 0], [126, 64, 1], [111, 72, 1], [88, 80, 1], [64, 72, 1], [52, 50, 2], [64, 29, 3], [90, 31, 3], [112, 46, 3], [125, 57, 4], [131, 50, 6], [131, 60, 8], [130, 70, 6], [131, 66, -3], [134, 57, -3], [148, 46, 1], [170, 31, 3], [196, 29, 3], [208, 50, 2], [196, 72, 1], [172, 80, 1], [149, 72, 1], [134, 64, 1], [147, 80, 0], [163, 101, 0], [180, 124, 0]];
  const cum = [0]; for (let i = 1; i < 28; i++) cum.push(cum[i - 1] + Math.max(5, Math.hypot(K6[i][0] - K6[i - 1][0], K6[i][1] - K6[i - 1][1])));
  const K0 = K6.map((p, i) => { const u = cum[i] / cum[27]; return [mix(16, 244, u), 66 + Math.sin(u * 9.4) * 4, 1]; });
  const tl = [[58, 118, 0], [82, 104, 0], [105, 87, 0], [124, 71, 1]], lp = [[108, 77, 1], [84, 77, 1], [62, 62, 1], [55, 41, 2], [71, 22, 3], [98, 24, 3], [117, 42, 3], [130, 62, 4]];
  const half = (a, k) => a.map((p, i) => p.map((v, j) => mix(v, K6[i][j], k)));
  const K1 = tl.concat(lp); for (let i = 12; i < 28; i++) K1.push([138 + (i - 12) * 7, 71 + Math.sin((i - 12) / 15 * 4.4) * 7, 5]);
  const base = tl.concat(lp);
  const K2 = half(base, 0.2).slice(0, 11).concat([[137, 64, 4], [154, 50, 6], [142, 29, 8], [122, 39, 9], [114, 66, 9], [122, 90, 8], [133, 104, 7], [145, 109, 6], [157, 109, 6], [168, 106, 6], [178, 102, 6], [187, 98, 6], [196, 95, 6], [205, 93, 6], [214, 92, 6], [223, 93, 6], [233, 96, 6]]);
  const K3 = half(base, 0.4).slice(0, 11).concat([[136, 62, 4], [148, 47, 6], [135, 30, 8], [118, 47, 9], [120, 79, 7], [139, 87, -3], [152, 68, -4], [157, 47, -4], [165, 32, -2], [174, 26, 0], [186, 29, 1], [196, 37, 1], [204, 47, 1], [211, 58, 1], [217, 69, 1], [223, 80, 1], [230, 93, 1]]);
  const K4 = half(base, 0.65).slice(0, 11).concat([[132, 59, 4], [139, 42, 6], [126, 51, 8], [124, 77, 7], [136, 82, -3], [142, 64, -3], [152, 47, 1], [168, 36, 3], [184, 37, 3], [193, 52, 2], [183, 69, 1], [166, 76, 1], [150, 72, 1], [137, 66, 1], [153, 84, 0], [175, 98, 0], [202, 108, 0]]);
  const K5 = half(base, 0.88).slice(0, 11).concat([[127, 57, 4], [134, 46, 6], [130, 59, 8], [128, 75, 6], [133, 73, -3], [137, 60, -3], [150, 46, 1], [170, 33, 3], [192, 32, 3], [203, 51, 2], [192, 71, 1], [170, 79, 1], [150, 72, 1], [135, 65, 1], [149, 82, 0], [167, 101, 0], [188, 121, 0]]);
  const TT = [0, 0.25, 0.46, 0.63, 0.79, 0.9, 1], KK = [K0, K1, K2, K3, K4, K5, K6];
  // Half the ribbon's width at each guide point.
  const WIDE = [6.8, 6.2, 5, 3.2, 5, 7.6, 8.4, 8.4, 8.4, 7.6, 5, 3.4, 5, 6.2, 5, 4, 4, 5, 7.6, 8.4, 8.4, 8.4, 7.6, 5, 3.2, 5, 6.2, 6.8];

  // t: how far the bow is tied (0..1). fin: time since it was finished (0..1).
  // th: thickness, above 1 for the small badge.
  function bow(t, fin, th) {
    let s = 0; while (s < 5 && t > TT[s + 1]) s++;
    const v = cl((t - TT[s]) / (TT[s + 1] - TT[s])), H = (a, b, c, d) => { const m1 = s === 0 ? 0 : (c - a) / 2, m2 = s === 5 ? 0 : (d - b) / 2; return b + v * v * (3 - 2 * v) * (c - b) + v * (1 - v) * (1 - v) * m1 - v * v * (1 - v) * m2; };
    const sec = fin * 3.6, sway = fin > 0 ? Math.exp(-sec * 1.9) * Math.sin(sec * 5) : 0;
    const G = K0.map((_, i) => [0, 1, 2].map(j => H((KK[s - 1] || KK[s])[i][j], KK[s][i][j], KK[s + 1][i][j], (KK[s + 2] || KK[s + 1])[i][j])));
    if (sway) G.forEach((p, i) => { const d = Math.abs(p[0] - 130) / 78; if (i < 3 || i > 24) p[0] += sway * 3 * (p[1] - 60) / 60; else if (d > 0.2) p[1] += sway * 3 * d; });
    const tie = ph(t, 0, 0.26), snug = ph(t, 0.8, 1);
    const C = [], Q = 9;
    for (let i = 0; i < 27; i++) for (let q = 0; q < Q + (i === 26 ? 1 : 0); q++) { const u = q / Q, a = G[Math.max(0, i - 1)], b = G[i], c = G[i + 1], d = G[Math.min(27, i + 2)];
      const f = j => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u * u * u);
      const w0 = mix(WIDE[i], WIDE[i + 1], u); C.push([f(0), f(1), mix(b[2], c[2], u), th * mix(th > 1 ? 7.4 : 5.6, mix(Math.max(w0, 5.2), w0, snug), tie)]); }
    const n = C.length, E = C.map((p, i) => { const a = C[Math.max(0, i - 4)], b = C[Math.min(n - 1, i + 4)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return { x: p[0], y: p[1], z: p[2], w: p[3], nx: -dy / l, ny: dx / l, th: Math.atan2(dy, dx) }; });
    E.forEach((e, i) => { const a = E[Math.max(0, i - 4)], b = E[Math.min(n - 1, i + 4)]; let d = Math.abs(b.th - a.th); if (d > Math.PI) d = 2 * Math.PI - d; const L = Math.hypot(e.x - a.x, e.y - a.y) + Math.hypot(b.x - e.x, b.y - e.y), R = d > 0.05 ? L / d : 99; e.cap = Math.max(2.6, R * 0.95); });
    const wd = E.map((e, i) => { let m = 0, c = 0; for (let j = Math.max(0, i - 4); j <= Math.min(n - 1, i + 4); j++) { m += Math.min(E[j].w, E[j].cap); c++; } return m / c; });
    const at = (i, k) => [E[i].x + E[i].nx * wd[i] * k, E[i].y + E[i].ny * wd[i] * k], hex = (a, b, k) => '#' + [0, 1, 2].map(i => Math.round(mix(a[i], b[i], cl(k))).toString(16).padStart(2, '0')).join('');
    const ch = [], ST = 3;
    for (let i = 0; i < n - 1; i += ST) { const e = Math.min(n - 1, i + ST), id = []; for (let j = i; j <= e; j++) id.push(j); const m = E[Math.min(n - 1, i + 1)]; ch.push({ i, e, id, z: m.z, lit: 0.52 + 0.42 * m.ny + 0.1 * Math.sin(i * 0.21) }); }
    ch.forEach(c => { c.f = hex([112, 18, 26], [172, 40, 50], c.lit); });
    ch.sort((a, b) => a.z - b.z || a.i - b.i);
    const out = [];
    ch.forEach(c => { let A = c.id.map(j => at(j, 1)), B = c.id.map(j => at(j, -1)).reverse(); const cut = c.i === 0 ? 5 : c.e === n - 1 ? n - 6 : -1;
      const pts = c.i === 0 ? [[mix(E[0].x, E[cut].x, 0.9), mix(E[0].y, E[cut].y, 0.9)]].concat(A, B) : c.e === n - 1 ? A.concat([[mix(E[n - 1].x, E[cut].x, 0.9), mix(E[n - 1].y, E[cut].y, 0.9)]], B) : A.concat(B);
      const f = c.f;
      out.push(S(poly(pts, 1), { fill: f, stroke: f, w: th > 1 ? 1.8 : 0.8 }), S(poly(A) + ' ' + poly(B), { stroke: '#4A0C11', w: 0.65 }), S(poly(c.id.map(j => at(j, 0.45))), { stroke: '#D98E93', w: 0.55, o: c.i < 6 || c.e > n - 7 ? 0 : 0.15 + 0.5 * cl(c.lit) })); });
    const kn = ph(t, 0.9, 1);
    if (kn > 0) [[8.7, 10.7, 0.4], [9.4, 10.7, -0.35], [3.5, 5.2, 0.35], [3.5, 4.8, -0.4], [17, 19.2, 0.4], [17, 18.4, -0.35], [22, 23.6, 0.35], [22.4, 23.6, -0.4], [1.6, 2.6, 0.3], [24.5, 25.5, -0.3]].forEach(r => { const q = []; for (let i = Math.round(r[0] * Q); i <= r[1] * Q; i++) q.push(at(i, r[2])); out.push(S(poly(q), { stroke: '#4A0C11', w: 0.55, o: 0.55 * kn })); });
    if (kn > 0) { const o = cl((t - 0.9) / 0.012), sq = 1 - 0.06 * sway, g = `translate(131 60) rotate(${r1(mix(9, 0, kn))}) scale(${r1(mix(0.5, 1.2, kn) * sq * th)} ${r1(1.16 / sq * (1 + (th - 1) * 0.6))}) translate(-131 -60)`;
      out.push(S('M120 64 C121 73 126 76 132 76 C138 76 142 73 143 64 Z', { fill: '#2A0508', stroke: 'none', o: 0.16 * kn * kn, tr: g }),
        S('M122.6 50.4 C126 47.4 136 47.2 139.6 50.2 C142.4 55 142.4 65 139.4 70 C135.6 73 126.4 73 122.8 70.2 C119.8 65 119.8 55.4 122.6 50.4 Z', { fill: '#9A2029', stroke: '#4A0C11', w: 0.8, o, tr: g }),
        S('M134.6 48.6 C138.6 52 139.6 66 135.4 71.8 C138 71.4 139 70.6 139.4 70 C142.4 65 142.4 55 139.6 50.2 C138.4 49.2 136.6 48.7 134.6 48.6 Z', { fill: '#74131A', stroke: 'none', o, tr: g }),
        S('M126.4 49 C123.8 55 123.8 65 126.6 71.4 M130.4 48.4 C129 55 129.2 65 131 72 M134.6 48.6 C138.6 52 139.6 66 135.4 71.8', { stroke: '#4A0C11', w: 0.5, o: 0.75 * o, tr: g }),
        S('M128.2 51.4 C126.8 56 126.8 63 128.2 68.4 M132.8 52 C133.6 57 133.6 63 132.8 67.6', { stroke: '#E3A0A4', w: 0.7, o: 0.6 * o, tr: g }));
    }
    return out.join("");
  }

  // ---------- card and badge ----------
  // The bow sways for a moment once the top tier is reached.
  const swayTime = (s) => (s.top ? cl(s.burst.age / 3600) : 0);

  function render(s, k) {
    const { esc } = k;
    const note = s.next
      ? `${esc(s.money(s.remaining))} away from ${esc(s.next.label)} off`
      : `${esc(s.current ? s.current.label : "")} off unlocked`;
    const longest = Math.max(...s.tiers.map((x) => String(x.label).length));
    const size = Math.min(13, (Math.min(52, 246 / s.tiers.length) - 5) / (longest * 0.55));
    const tiers = s.tiers
      .map((x) => `<span class="dwa-tier${x.reached ? " is-reached" : ""}${x.current ? " is-current" : ""}"><span>${esc(x.label)}</span></span>`)
      .join("");
    return `<div class="dwa-card">
<span class="dwa-x" data-dwa-close><svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="${INK}" stroke-width="1" stroke-linecap="round"><path d="M1 1 L9 9 M9 1 L1 9"/></svg></span>
<svg viewBox="0 0 260 134" stroke-linecap="round" stroke-linejoin="round">${bow(s.progress, swayTime(s), 1)}</svg>
<div class="dwa-note">${note}</div>
<div class="dwa-tiers" style="font-size:${k.f(size)}px">${tiers}</div>
</div>`;
  }

  const mini = (s, k) =>
    `<span class="dwa-badge"><span class="dwa-ribbon"><svg viewBox="8 6 244 126" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${bow(s.progress, swayTime(s), 1.35)}</svg></span><span class="dwa-mlbl">${s.current ? k.esc(s.current.label) : "0%"} off</span></span>`;

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "cl-bow",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Jost:wght@400;500&display=swap",
      render, // nothing moves between cart changes, so no idleMs
      pill: () => ({ fill: RED, text: INK }),
      mini,
    });
  }

  window.DiscountWidgets.register("cl-bow", { mount });
})();
