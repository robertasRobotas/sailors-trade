/*
  Cart layout of gn-bloom ("Growing grove"): the sun travels to the right and the
  grove grows up behind it. Every discount is a signpost where a big tree comes
  up, with the discount as its largest fruit.
*/
(function () {
  const INK = "#1F2A18", PAPER = "#FBF5E6", RED = "#8F2C10", SUN = "#F7D774", ORANGE = "#E8744F", ID = "dwb-gn-bloom-", SOIL = 138;
  const GREENS = ["#2F7A5C", "#4E8F4A", "#3C8468", "#6FA545", "#2E6E52"], CROWNS = ["#4E8F4A", "#2F7A5C", "#6FA545", "#3C8468", "#5B9A3E", "#E8744F"];
  const r2 = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };

  // The tree of the floating widget at growth g (0..1), 0,0 is its foot.
  function tree(g, k) {
    const { f, clamp, ease } = k;
    const Ht = 12 + 96 * g, wb = 1.6 + 6 * g, wt = 0.9 + 1.4 * g, bend = -5 * g, tipX = 3 * g;
    const P = (u) => [2 * (1 - u) * u * bend + u * u * tipX, -((1 - u) * u * Ht + u * u * Ht)];
    const blob = (cx, cy, rx, ry, j, c) => {
      const pts = [];
      for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2, w = 1 + (r2(i, j) - 0.5) * 0.2; pts.push([cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w]); }
      return `<path d="${k.smooth(pts, true).replace(/ Q/g, "Q")}" fill="${c}"/>`;
    };
    let branches = "", hatch = "", clumps = "", fruit = "";
    const pads = [];
    [[0.4, -1, 30, 0.5, 0.16], [0.52, 1, 28, 0.55, 0.28], [0.64, -1, 24, 0.62, 0.42], [0.76, 1, 20, 0.7, 0.54], [0.88, -1, 14, 0.85, 0.66]].forEach((q, i) => {
      const bg = ease((g - q[4]) / 0.3);
      if (bg <= 0.01) return;
      const o = P(q[0]), L = q[2] * bg * (0.75 + 0.25 * g), ex = o[0] + q[1] * L * Math.cos(q[3]), ey = o[1] - L * Math.sin(q[3]);
      branches += `M${f(o[0])} ${f(o[1])}Q${f(o[0] + q[1] * L * 0.55)} ${f(o[1] - L * 0.1)} ${f(ex)} ${f(ey)}`;
      pads.push({ x: ex + q[1] * 2, y: ey - 3, r: (4 + 9.5 * g) * bg, i });
    });
    pads.forEach((c) => {
      clumps += blob(c.x - c.r * 0.5, c.y + c.r * 0.25, c.r * 0.9, c.r * 0.62, 50 + c.i, GREENS[(c.i + 2) % 5]) + blob(c.x + c.r * 0.2, c.y - c.r * 0.1, c.r * 1.15, c.r * 0.78, 60 + c.i, GREENS[c.i % 5]);
    });
    const tr = 4.5 + 15.5 * g, tp = P(1), top = { x: tp[0], y: tp[1] - tr * 0.15, r: tr, i: 9 };
    clumps += blob(top.x - tr * 0.75, top.y + tr * 0.3, tr * 0.8, tr * 0.6, 71, GREENS[0]) + blob(top.x + tr * 0.8, top.y + tr * 0.2, tr * 0.75, tr * 0.58, 72, GREENS[2]) + blob(top.x, top.y - tr * 0.2, tr * 1.05, tr * 0.95, 73, GREENS[1]);
    pads.concat([top]).forEach((c) => {
      if (c.r > 5) for (let j = 0; j < 3; j++) hatch += `M${f(c.x + c.r * (0.25 + 0.22 * j))} ${f(c.y - c.r * 0.35 + j * c.r * 0.3)}l${f(c.r * 0.22)} ${f(c.r * 0.3)}`;
    });
    [[9, -0.3, -0.5], [1, 0.5, 0.1], [9, 0.6, 0.1], [0, -0.5, 0.1], [9, -0.7, 0.25], [2, -0.4, 0], [3, 0.5, 0.1], [0, 0.2, -0.3]].forEach((q, i) => {
      const c = q[0] === 9 ? top : pads.find((p) => p.i === q[0]), rr = 5.4 * Math.pow(clamp((g - 0.4) / 0.6), 0.6) * (c ? Math.min(1, c.r / 9) : 0);
      if (rr > 0.05) fruit += `<circle cx="${f(c.x + q[1] * c.r * 1.2)}" cy="${f(c.y + q[2] * c.r)}" r="${f(rr)}" fill="${i % 3 === 0 ? SUN : i % 2 ? "#F2A0B5" : ORANGE}"/>`;
    });
    return `<path d="M0-1L${f(8 + 38 * g)}-2.500Q${f(14 + 42 * g)} 1 ${f(8 + 38 * g)} 4.500L0 2.500Z" fill="#24331F" fill-opacity=".3"/><path d="${branches}" fill="none" stroke="#7A4420" stroke-width="${f(1 + 2.2 * g)}" stroke-linecap="round"/>
<path d="M${f(-wb)} 0Q${f(bend - wb * 0.45)} ${f(-Ht / 2)} ${f(tipX - wt)} ${f(-Ht)}L${f(tipX + wt)} ${f(-Ht)}Q${f(bend + wb * 0.5)} ${f(-Ht / 2)} ${f(wb)} 0Q0 ${f(1.5 + g)} ${f(-wb)} 0Z" fill="#8F4F24"/><path d="M${f(-wb * 0.45)}-2Q${f(bend - wb * 0.1)} ${f(-Ht / 2)} ${f(tipX - wt * 0.3)} ${f(-Ht * 0.92)}" fill="none" stroke="#E0953F" stroke-opacity=".85" stroke-width="${f(0.5 + 1.6 * g)}" stroke-linecap="round"/>
${clumps}<path d="${hatch}" fill="none" stroke="#16301F" stroke-opacity=".34" stroke-width="1.300" stroke-linecap="round"/>${fruit}`;
  }

  // The small trees between the discounts: round, tall and fir, 24 to 40 high.
  const crown = (j, k) => k.smooth(Array.from({ length: 11 }, (_, i) => { const a = (i / 11) * Math.PI * 2, w = 1 + (r2(i, 20 + j) - 0.5) * 0.16; return [Math.cos(a) * 9.5 * w, -23 + Math.sin(a) * 13 * w]; }), true);
  function small(j, k) {
    const c = CROWNS[j % 6], trunk = '<path d="M0 0V-16M0-10L4-15M0-7L-3.500-12" fill="none" stroke="#5B3A22" stroke-width="2.200" stroke-linecap="round"/>';
    if (j % 4 === 3) return `<path d="M0 0V-8" stroke="#5B3A22" stroke-width="2.600"/><path d="M-9-6L0-20L9-6ZM-7.500-14L0-28L7.500-14ZM-5.500-22L0-36L5.500-22Z" fill="${GREENS[j % 5]}"/><path d="M0-36L5.500-22H1ZM0-26L7.500-14H1.500ZM0-18L9-6H2Z" fill="#16301F" fill-opacity=".18"/>`;
    return `${trunk}<path d="${crown(j, k)}" fill="${c}"/><path d="M3-33q4 4 3.500 9M0-28q4 3 3.500 8M-4-20q3 3 6 3" fill="none" stroke="#16301F" stroke-opacity=".3" stroke-width="1.200" stroke-linecap="round"/><path d="M-6-27q0-5 4-6.500" fill="none" stroke="#FFF" stroke-opacity=".3" stroke-width="1.600" stroke-linecap="round"/>`;
  }
  let still = ""; // what looks the same in every frame, drawn once: full-grown tree, seedling, small trees

  window.DiscountWidgets.bar.scene("gn-bloom", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&display=swap",
    look: { ink: INK, accent: RED, paper: "#DCEAF6", font: "'Fraunces',Georgia,serif", weight: 700, italic: true, size: 19, wide: 0.52 },
    layout: (W) => ({ from: 34, to: W - 46 }),

    back(s, k) {
      const { W, H } = s, { f } = k;
      const range = (y, a, len, o) => { let d = `M0 184V${y}`; for (let x = 0; x <= W + 12; x += 12) d += `L${x} ${f(y - a * Math.abs(Math.sin(x / len + o)) - a * 0.4 * Math.sin(x / len / 0.43))}`; return `${d}V184Z`; };
      return `<defs><linearGradient id="${ID}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9CBEC"/><stop offset=".7" stop-color="#DDEBF5"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${ID}sky)"/>
<path d="${range(112, 22, 62, 0.4)}" fill="#F8EEDC"/><path d="${range(126, 12, 47, 1.6)}" fill="#EBDDBB"/><rect y="141" width="${W}" height="43" fill="#CFDB9E"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x } = s;
      if (!still) still = `<g id="${ID}tree">${tree(1, k)}</g><g id="${ID}seed">${tree(0.05, k)}</g>${[0, 1, 2, 3, 5, 7].map((j) => `<g id="${ID}s${j}">${small(j, k)}</g>`).join("")}<g id="${ID}fruit"><path d="M0-10.500C4-14 14-12.500 14.500-2C15 8 7 15 0 12.500C-7 15-15 8-14.500-2C-14-12.500-4-14 0-10.500Z" fill="#CF3F25" stroke="#7E2110" stroke-width="1.200"/><path d="M14.500-2C15 8 7 15 0 12.500C7 10 11 4 9.500-10.500Q14-8 14.500-2Z" fill="#7E2110" fill-opacity=".28"/><path d="M-11-3Q-10.500-8.500-6-9.500" fill="none" stroke="#FFF" stroke-opacity=".75" stroke-width="2.200" stroke-linecap="round"/><path d="M0-10.500Q0-15 3-16.500" fill="none" stroke="#4A2A14" stroke-width="2" stroke-linecap="round"/><path d="M1-14Q7-19 11-14Q6-11 1-14Z" fill="#B5D36A" stroke="#4A6A24" stroke-width=".7"/></g><g id="${ID}post"><path d="M0 2V-40" stroke="#7A4420" stroke-width="3" stroke-linecap="round"/><path d="M-.8 1V-40" stroke="#E0953F" stroke-opacity=".7" stroke-width=".9"/></g><g id="${ID}board"><path d="M-15-55Q0-57 15-55.500Q16.500-46 15-35.500Q0-34-15-35Q-16.200-45-15-55Z" stroke="#7A4420" stroke-width="1.500" stroke-linejoin="round"/><path d="M-12-52.500h7M6-37.800h6" stroke="#7A4420" stroke-opacity=".35" stroke-width="1" stroke-linecap="round"/></g>`;
      const front = s.p <= 0 ? 6 : x, up = (gx, w = 40) => k.clamp((front - gx + 12) / w);
      let clouds = "";
      for (let i = 0; i < Math.ceil(W / 170); i++) {
        const span = W + 90, cx = (i * 178 + 90 * r2(i, 1) + t * 0.0025) % span - 45;
        clouds += `<path transform="translate(${f(cx)} ${f(48 + 16 * r2(i, 3))}) scale(${(0.5 + 0.2 * r2(i, 4)).toFixed(2)})" d="M0 15C3 8 21 6 34 12C42 3 62 3 70 12C76 9 88 11 90 17C64 21 20 21 0 15Z" fill="${s.nobg ? "#C5DAF1" : "#F8EEDC"}"/>`;
      }
      // The ground: orange bushes come up on the back edge where the sun has been.
      const hy = (gx) => 131 - 3.5 * Math.sin(gx / 58 + 0.6) - 1.5 * Math.sin(gx / 23);
      let hill = `M-4 142V${f(hy(-4))}`, lush = `M-4 142V${f(hy(-4))}`, bush = `M-4 ${f(hy(-4) + 4)}`;
      for (let gx = 0; gx <= W + 12; gx += 12) hill += `L${gx} ${f(hy(gx))}`;
      for (let gx = 0; gx < front; gx += 8) lush += `L${gx} ${f(hy(gx))}`;
      for (let gx = 0; gx < Math.min(W + 6, front); gx += 11) { const h = (6 + 8 * r2(gx, 71)) * k.ease(up(gx, 46)); bush += `Q${f(gx - 6)} ${f(hy(gx) - h * 1.7)} ${gx} ${f(hy(gx) - h * 0.35)}`; }
      let tufts = "", dots = "";
      for (let i = 0; i < W / 19; i++) {
        const gx = 6 + i * 19 + 9 * r2(i, 31), u = up(gx, 26), y = 136 + 4 * r2(i, 32);
        if (u > 0.05) tufts += `M${f(gx)} ${f(y)}l${f(-1.6 * u)} ${f(-4.5 * u)}M${f(gx + 1.5)} ${f(y)}l${f(0.6 * u)} ${f(-6 * u)}M${f(gx + 3)} ${f(y)}l${f(2.4 * u)} ${f(-4 * u)}`;
        if (i % 3 === 1 && u > 0.6) dots += `<circle cx="${f(gx + 7)}" cy="${f(y)}" r="1.500" fill="${[PAPER, SUN, "#F2A0B5"][i % 9 > 5 ? 0 : i % 9 > 2 ? 1 : 2]}"/>`;
      }
      let trees = "";
      const n = Math.round(W / 27);
      for (let i = 0; i < n; i++) {
        const gx = 14 + (i * (W - 22)) / (n - 1) + 8 * (r2(i, 5) - 0.5), u = k.clamp(up(gx, 52));
        if (u <= 0 || s.tiers.some((q) => Math.abs(q.x - gx) < 21)) continue;
        const z = (0.85 + 0.55 * r2(i, 8)) * (u < 1 ? k.back(u) : 1);
        if (z > 0.02) trees += `<g transform="translate(${f(gx)} ${f(hy(gx) + 3)}) rotate(${f(Math.sin(t * 0.0013 + i) * 1.6 + s.mv * 2 * Math.sin(t * 0.01 + i))}) scale(${z.toFixed(3)})"><use href="#${ID}s${[1, 5, 3, 0, 7, 2, 1, 5, 0, 3, 2, 7][i % 12]}"/></g>`;
      }
      const big = s.tiers.map((q, i) => {
        const g = q.reached ? k.lerp(0.36, 1, k.ease(q.age / 850)) : 0.05 + 0.31 * k.ease((front - q.x + 74) / 74), foot = SOIL + 1;
        const z = (q.last ? 0.64 : 0.6) * (1 + (q.pop - 1) * 0.5), sway = Math.sin(t * 0.0014 + i) * 0.9, fruit = q.reached ? k.back(k.clamp((q.age - 90) / 460)) : 0;
        const sign = q.reached ? 1 - k.clamp(q.age / 260) : 1, side = i % 2 ? -1 : 1, ink = "#6B4A26";
        const art = g >= 1 ? `<use href="#${ID}tree"/>` : g <= 0.05 ? `<use href="#${ID}seed"/>` : tree(g, k);
        return `<g transform="translate(${f(q.x)} ${foot})">${sign > 0 ? `<g transform="scale(${sign.toFixed(3)})" opacity="${sign.toFixed(2)}"><use href="#${ID}post"/><use href="#${ID}board" fill="${q.next ? SUN : PAPER}"/><g transform="translate(0-45.300) scale(${q.truck ? 0.88 : 0.9})">${q.truck ? k.truck(ink, 2) : k.percent(ink, 2.4)}</g></g>` : ""}
<g transform="translate(${q.reached ? 0 : -9 * side} 0) rotate(${f(sway)}) scale(${f(z * side * 100) / 100} ${z.toFixed(3)})">${art}</g>${fruit > 0.02 ? `<g transform="translate(${f(sway * 0.8)} ${f(-(12 + 72 * g) * z)}) scale(${(fruit * q.pop * (0.4 + 0.6 * g)).toFixed(3)})"><use href="#${ID}fruit"/><g transform="translate(0 1) scale(${q.truck ? 0.8 : 0.86})">${q.truck ? k.truck("#FFF", 2.3) : k.percent("#FFF", 2.7)}</g></g>` : ""}</g>`;
      }).join("");
      // The sun, turning slowly; its light falls on the ground below.
      const sy = 69 - 2 * Math.sin(s.p * Math.PI), z = 1 + 0.03 * Math.sin(t * 0.002) + s.mv * 0.06;
      let rays = "";
      for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2 + t * 0.00018, r = i % 2 ? 19 : 21.5; rays += `M${f(16.5 * Math.cos(a))} ${f(16.5 * Math.sin(a))}L${f(r * Math.cos(a))} ${f(r * Math.sin(a))}`; }
      const sun = `<path d="M${f(x - 9)} ${f(sy)}L${f(x - 34)} ${SOIL}H${f(x + 26)}L${f(x + 9)} ${f(sy)}Z" fill="url(#${ID}ray)"/><g transform="translate(${f(x)} ${f(sy)}) scale(${z.toFixed(3)})"><circle r="25" fill="${SUN}" fill-opacity=".25"/><path d="${rays}" stroke="${s.nobg ? "#EDB83A" : "#F9E08C"}" stroke-width="2.600" stroke-linecap="round"/><circle r="13" fill="${SUN}" stroke="#E9B53C" stroke-width="1.200"/><path d="M-8.500-3Q-6.500-8-1.500-9" fill="none" stroke="#FFF" stroke-opacity=".8" stroke-width="2" stroke-linecap="round"/></g>`;
      let birds = "";
      if (s.maxed || s.mv > 0.05) for (let i = 0; i < 3; i++) {
        const bx = s.maxed ? ((t * 0.03 + i * 24) % (W + 90)) - 45 : x + 34 + i * 13, by = 58 + (i % 2) * 8 + Math.sin(t * 0.004 + i) * 3, w = 2.5 + Math.sin(t * 0.02 + i * 2) * 1.8, o = s.maxed ? 1 : k.clamp(s.mv * 2) * k.clamp((W - 12 - bx) / 20);
        birds += `<path d="M${f(bx - 5)} ${f(by - w)}Q${f(bx - 2)} ${f(by - w - 1)} ${f(bx)} ${f(by)}Q${f(bx + 2)} ${f(by - w - 1)} ${f(bx + 5)} ${f(by - w)}" fill="none" stroke="${INK}" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round" opacity="${o.toFixed(2)}"/>`;
      }
      return `<defs><linearGradient id="${ID}ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBE6A0" stop-opacity=".75"/><stop offset="1" stop-color="#FBE6A0" stop-opacity=".12"/></linearGradient>${still}</defs>
${clouds}${sun}${birds}
<path d="${bush}L${f(front)} 142H-4Z" fill="${ORANGE}"/><path d="${hill}V${s.nobg ? 143 : 146}H-4Z" fill="#D5D9A2"/><path d="${lush}L${f(front)} ${f(hy(front) + 1)}Q${f(front + 10)} ${f(hy(front) + 3)} ${f(front + 16)} 142Z" fill="#A9B870"/>
${trees}<path d="M-4 ${SOIL + 2}Q${f(W * 0.25)} ${SOIL - 3} ${f(W * 0.5)} ${SOIL}T${W + 4} ${SOIL - 1}V${s.nobg ? 143 : 146}Q${f(W * 0.6)} ${s.nobg ? 142 : 148} ${f(W * 0.35)} ${s.nobg ? 143 : 145}T-4 ${s.nobg ? 142 : 147}Z" fill="#B9C581"/><path d="${tufts}" fill="none" stroke="#6E8A3C" stroke-width="1.300" stroke-linecap="round"/>${dots}
${big}
${k.confetti(s, x, 74, [ORANGE, SUN, "#F2A0B5", "#4E8F4A", "#6FA545", PAPER])}`;
    },
  });
})();
