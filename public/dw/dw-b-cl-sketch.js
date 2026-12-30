/*
  Cart layout of cl-sketch ("The fashion sketch"): a pencil works its way to the
  right over a sketchbook page and draws a high heel at every discount, line by
  line. A finished shoe gets a wash of colour, and the last one is the largest.
*/
(function () {
  const INK = "#292929", RED = "#941D24", ID = "dwb-cl-sketch-", GROUND = 136;
  // The shoe of the floating widget, stroke by stroke: [start, end, curves].
  const STROKES = [
    [0, 0.25, [[84, 64, 104, 70, 122, 97, 146, 107], [146, 107, 164, 112, 188, 112, 207, 109]]],
    [0.25, 0.48, [[76, 57, 78, 78, 81, 96, 83, 113], [83, 113, 85, 113, 86, 113, 88, 113], [88, 113, 88, 98, 92, 84, 103, 74]]],
    [0.48, 0.62, [[76, 57, 72, 48, 71, 38, 73, 28], [73, 28, 92, 54, 116, 76, 150, 80]]],
    [0.62, 0.74, [[150, 80, 176, 82, 198, 94, 208, 103], [208, 103, 211, 107, 210, 109, 207, 109]]]];
  // Three ways to finish it: a bow, an ankle strap, a round buckle.
  const TRIMS = [
    [[0.74, 0.88, [[152, 80, 140, 60, 124, 66, 132, 77], [132, 77, 136, 86, 146, 85, 152, 80], [152, 80, 160, 58, 180, 62, 173, 75], [173, 75, 170, 84, 160, 85, 152, 80]]],
      [0.88, 1, [[152, 80, 146, 88, 141, 94, 134, 97], [134, 97, 142, 94, 150, 88, 152, 80], [152, 80, 157, 90, 163, 95, 171, 98]]]],
    [[0.74, 0.9, [[74, 36, 82, 22, 108, 18, 122, 28], [122, 28, 128, 36, 116, 46, 96, 52]]],
      [0.9, 1, [[116, 24, 122, 22, 128, 26, 127, 32], [127, 32, 124, 37, 116, 35, 115, 29], [115, 29, 115, 26, 116, 24, 116, 24]]]],
    [[0.74, 0.88, [[148, 79, 146, 70, 156, 66, 163, 70], [163, 70, 170, 75, 168, 86, 160, 87], [160, 87, 152, 88, 148, 84, 148, 79]]],
      [0.88, 1, [[154, 78, 154, 74, 160, 73, 162, 77], [162, 77, 163, 81, 157, 83, 154, 78]]]]];
  const SHOE = "M73 28C92 54 116 76 150 80C176 82 198 94 208 103C211 107 210 109 207 109C188 112 164 112 146 107C122 97 104 70 84 64L76 57C72 48 71 38 73 28Z";
  const HEEL = "M76 57C78 78 81 96 83 113H88C88 98 92 84 103 74C96 69 90 66 84 64Z";
  const WASH = ["#C4404A", "#C98A3C", "#5B7C99", "#B0597E", "#6E8B62"];

  const curve = (cs) => `M${cs[0][0]} ${cs[0][1]}${cs.map((c) => `C${c.slice(2).join(" ")}`).join("")}`;
  const cubic = (p, u) => {
    const v = 1 - u, a = v * v * v, b = 3 * v * v * u, c = 3 * v * u * u, d = u * u * u;
    return [a * p[0] + b * p[2] + c * p[4] + d * p[6], a * p[1] + b * p[3] + c * p[5] + d * p[7]];
  };
  // Points along a stroke with their distance, for the pencil's tip.
  const measure = (cs) => {
    const pts = [], len = [0];
    cs.forEach((c) => { for (let i = 0; i <= 16; i++) pts.push(cubic(c, i / 16)); });
    for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    return { pts, len };
  };
  const SHOES = TRIMS.map((trim) => STROKES.concat(trim).map(([a, b, cs], i) => ({ a, b, d: curve(cs), trim: i > 3, ...measure(cs) })));
  // Every line once; the shoes refer to them, which keeps a frame small.
  const LINES = `<defs><path id="${ID}ghost" d="${SHOE}M83 113L76 57M88 113Q88 90 103 74"/><path id="${ID}guide" d="M80 12L87 120M58 22C96 66 150 74 222 108M146 116C140 88 164 70 190 82C218 94 222 114 204 118"/><g id="${ID}shade"><path d="M146 107C122 97 104 70 84 64L92 62C110 68 126 92 150 101C170 107 190 106 208 103C211 107 210 109 207 109C188 112 164 112 146 107Z" fill="${INK}" fill-opacity=".22"/><path d="M84 40C98 58 118 74 146 83M168 87C180 89 190 94 197 99" fill="none" stroke="#FFF" stroke-opacity=".6" stroke-width="3.4" stroke-linecap="round"/></g>${SHOES.map((shoe, i) => shoe.map((st, j) => `<path id="${ID}${i}-${j}" d="${st.d}" pathLength="100"/>`).join("")).join("")}</defs>`;
  const along = (st, q) => {
    const L = q * st.len[st.len.length - 1], i = Math.max(1, st.len.findIndex((v) => v >= L - 1e-6)), u = (L - st.len[i - 1]) / (st.len[i] - st.len[i - 1] || 1);
    return [0, 1].map((j) => st.pts[i - 1][j] + (st.pts[i][j] - st.pts[i - 1][j]) * u);
  };

  window.DiscountWidgets.bar.scene("cl-sketch", {
    fonts: "https://fonts.googleapis.com/css2?family=Jost:wght@500&display=swap",
    look: { ink: INK, accent: RED, paper: "#FFFDF9", font: "'Jost','Century Gothic',system-ui,sans-serif", weight: 500, size: 18.5, wide: 0.53 },
    layout: (W) => ({ from: 36, to: W - 74 }),

    // A page of a ring-bound sketchbook.
    back(s) {
      const { W, H } = s;
      let coil = "";
      for (let y = 13; y < H; y += 17.5) coil += `<circle cx="13" cy="${y}" r="2.6" fill="#D8D0C5"/><path d="M13 ${y}C8 ${y - 6} 2 ${y - 5} -3 ${y - 2}" fill="none" stroke="#6F6A64" stroke-width="2.2" stroke-linecap="round"/><path d="M12 ${y - 1.4}C8 ${y - 6} 3 ${y - 5.4} -2 ${y - 3}" fill="none" stroke="#FFF" stroke-opacity=".6" stroke-width=".7"/>`;
      return `<defs><pattern id="${ID}grid" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r=".7" fill="#CFC6BA"/></pattern><linearGradient id="${ID}page" x1="0" x2="1"><stop offset="0" stop-color="#EFE8DD"/><stop offset=".07" stop-color="#FFFDF9"/><stop offset="1" stop-color="#FCF8F1"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#${ID}page)"/><rect x="24" y="44" width="${W - 24}" height="98" fill="url(#${ID}grid)"/>${coil}`;
    },

    draw(s, k) {
      const { f, clamp } = k, { W, t, p } = s;
      const sizes = s.tiers.map((q, i) => {
        const prev = i ? s.tiers[i - 1].x : s.from - 8, next = q.last ? 200 : s.tiers[i + 1].x - q.x;
        return Math.min(q.last ? 0.76 : 0.64, (Math.min(q.x - prev, next) * 0.94) / 138);
      });
      let tip = null, shoes = "", marks = "";
      s.tiers.forEach((q, i) => {
        const z = sizes[i], ox = q.x - 142 * z, oy = GROUND - 113.5 * z, prev = i ? s.tiers[i - 1].x : s.from;
        // The shoe is drawn over the last stretch before its discount.
        const start = Math.max(prev + (i ? 4 : 0), q.x - Math.max(120 * z, (q.x - prev) * 0.72));
        const done = q.reached ? 1 : clamp((s.x - start) / (q.x - start)), kind = i % 3, wash = q.last ? RED : WASH[i % WASH.length];
        const lw = 1.25 / z, tone = q.reached ? k.ease(q.age / 700) : 0;
        let o = `<use href="#${ID}ghost" fill="none" stroke="#B3A999" stroke-width="${f(1 / z)}" stroke-dasharray="${f(3 / z)} ${f(2.6 / z)}"/>`;
        // Construction lines, as on the card.
        o += `<use href="#${ID}guide" fill="none" stroke="#DDD6CC" stroke-width="${f(0.6 / z)}"/>`;
        if (tone > 0) o += `<g opacity="${tone.toFixed(2)}"><path d="${SHOE}${HEEL}" fill="${wash}" fill-opacity="${q.last ? 0.85 : 0.55}" transform="translate(${f(2.2 * (1 - tone) + 1.6)} 1.4)"/><use href="#${ID}shade"/></g>`;
        SHOES[kind].forEach((st, j) => {
          const d = clamp((done - st.a) / (st.b - st.a));
          if (d <= 0) return;
          const dash = d < 1 ? ` stroke-dasharray="${f(d * 100)} 300"` : "", c = st.trim ? (q.last && tone > 0.5 ? "#5E0F15" : wash) : INK;
          const line = `<use href="#${ID}${kind}-${j}"`;
          o += `${line} fill="${st.trim && tone > 0.5 ? "#FFFDF9" : "none"}" fill-opacity=".7" stroke="${c}" stroke-width="${f(lw)}"${dash}/>${line} fill="none" stroke="${c}" stroke-opacity=".45" stroke-width="${f(lw * 0.45)}" transform="translate(1.6 -1.4)"${dash}/>`;
          if (d < 1 && !tip) { const a = along(st, d); tip = [ox + a[0] * z, oy + a[1] * z]; }
        });
        if (!tip && !q.reached && done > 0) tip = [ox + 84 * z, oy + 64 * z];
        // Where the pencil has to be when it starts on this shoe and when it leaves it.
        q.sx = start; q.first = [ox + 84 * z, oy + 64 * z];
        shoes += `<g transform="translate(${f(ox)} ${f(oy)}) scale(${z.toFixed(3)})" stroke-linecap="round" stroke-linejoin="round">${o}</g>`;

        const r = Math.min(q.last ? 12 : 11, 26 * z) * q.pop, mx = ox + 178 * z, my = Math.min(oy + 44 * z, GROUND - 76 * z), ink = q.reached ? "#FFF" : "#6B665F";
        marks += `<g transform="translate(${f(mx)} ${f(my)}) scale(${(r / 11).toFixed(3)}) rotate(-6)"><path d="M-10.6 1.4C-11.4-6-5-11.4 1-10.8C7.6-10.4 11.4-5 10.8 1C10.2 7.4 4.6 11.2-1.2 10.8C-7 10.4-10.8 6.4-10.6 1.4Z" fill="${q.reached ? RED : "#FFFDF9"}" stroke="${q.reached ? RED : "#8C857B"}" stroke-width="1.3"/><path d="M-11.4-1C-11-8-3-12.6 3-11.4C9-10 12.4-4 11 2.6C9.6 8.6 3 12.4-3 11.2" fill="none" stroke="${q.reached ? RED : "#8C857B"}" stroke-opacity=".7" stroke-width=".9" stroke-linecap="round"/><g transform="scale(${q.truck ? 0.6 : 0.68})">${q.truck ? k.truck(ink, 2.2) : k.percent(ink, 2.4)}</g></g>`;
      });

      // The ground line grows with the pencil; between two shoes the pencil draws it.
      const wob = (q) => GROUND + Math.sin(q * 0.09) * 0.7 + Math.sin(q * 0.031) * 0.6;
      let ground = "", faint = "";
      for (let q = s.from - 10; q <= W - 12; q += 14) { const c = `${q <= s.from - 10 ? "M" : "L"}${f(q)} ${f(wob(q))}`; faint += c; if (q < s.x) ground += c; }
      if (ground) ground += `L${f(s.x)} ${f(wob(s.x))}`;
      const next = s.tiers.find((q) => !q.reached);
      if (!tip || (next && s.x < next.sx)) {
        const from = [s.x, wob(s.x)];
        const lift = next ? k.ease((s.x - (next.sx - 12)) / 12) : 0;
        tip = next ? [k.lerp(from[0], next.first[0], lift), k.lerp(from[1], next.first[1], lift) - 6 * Math.sin(Math.PI * lift)] : from;
      }
      // Finished: the pencil stands beside the last shoe, clear of the drawing.
      const still = Math.sin(t * 0.0021), shake = s.mv * Math.sin(t * 0.05) * 1.2;
      const L = 64, px = s.maxed ? W - 15 : tip[0], py = s.maxed ? GROUND - 3 + still : tip[1] - (1 - Math.min(1, s.mv * 4)) * (1.5 + still);
      // It leans to the right as a hand holds it, but stays on the page and off the heading.
      const lean = Math.max(Math.acos(clamp((py - 46) / L)) * 57.3, Math.min(s.maxed ? 5 : 52, Math.asin(clamp((W - 9 - px) / L)) * 57.3)) + shake;
      const pencil = `<path d="M${f(px + 2)} ${f(py + 2)}l${f(Math.sin(lean / 57.3) * L + 9)} ${f(-Math.cos(lean / 57.3) * L * 0.72)}" stroke="#7A6A55" stroke-opacity=".16" stroke-width="8" stroke-linecap="round"/><g transform="translate(${f(px)} ${f(py)}) rotate(${f(lean)})" stroke-linejoin="round"><path d="M-4.2-13V-54H4.2V-13L2.8-11.6L1.4-13L0-11.6L-1.4-13L-2.8-11.6Z" fill="#F2C14E" stroke="${INK}" stroke-width="1"/><path d="M1.4-13V-54H4.2V-13L2.8-11.6Z" fill="#C98F22" fill-opacity=".75"/><path d="M-1.4-14V-54" stroke="#FFF" stroke-opacity=".75" stroke-width="1.3"/><path d="M0 0L-4.2-13L-2.8-11.6L-1.4-13L0-11.6L1.4-13L2.8-11.6L4.2-13Z" fill="#EBDCC6" stroke="${INK}" stroke-width=".9"/><path d="M0 0L-1.4-4.4H1.4Z" fill="${INK}"/><path d="M-4.2-54V-58.5H4.2V-54Z" fill="#C9C4BC" stroke="${INK}" stroke-width=".9"/><path d="M-4.2-58.5V-62Q-4.2-65 0-65T4.2-62V-58.5Z" fill="${RED}" stroke="${INK}" stroke-width=".9"/></g>`;
      return `${LINES}<path d="${faint}" fill="none" stroke="#DDD6CC" stroke-width=".9"/><path d="${ground}" fill="none" stroke="${INK}" stroke-width="1.3" stroke-linecap="round"/><path d="${ground}" fill="none" stroke="${INK}" stroke-opacity=".35" stroke-width=".8" transform="translate(2 1.6)"/>${shoes}${pencil}${marks}
${k.confetti(s, s.to, 70, [RED, "#F2C14E", "#5B7C99", "#E3A0A4", INK])}`;
    },
  });
})();
