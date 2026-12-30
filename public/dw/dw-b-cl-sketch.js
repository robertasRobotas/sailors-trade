/*
  Cart layout of cl-sketch ("The fashion sketch"): fine pencil drawings on white
  paper, as in the floating widget. On the way to a discount the pencil draws that
  discount's piece (bag, dress, hat, ...), line by line; the last is always the high
  heel with the red bow. The red line below shows how far the cart is.
*/
(function () {
  const INK = "#292929", RED = "#941D24", ID = "dwb-cl-sketch-", LINE = 128, GROUND = 109;
  // Every piece stands on 0,0. `ink` and then `red` are drawn in this order; `fine`
  // comes along with the ink; `wash` is the shape that gets a light tint.
  const HEEL = {
    w: 84, big: 1, tr: "translate(-85.2 -68.1) scale(.6)", z: 0.6, ox: -85.2, oy: -68.1,
    ink: ["M84 64C104 70 122 97 146 107C164 112 188 112 207 109", "M76 57C78 78 81 96 83 113L88 113C88 98 92 84 103 74", "M76 57C72 48 71 38 73 28C92 54 116 76 150 80", "M150 80C176 82 198 94 208 103C211 107 210 109 207 109"],
    red: ["M152 80C140 60 124 66 132 77C136 86 146 85 152 80C160 58 180 62 173 75C170 84 160 85 152 80", "M152 80C146 88 141 94 134 97", "M152 80C157 90 163 95 171 98"],
    fine: "M73 28C82 30 90 40 98 48C112 62 130 74 150 80M172 88C184 92 194 98 200 104M80 60C81 74 83 90 85 106",
    wash: "M73 28C92 54 116 76 150 80C176 82 198 94 208 103C211 107 210 109 207 109C188 112 164 112 146 107C122 97 104 70 84 64L76 57C72 48 71 38 73 28Z",
  };
  const PIECES = [
    { // Handbag
      w: 60, ink: ["M-24-32C-26-22-28-10-28.500-4C-28.500-1-27 0-24 0C-10 1 10 1 24 0C27 0 28.500-1 28.500-4C28-10 26-22 24-32", "M-24-32C-10-33.500 10-33.500 24-32", "M-13-32.600C-14-60 14-60 13-32.600", "M-24-32C-22-19-9-14 0-14C9-14 22-19 24-32"],
      red: ["M0-17.500C4.600-17.500 4.600-10.500 0-10.500C-4.600-10.500-4.600-17.500 0-17.500", "M13-32C18-29 18-25 17-21L14.500-12M17-21L17.500-11M17-21L20.500-12.500"],
      fine: "M-10-32.600C-10.500-55 10.500-55 10-32.600M-26-5C-10-3.500 10-3.500 26-5M-20.500-29C-18-20-8-16.500-4-16.200",
      wash: "M-24-32C-26-22-28-10-28.500-4C-28.500-1-27 0-24 0C-10 1 10 1 24 0C27 0 28.500-1 28.500-4C28-10 26-22 24-32C10-33.500-10-33.500-24-32Z",
    },
    { // Dress
      w: 54, ink: ["M-7-60C-8.500-56-10-53-10-49C-6-45-2-45 0-48C2-45 6-45 10-49C10-53 8.500-56 7-60", "M-10-49C-10.500-43-8-39-7-35C-9-23-17-11-24-2", "M-24-2C-17 3-10-2-4 0C3 2.500 9-2.500 14-.5C18 1 21 0 24-2", "M10-49C10.500-43 8-39 7-35C9-23 17-11 24-2"],
      red: ["M-7.200-35.500C-3-34 3-34 7.200-35.500", "M6-34.500C1-41-1-33 6-34.500C12-42 14-33 6-34.500", "M6-34.500C6-29 5-26 3-22M6-34.500C8-29 10-27 12-24"],
      fine: "M-3.500-33C-5-21-9-10-12-1M1-33C1-21 0-10-1 0M9-20C12-12 15-6 17-1M-6-46C-6-42-5-39-4-36",
      wash: "M-10-49C-6-45-2-45 0-48C2-45 6-45 10-49C10.500-43 8-39 7-35C9-23 17-11 24-2C21 0 18 1 14-.5C9-2.500 3 2.500-4 0C-10-2-17 3-24-2C-17-11-9-23-7-35C-8-39-10.500-43-10-49Z",
    },
    { // Sun hat
      w: 78, ink: ["M-19-22C-20-40-12-46-3-44.500C0-43.500 3-44 6-45C14-46 20-39 19-22", "M-19-22C-30-19-38-15-37-10C-35-3-17-4 0-4C17-4 35-1 37-9C38-14 30-19 19-22", "M-19-22C-9-16 9-16 19-22"],
      red: ["M-19.500-28C-9-22 9-22 19.500-28", "M17-21.500C22-27 27-24 17-21.500C21-14 26-17 17-21.500", "M17-21.500C20-15 23-11 28-8"],
      fine: "M-31-11C-18-7 16-7 31-11M-9-41C-13-38-14-33-14-29M-26-15C-14-11 8-11 20-13",
      wash: "M-19-22C-20-40-12-46-3-44.500C0-43.500 3-44 6-45C14-46 20-39 19-22C30-19 38-14 37-9C35-1 17-4 0-4C-17-4-35-3-37-10C-38-15-30-19-19-22Z",
    },
    { // Perfume
      w: 46, ink: ["M-12-34C-18-34-20-32-20-27L-20-5C-20-1-18 0-14 0L14 0C18 0 20-1 20-5L20-27C20-32 18-34 12-34L-12-34", "M-5-34L-5-39L5-39L5-34", "M-8-39L-8-53C-8-56 8-56 8-53L8-39L-8-39"],
      red: ["M-10-24L10-24L10-10L-10-10L-10-24", "M-5-17C-2-20 2-14 5-17"],
      fine: "M-16-28L-16-6C-16-4-15-3.500-13-3.500L13-3.500C15-3.500 16-4 16-6L16-28M-4-52L-4-42M0-52.500L0-42M4-52L4-42",
      wash: "M-12-34C-18-34-20-32-20-27L-20-5C-20-1-18 0-14 0L14 0C18 0 20-1 20-5L20-27C20-32 18-34 12-34Z",
    },
    { // Sunglasses
      w: 78, ink: ["M-36-36C-26-39-10-37-5-32C-3-20-10-12-19-12C-29-12-33-22-36-36", "M-5-30C-2-33.500 2-33.500 5-30", "M36-36C26-39 10-37 5-32C3-20 10-12 19-12C29-12 33-22 36-36"],
      red: ["M-27-31C-26-25-24-21-21-18", "M13-32C13-26 14-21 17-18", "M-36-36C-37-37.500-36-39-34-38.500M36-36C37-37.500 36-39 34-38.500"],
      fine: "M-32-33C-24-35-12-34-8-30C-7-21-12-15-19-15M32-33C24-35 12-34 8-30C7-21 12-15 19-15",
      wash: "M-36-36C-26-39-10-37-5-32C-3-20-10-12-19-12C-29-12-33-22-36-36ZM36-36C26-39 10-37 5-32C3-20 10-12 19-12C29-12 33-22 36-36Z",
    },
  ];

  // Points along a path (M, C and L, all absolute) with their distance, for the pencil's tip.
  function measure(d) {
    const pts = [], len = [0];
    let cur = null;
    (d.match(/[MCL][^MCL]*/g) || []).forEach((c) => {
      const n = c.slice(1).match(/-?\d*\.?\d+/g).map(Number);
      if (c[0] === "M") { cur = [n[0], n[1]]; pts.push(cur); return; }
      for (let i = 0; i < n.length; i += c[0] === "C" ? 6 : 2) {
        const q = c[0] === "C" ? n.slice(i, i + 6) : [...cur, n[i], n[i + 1], n[i], n[i + 1]], a = cur;
        for (let j = 1; j <= 12; j++) { const u = j / 12, v = 1 - u; pts.push([0, 1].map((m) => v * v * v * a[m] + 3 * v * v * u * q[m] + 3 * v * u * u * q[m + 2] + u * u * u * q[m + 4])); }
        cur = [q[4], q[5]];
      }
    });
    for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    return { pts, len };
  }
  [HEEL, ...PIECES].forEach((o, n) => {
    o.id = ID + n;
    o.lines = [...o.ink.map((d) => ({ d })), ...o.red.map((d) => ({ d, red: true }))].map((l) => ({ ...l, ...measure(l.d) }));
    const total = o.lines.reduce((a, l) => a + l.len[l.len.length - 1], 0);
    let at = 0;
    o.lines.forEach((l) => { l.a = at / total; at += l.len[l.len.length - 1]; l.b = at / total; });
  });
  const tipOf = (o, l, q) => {
    const L = q * l.len[l.len.length - 1], i = Math.max(1, l.len.findIndex((v) => v >= L - 1e-6)), u = (L - l.len[i - 1]) / (l.len[i] - l.len[i - 1] || 1), z = o.z || 1;
    return [0, 1].map((m) => (l.pts[i - 1][m] + (l.pts[i][m] - l.pts[i - 1][m]) * u) * z + ((m ? o.oy : o.ox) || 0));
  };

  window.DiscountWidgets.bar.scene("cl-sketch", {
    fonts: "https://fonts.googleapis.com/css2?family=Jost:wght@500&display=swap",
    look: { ink: INK, accent: RED, paper: "#FFFFFF", font: "'Jost','Century Gothic',system-ui,sans-serif", weight: 500, size: 18.5, wide: 0.53 },
    layout: (W) => ({ from: 26, to: W - 62 }),

    back: (s) => `<rect width="${s.W}" height="${s.H}" fill="#FFF"/><rect x=".5" y=".5" width="${s.W - 1}" height="${s.H - 1}" rx="13.500" fill="none" stroke="#E8E4DF"/>`,

    draw(s, k) {
      const { f, clamp } = k, { W, t } = s, n = s.tiers.length;
      const wave = (a, b) => { const p = []; for (let q = a; q < b; q += 16) p.push([q, LINE + Math.sin(q * 0.06) * 0.8]); p.push([b, LINE + Math.sin(b * 0.06) * 0.8]); return k.smooth(p); };
      let art = "", marks = "", tip = null, last = null;
      s.tiers.forEach((q, i) => {
        const o = q.last ? HEEL : PIECES[i % PIECES.length], prev = i ? s.tiers[i - 1].x : s.from;
        const room = Math.min(q.x - prev, q.last ? 200 : s.tiers[i + 1].x - q.x), z = Math.min(1, (room * 0.94) / (n > 3 ? 78 : o.w));
        // The piece is drawn on the whole way to its discount; the first bit is for moving over.
        const done = q.reached ? 1 : clamp(((s.x - prev) / (q.x - prev) - 0.06) / 0.92), tone = q.reached ? k.ease(q.age / 700) : 0, w = 1.2 / z / (o.z || 1);
        const ghost = o.lines.map((l) => l.d).join("");
        let a = q.reached ? "" : `<path d="${ghost}" stroke="#D9D4CD" stroke-width="${f(w * 0.8)}"/>`;
        if (tone) a += `<path d="${o.wash}" fill="${RED}" fill-opacity="${(tone * (q.last ? 0.2 : 0.11)).toFixed(3)}" stroke="none" transform="translate(${f(1.6 / (o.z || 1))} ${f(1 / (o.z || 1))})"/>`;
        o.lines.forEach((l) => {
          const d = clamp((done - l.a) / (l.b - l.a));
          if (d <= 0) return;
          const c = l.red ? RED : INK, dash = d < 1 ? ` pathLength="100" stroke-dasharray="${f(d * 100)} 300"` : "";
          a += `<path d="${l.d}" stroke="${c}" stroke-width="${f(w)}"${dash}/><path d="${l.d}" stroke="${c}" stroke-opacity=".4" stroke-width="${f(w * 0.45)}" transform="translate(${f(w * 0.8)} ${f(-w * 0.7)})"${dash}/>`;
          if (d < 1 && !tip) { const e = tipOf(o, l, d); tip = [q.x + e[0] * z, GROUND + e[1] * z]; }
        });
        const fine = clamp((done - 0.6) / 0.35);
        if (fine > 0) a += `<path d="${o.fine}" stroke="${INK}" stroke-opacity="${(0.5 * fine).toFixed(2)}" stroke-width="${f(w * 0.5)}"/>`;
        // Between two pieces the pencil moves over in a small arc.
        const first = tipOf(o, o.lines[0], 0), start = [q.x + first[0] * z, GROUND + first[1] * z];
        if (!q.reached && done <= 0 && !tip && (i === 0 || s.tiers[i - 1].reached)) {
          const m = k.ease((s.x - prev) / (0.06 * (q.x - prev))), b = last || start;
          tip = [k.lerp(b[0], start[0], m), k.lerp(b[1], start[1], m) - 8 * Math.sin(Math.PI * m)];
        }
        const end = tipOf(o, o.lines[o.lines.length - 1], 1);
        last = [q.x + end[0] * z, GROUND + end[1] * z];
        const pop = 1 + (q.pop - 1) * 0.35;
        art += `<path d="M${f(q.x - 40 * z)} ${GROUND + 0.8}H${f(q.x + 42 * z)}" stroke="#DAD6D1" stroke-width=".7"/><g transform="translate(${f(q.x)} ${GROUND}) scale(${(z * pop).toFixed(3)})">${o.tr ? `<g transform="${o.tr}">${a}</g>` : a}</g>`;

        const r = Math.min(1, room / 27) * q.pop, c = q.reached ? "#FFF" : "#6B665F";
        marks += `<g transform="translate(${f(q.x)} ${LINE}) scale(${r.toFixed(3)})"><circle r="10.500" fill="${q.reached ? RED : "#FFF"}" stroke="${q.reached ? RED : "#A9A39B"}" stroke-width="1.100"/><g transform="scale(${q.truck ? 0.54 : 0.6})">${q.truck ? k.truck(c, 2.2) : k.percent(c, 2.4)}</g></g>`;
      });

      const line = `<path d="${wave(16, W - 16)}" stroke="#DAD6D1" stroke-width="1.200"/>${s.x > s.from || s.maxed ? `<path d="${wave(16, s.maxed ? W - 16 : s.x)}" stroke="${RED}" stroke-width="2"/>` : ""}`;
      // The pencil lifts off when all is drawn.
      const away = s.maxed ? k.ease((s.top ? s.burst.age : 1e9) / 600) : 0;
      let pencil = "";
      if (away < 0.98) {
        const [px, py] = tip || last, L = 50, y = py - 14 * away - (s.mv > 0.05 ? 0 : 1 + Math.sin(t * 0.0025)), x = px + 10 * away;
        // It leans to the right, further down when it would touch the heading.
        const lean = Math.min(80, Math.max(38, Math.acos(clamp((y - 45) / L)) * 57.3)) + s.mv * 2.5 * Math.sin(t * 0.03);
        pencil = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(lean)})" stroke="${INK}" stroke-width=".8" opacity="${f(1 - away)}"><path d="M-2.600-9V-45H2.600V-9Z" fill="#FFF"/><path d="M-.9-9V-45" /><path d="M0 0L-2.600-9H2.600Z" fill="#EBDCC6"/><path d="M0 0L-.9-3H.9Z" fill="${INK}"/><path d="M-2.600-45V-50H2.600V-45Z" fill="${RED}"/></g>`;
      }
      let stars = "";
      if (s.maxed) [[-30, -58, 1], [38, -40, 0.7], [26, -52, 0.5]].forEach((q, i) => {
        stars += `<path d="M0-6Q.7-.7 6 0Q.7.7 0 6Q-.7.7-6 0Q-.7-.7 0-6Z" fill="#E0A93B" transform="translate(${f(s.to + q[0] + 14)} ${GROUND + q[1]}) scale(${(q[2] * (0.75 + 0.35 * Math.sin(t * 0.004 + i * 2.1))).toFixed(2)})"/>`;
      });
      return `<g fill="none" stroke-linecap="round" stroke-linejoin="round">${line}${art}${marks}${pencil}</g>${stars}${k.confetti(s, s.to, 70, [RED, "#E0A93B", "#E3A0A4", INK, "#E8E4DF"])}`;
    },
  });
})();
