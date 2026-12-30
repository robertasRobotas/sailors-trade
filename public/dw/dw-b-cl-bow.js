/*
  Cart layout of cl-bow ("The velvet bow"): a reel rolls to the right over wrapping
  paper and lays out a velvet ribbon. At every discount the ribbon ties itself into
  the bow of the floating widget, with the discount on a tag; the last is the biggest.
*/
(function () {
  const INK = "#292929", RED = "#941D24", DARK = "#4A0C11", ID = "dwb-cl-bow-";
  const Y = 92; // the ribbon's middle, and the height of the knots

  // ---------- the bow (guide points and steps of dw-r-cl-bow.js) ----------
  const cl = (v) => Math.max(0, Math.min(1, v));
  const ph = (t, a, b) => { const c = cl((t - a) / (b - a)); return c * c * (3 - 2 * c); };
  const mix = (a, b, q) => a + (b - a) * q;
  const n1 = (v) => Math.round(v * 10) / 10;
  // In steps from point to point: half as long as absolute numbers.
  const path = (pts, z) => {
    let x = 0, y = 0;
    return pts.map((q, i) => { const a = Math.round(q[0] * 10) - x, b = Math.round(q[1] * 10) - y; x += a; y += b; return `${i ? (i === 1 ? "l" : a < 0 ? "" : " ") : "M"}${a / 10}${b < 0 ? "" : " "}${b / 10}`.replace(/(^|[^\d])0\./g, "$1."); }).join("") + (z ? "Z" : "");
  };
  const K6 = [[80, 124, 0], [97, 101, 0], [113, 80, 0], [126, 64, 1], [111, 72, 1], [88, 80, 1], [64, 72, 1], [52, 50, 2], [64, 29, 3], [90, 31, 3], [112, 46, 3], [125, 57, 4], [131, 50, 6], [131, 60, 8], [130, 70, 6], [131, 66, -3], [134, 57, -3], [148, 46, 1], [170, 31, 3], [196, 29, 3], [208, 50, 2], [196, 72, 1], [172, 80, 1], [149, 72, 1], [134, 64, 1], [147, 80, 0], [163, 101, 0], [180, 124, 0]];
  const cum = [0];
  for (let i = 1; i < 28; i++) cum.push(cum[i - 1] + Math.max(5, Math.hypot(K6[i][0] - K6[i - 1][0], K6[i][1] - K6[i - 1][1])));
  const K0 = K6.map((p, i) => { const u = cum[i] / cum[27]; return [mix(16, 244, u), 62 + Math.sin(u * 9.4) * 3, 1]; });
  const base = [[58, 118, 0], [82, 104, 0], [105, 87, 0], [124, 71, 1], [108, 77, 1], [84, 77, 1], [62, 62, 1], [55, 41, 2], [71, 22, 3], [98, 24, 3], [117, 42, 3], [130, 62, 4]];
  const half = (q) => base.map((p, i) => p.map((v, j) => mix(v, K6[i][j], q)));
  const K1 = base.slice();
  for (let i = 12; i < 28; i++) K1.push([138 + (i - 12) * 7, 71 + Math.sin(((i - 12) / 15) * 4.4) * 7, 5]);
  const K2 = half(0.2).slice(0, 11).concat([[137, 64, 4], [154, 50, 6], [142, 29, 8], [122, 39, 9], [114, 66, 9], [122, 90, 8], [133, 104, 7], [145, 109, 6], [157, 109, 6], [168, 106, 6], [178, 102, 6], [187, 98, 6], [196, 95, 6], [205, 93, 6], [214, 92, 6], [223, 93, 6], [233, 96, 6]]);
  const K3 = half(0.4).slice(0, 11).concat([[136, 62, 4], [148, 47, 6], [135, 30, 8], [118, 47, 9], [120, 79, 7], [139, 87, -3], [152, 68, -4], [157, 47, -4], [165, 32, -2], [174, 26, 0], [186, 29, 1], [196, 37, 1], [204, 47, 1], [211, 58, 1], [217, 69, 1], [223, 80, 1], [230, 93, 1]]);
  const K4 = half(0.65).slice(0, 11).concat([[132, 59, 4], [139, 42, 6], [126, 51, 8], [124, 77, 7], [136, 82, -3], [142, 64, -3], [152, 47, 1], [168, 36, 3], [184, 37, 3], [193, 52, 2], [183, 69, 1], [166, 76, 1], [150, 72, 1], [137, 66, 1], [153, 84, 0], [175, 98, 0], [202, 108, 0]]);
  const K5 = half(0.88).slice(0, 11).concat([[127, 57, 4], [134, 46, 6], [130, 59, 8], [128, 75, 6], [133, 73, -3], [137, 60, -3], [150, 46, 1], [170, 33, 3], [192, 32, 3], [203, 51, 2], [192, 71, 1], [170, 79, 1], [150, 72, 1], [135, 65, 1], [149, 82, 0], [167, 101, 0], [188, 121, 0]]);
  const TT = [0, 0.25, 0.46, 0.63, 0.79, 0.9, 1], KK = [K0, K1, K2, K3, K4, K5, K6];
  const WIDE = [6.8, 6.2, 5, 3.2, 5, 7.6, 8.4, 8.4, 8.4, 7.6, 5, 3.4, 5, 6.2, 5, 4, 4, 5, 7.6, 8.4, 8.4, 8.4, 7.6, 5, 3.2, 5, 6.2, 6.8].map((w) => w * 1.12);
  const shade = (q) => "#" + [[112, 172], [18, 40], [26, 50]].map(([a, b]) => Math.round(mix(a, b, cl(q))).toString(16).padStart(2, "0")).join("");

  // t: how far it is tied, 0..1. The knot is at 0,0. Coarser than on the card, as
  // several bows are on screen at once.
  function bow(t) {
    let s = 0;
    while (s < 5 && t > TT[s + 1]) s++;
    const v = cl((t - TT[s]) / (TT[s + 1] - TT[s]));
    const G = K0.map((_, i) => [0, 1, 2].map((j) => {
      const a = (KK[s - 1] || KK[s])[i][j], b = KK[s][i][j], c = KK[s + 1][i][j], d = (KK[s + 2] || KK[s + 1])[i][j];
      return b + v * v * (3 - 2 * v) * (c - b) + v * (1 - v) * (1 - v) * (s ? (c - a) / 2 : 0) - v * v * (1 - v) * (s === 5 ? 0 : (d - b) / 2);
    }));
    const tie = ph(t, 0, 0.26), snug = ph(t, 0.8, 1), C = [], Q = 5;
    for (let i = 0; i < 27; i++) for (let q = 0; q < Q + (i === 26 ? 1 : 0); q++) {
      const u = q / Q, a = G[Math.max(0, i - 1)], b = G[i], c = G[i + 1], d = G[Math.min(27, i + 2)];
      const at = (j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u * u * u);
      const w = mix(WIDE[i], WIDE[i + 1], u);
      C.push([at(0) - 131, at(1) - 60, mix(b[2], c[2], u), mix(7.5, mix(Math.max(w, 5.2), w, snug), tie)]);
    }
    const n = C.length, E = C.map((p, i) => {
      const a = C[Math.max(0, i - 2)], b = C[Math.min(n - 1, i + 2)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
      return { x: p[0], y: p[1], z: p[2], w: p[3], nx: -dy / l, ny: dx / l, a: Math.atan2(dy, dx) };
    });
    E.forEach((e, i) => { // narrower in tight turns
      const a = E[Math.max(0, i - 2)], b = E[Math.min(n - 1, i + 2)];
      let d = Math.abs(b.a - a.a);
      if (d > Math.PI) d = 2 * Math.PI - d;
      e.cap = Math.max(2.6, d > 0.05 ? ((Math.hypot(e.x - a.x, e.y - a.y) + Math.hypot(b.x - e.x, b.y - e.y)) / d) * 0.95 : 99);
    });
    const wd = E.map((_, i) => { let m = 0, c = 0; for (let j = Math.max(0, i - 2); j <= Math.min(n - 1, i + 2); j++) { m += Math.min(E[j].w, E[j].cap); c++; } return m / c; });
    const at = (i, q) => [E[i].x + E[i].nx * wd[i] * q, E[i].y + E[i].ny * wd[i] * q];
    const parts = [];
    for (let i = 0; i < n - 1; i += 5) {
      const e = Math.min(n - 1, i + 5), id = [];
      for (let j = i; j <= e; j++) id.push(j);
      const lit = 0.52 + 0.42 * E[Math.min(n - 1, i + 2)].ny + 0.1 * Math.sin(i * 0.38), top = id.map((j) => at(j, 1)), low = id.map((j) => at(j, -1)).reverse();
      const notch = (j) => [mix(E[j ? n - 1 : 0].x, E[j ? n - 4 : 3].x, 0.9), mix(E[j ? n - 1 : 0].y, E[j ? n - 4 : 3].y, 0.9)];
      const shape = i === 0 ? [notch(0)].concat(top, low) : e === n - 1 ? top.concat([notch(1)], low) : top.concat(low);
      const c = shade(lit);
      parts.push([E[Math.min(n - 1, i + 2)].z, `<path d="${path(shape, true)}" fill="${c}" stroke="${c}"/><path d="${path(top)}${path(low)}"/>${i > 2 && e < n - 3 && lit > 0.3 ? `<path d="${path(id.map((j) => at(j, 0.45)))}" stroke="#D98E93" opacity="${n1(0.15 + 0.5 * cl(lit))}"/>` : ""}`]);
    }
    let o = `<g fill="none" stroke="${DARK}" stroke-width=".8">${parts.map((p, i) => [p[0], i, p[1]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((p) => p[2]).join("")}</g>`;
    const kn = ph(t, 0.9, 1);
    if (kn > 0) o += `<g transform="rotate(${n1(mix(9, 0, kn))}) scale(${n1(mix(0.5, 1.2, kn) * 10) / 10} 1.16) translate(-131 -60)" stroke-linecap="round"><path d="M122.6 50.4C126 47.4 136 47.2 139.6 50.2C142.4 55 142.4 65 139.4 70C135.6 73 126.4 73 122.8 70.2C119.8 65 119.8 55.4 122.6 50.4Z" fill="#9A2029" stroke="${DARK}" stroke-width=".8"/><path d="M134.6 48.6C138.6 52 139.6 66 135.4 71.8C138 71.4 139 70.6 139.4 70C142.4 65 142.4 55 139.6 50.2C138.4 49.2 136.6 48.7 134.6 48.6Z" fill="#74131A"/><path d="M126.4 49C123.8 55 123.8 65 126.6 71.4M130.4 48.4C129 55 129.2 65 131 72M134.6 48.6C138.6 52 139.6 66 135.4 71.8" fill="none" stroke="${DARK}" stroke-width=".6" opacity=".75"/><path d="M128.2 51.4C126.8 56 126.8 63 128.2 68.4M132.8 52C133.6 57 133.6 63 132.8 67.6" fill="none" stroke="#E3A0A4" stroke-width=".8" opacity=".6"/></g>`;
    return o;
  }
  const TIED = bow(1);

  window.DiscountWidgets.bar.scene("cl-bow", {
    fonts: "https://fonts.googleapis.com/css2?family=Jost:wght@500&display=swap",
    look: { ink: INK, accent: RED, paper: "#FBF6F1", font: "'Jost','Century Gothic',system-ui,sans-serif", weight: 500, size: 18.5, wide: 0.53 },
    layout: (W) => ({ from: 46, to: W - 60 }),

    // Pale wrapping paper with a fine dot pattern and two soft folds.
    back(s) {
      const { W, H } = s;
      return `<defs><pattern id="${ID}dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.1" fill="#E2C3BB"/><circle cx="13" cy="13" r="1.1" fill="#E2C3BB"/></pattern><linearGradient id="${ID}fold" x1="0" x2="1"><stop offset="0" stop-color="#A9796E" stop-opacity="0"/><stop offset="1" stop-color="#A9796E" stop-opacity=".07"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="#FBF6F1"/><rect y="44" width="${W}" height="98" fill="#F6E8E2"/><rect y="44" width="${W}" height="98" fill="url(#${ID}dots)" opacity=".8"/><path d="M${W * 0.27 - 40} 44H${W * 0.27}L${W * 0.27 + 16} 142H${W * 0.27 - 24}ZM${W * 0.71 - 40} 44H${W * 0.71}L${W * 0.71 - 12} 142H${W * 0.71 - 52}Z" fill="url(#${ID}fold)"/><path d="M0 44H${W}M0 142H${W}" stroke="#E7D0C7" stroke-width="1"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x, p } = s;
      const gap = Math.min(...s.tiers.map((q, i) => (i ? q.x - s.tiers[i - 1].x : 200)));
      // The reel rolls a little ahead of s.x, so a new bow has room. At the end the
      // ribbon runs out: the reel is gone and a cut end is left.
      const done = k.ease((p - 0.97) / 0.03), rx = k.lerp(x + Math.min(30, gap * 0.35) * k.ease(p / 0.1), W - 22, done), x0 = s.from - 34, hw = gap < 50 ? 5.5 : 7.5;
      const wave = (q) => Y + Math.sin((q - x0) * 0.045) * 2.2 * k.clamp((rx - q) / 50) + Math.sin(t * 0.0012 + q * 0.03) * 0.7 * k.clamp((rx - q) / 50);
      const top = [], low = [], seam = [], seam2 = [];
      for (let q = x0; q < rx + 8; q += 14) {
        const y = wave(q);
        top.push([q, y - hw]); low.push([q, y + hw]);
        if (q > x0 + 6) { seam.push([q, y - hw * 0.62]); seam2.push([q, y + hw * 0.62]); }
      }
      top.push([rx + 8, Y - hw]); low.push([rx + 8, Y + hw]);
      if (p > 0.999) top.push([rx + 1, Y]);
      const band = k.line(top.concat(low.reverse(), [[x0 + 7, wave(x0 + 7)]]), true);
      const ribbon = `<path d="${band}" fill="#6B4238" fill-opacity=".2" transform="translate(1.5 4)"/><path d="${band}" fill="url(#${ID}velvet)" stroke="${DARK}" stroke-width=".8" stroke-linejoin="round"/><path d="${k.line(seam)}${k.line(seam2)}" fill="none" stroke="#E3A0A4" stroke-opacity=".55" stroke-width=".8" stroke-dasharray="3 2.5"/>`;

      const bows = s.tiers.map((q) => {
        const z = Math.min(q.last ? 0.66 : 0.52, (gap * (q.last ? 1.2 : 1.1)) / 160), tagR = Math.min(q.last ? 12 : 11, gap * 0.25 + 1);
        const tied = q.age < 0 ? 0 : k.clamp(q.age / 1200), y = q.last ? 126 : 124, sway = q.reached ? Math.sin(t * 0.0016 + q.x) * 3 + s.mv * 5 * Math.sin(t * 0.008) : 0;
        const c = q.reached ? RED : "#FFFDFA", ink = q.reached ? "#FFF" : "#8A5A55", ty = y - Y;
        const tag = `<g transform="translate(${f(q.x)} ${Y}) rotate(${f(sway)})"><path d="M0 6V${f(ty - tagR)}" stroke="#B58E62" stroke-width="1.2"/><g transform="translate(0 ${ty}) scale(${((tagR / 11) * q.pop).toFixed(3)})"><circle cy="1.6" r="11.5" fill="#6B4238" fill-opacity=".22"/><circle r="11" fill="${c}" stroke="${q.reached ? DARK : "#B98A84"}" stroke-width="1"/><circle r="8.9" fill="none" stroke="${q.reached ? "#E3A0A4" : "#DDBDB6"}" stroke-width=".7" stroke-dasharray="1.8 1.5"/><g transform="scale(${q.truck ? 0.58 : 0.66})">${q.truck ? k.truck(ink, 2.3) : k.percent(ink, 2.5)}</g></g></g>`;
        const knot = q.reached ? `<g transform="translate(${f(q.x)} ${Y}) scale(${(z * (1 + (q.pop - 1) * 0.4)).toFixed(3)})"><g transform="translate(4 9)" opacity="${(0.13 * k.ease(tied * 1.6 - 0.6)).toFixed(2)}"><ellipse cx="-42" cy="-8" rx="38" ry="28"/><ellipse cx="42" cy="-8" rx="38" ry="28"/></g>${q.age <= 1200 ? bow(k.ease(tied)) : `<use href="#${ID}bow"/>`}</g>` : "";
        return knot + tag;
      }).join("");

      // The reel: two card discs with the rest of the ribbon between them.
      const turn = (rx * 57.3) / 24, left = k.lerp(19, 14, p), hop = s.mv * Math.abs(Math.sin(t * 0.012)) * 0.8;
      let roll = "";
      for (let i = 0; i <= 5; i++) roll += `<ellipse cx="${f(8 - i * 1.6)}" cy="${f(-9 + i * 2.4)}" rx="${f(left * 0.84)}" ry="${f(left)}" fill="${i % 2 ? "#7D151D" : "#9A2029"}"/>`;
      const reel = done >= 1 ? "" : `<g opacity="${(1 - done).toFixed(2)}"><ellipse cx="${f(rx + 6)}" cy="101" rx="24" ry="5" fill="#6B4238" fill-opacity=".24"/><g transform="translate(${f(rx)} ${f(76 - hop)})">
<ellipse cx="9" cy="-10.5" rx="20.5" ry="24" fill="#D9BFA6" stroke="#A98463" stroke-width="1"/>${roll}<path d="M-10 3Q-9 21 0 25" fill="none" stroke="${DARK}" stroke-opacity=".5"/>
<ellipse cx="1.4" cy="1" rx="20.5" ry="24" fill="#C6A585"/><ellipse cy="3" rx="20.5" ry="24" fill="url(#${ID}card)" stroke="#A98463" stroke-width="1"/>
<g transform="translate(0 3) scale(.854 1) rotate(${f(turn)})"><circle r="20.5" fill="none" stroke="${RED}" stroke-width="1.3"/>${[0, 72, 144, 216, 288].map((a) => `<path d="M-3.6-9.5Q0-8.2 3.6-9.5L5-15.5Q0-18-5-15.5Z" fill="#E9D3BD" stroke="#B79475" stroke-width=".7" transform="rotate(${a})"/>`).join("")}<circle r="5.6" fill="#7A4B35"/><circle r="3.4" fill="#3E241A"/></g>
<path d="M-14-9Q-8-18 2-18.5" fill="none" stroke="#FFF" stroke-opacity=".9" stroke-width="2" stroke-linecap="round"/></g></g>`;
      return `<defs><linearGradient id="${ID}velvet" gradientUnits="userSpaceOnUse" x1="0" y1="${Y - 8}" x2="0" y2="${Y + 8}"><stop offset="0" stop-color="#83161E"/><stop offset=".4" stop-color="#AE2A34"/><stop offset="1" stop-color="#74131A"/></linearGradient><linearGradient id="${ID}card" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF9F0"/><stop offset="1" stop-color="#EBD6C0"/></linearGradient>${s.tiers.some((q) => q.age > 1200) ? `<g id="${ID}bow">${TIED}</g>` : ""}</defs>
<path d="M${f(rx)} ${Y}H${f(s.to)}" stroke="#C99A92" stroke-width="1.3" stroke-dasharray="4 5" stroke-linecap="round"/>${ribbon}${reel}${bows}
${k.confetti(s, s.to, 70, [RED, "#E3A0A4", "#C9A25A", "#FFFDFA", "#C4404A"])}`;
    },
  });
})();
