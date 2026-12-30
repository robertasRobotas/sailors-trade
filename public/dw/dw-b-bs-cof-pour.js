/*
  Cart layout of bs-cof-pour ("Pour the coffee"): a row of glass mugs on the cafe
  counter, a big one per discount and espresso cups between them. The kettle goes
  along the row to the right and fills them one after another; full ones steam.
*/
(function () {
  const INK = "#2B1D14", PAPER = "#F5EFE8", ACC = "#B4612E", STEEL = "#E7E3DC", ID = "dwb-bs-cof-pour-", COUNTER = 138;
  const MUG = "M50 96V146Q50 162 66 162H106Q122 162 122 146V96Z", HANDLE = "M122 108Q142 108 142 126Q142 144 122 144", SPOUT = "M20 10Q36 8 44-8Q50-20 58-20";

  // Still parts, drawn once: a bean lying two ways, roasted or pale, and the mug.
  const bean = (name, c, line) => [16, -13].map((a, i) => `<g id="${ID}bean${name}${i}"><g transform="translate(0 141.800) rotate(${a})"><ellipse rx="3.700" ry="2.400" fill="${c}"/><path d="M-3 0Q-1-1.200 0 0T3 0" fill="none" stroke="${line}" stroke-width=".8"/></g></g>`).join("");
  const MUGS = `<g id="${ID}behind"><ellipse cx="90" cy="163" rx="46" ry="4.500" fill="${INK}" opacity=".16"/><path d="${HANDLE}" fill="none" stroke="${INK}" stroke-width="8"/><path d="${HANDLE}" fill="none" stroke="#EEF4F6" stroke-width="4.200"/><path d="${MUG}" fill="#F3F8FA" fill-opacity=".82"/><ellipse cx="86" cy="96" rx="36" ry="8" fill="#FFF" fill-opacity=".7"/></g>
<g id="${ID}front"><path d="${MUG}" fill="none" stroke="${INK}" stroke-width="2.600"/><path d="M57.500 108V143" stroke="#FFF" stroke-width="3.600" stroke-linecap="round" opacity=".75"/><ellipse cx="86" cy="96" rx="36" ry="8" fill="none" stroke="${INK}" stroke-width="2.200"/></g>${bean("", "#6B3E1E", "#3A2012")}`;

  // The mugs from left to right: { x, z (size), i (discount, or -1) }.
  function row(s) {
    const gap = Math.min(...s.tiers.map((q, i) => (i ? q.x - s.tiers[i - 1].x : 99))), Z = Math.min(0.66, (gap - 1) / 82);
    const out = [];
    s.tiers.forEach((q, i) => {
      const a = i ? s.tiers[i - 1].x + 60 * Z : s.from - 4, b = q.x - 50 * Z, n = Math.max(0, Math.floor((b - a) / 38));
      for (let j = 0; j < n; j++) out.push({ x: a + ((b - a) * (j + 0.5)) / n, z: 0.37, i: -1 });
      out.push({ x: q.x, z: Z * (q.last ? 1.03 : 1), i });
    });
    return out;
  }

  window.DiscountWidgets.bar.scene("bs-cof-pour", {
    fonts: "https://fonts.googleapis.com/css2?family=Abril+Fatface&display=swap",
    look: { ink: INK, accent: "#8A4318", paper: "#F0DBBD", font: "'Abril Fatface',Georgia,serif", weight: 400, size: 19, wide: 0.54 },
    layout: (W) => ({ from: 76, to: W - 49 }),

    back(s, k) {
      const { W, H } = s, { f } = k;
      let shelf = "";
      for (let i = 0; i < W / 34; i++) {
        const x = 16 + i * 34 + 8 * k.rnd(i, 1), h = 13 + 12 * k.rnd(i, 2), c = ["#C99F70", "#D9B78C", "#B98A5A"][i % 3];
        shelf += i % 4 === 2 ? `<path d="M${f(x)} ${f(83 - h)}h13v${f(h - 3)}q0 3-3 3h-7q-3 0-3-3zM${f(x + 13)} ${f(86 - h)}q6 0 6 5t-6 5" fill="#FBF1E2" stroke="${c}" stroke-width="1.200"/>` : `<path d="M${f(x)} ${f(83 - h)}h15v${f(h)}h-15zM${f(x + 1)} ${f(79 - h)}h13v4h-13z" fill="${c}"/><path d="M${f(x + 3)} ${f(89 - h)}h9v${f(h * 0.35)}h-9z" fill="#FBF1E2"/>`;
      }
      return `<defs><linearGradient id="${ID}wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6E5CD"/><stop offset=".75" stop-color="#E9C9A3"/></linearGradient><radialGradient id="${ID}glow"><stop offset="0" stop-color="#FFF4DF" stop-opacity=".9"/><stop offset="1" stop-color="#FFF4DF" stop-opacity="0"/></radialGradient></defs>
<rect width="${W}" height="${H}" fill="url(#${ID}wall)"/><g opacity=".42">${shelf}<path d="M0 83H${W}V87H0Z" fill="#A87848"/></g><ellipse cx="${f(W * 0.3)}" cy="70" rx="150" ry="66" fill="url(#${ID}glow)"/><ellipse cx="${f(W * 0.8)}" cy="80" rx="130" ry="60" fill="url(#${ID}glow)"/>
<rect y="${COUNTER - 1}" width="${W}" height="${H - COUNTER + 1}" fill="#F1DCBC"/><path d="M0 ${COUNTER - 1}H${W}" stroke="#B98A5A" stroke-width="2.200"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x } = s, mugs = row(s);
      // Between two mugs the kettle first moves over, then pours; the mug is full
      // exactly when the amount is reached.
      const parts = mugs.map((m, j) => { const a = j ? mugs[j - 1].x : s.from; return k.clamp((x - a) / (m.x - a)); });
      let now = parts.findIndex((q) => q < 1);
      if (now < 0) now = mugs.length - 1;
      const q = parts[now], before = now ? mugs[now - 1].x : s.from, spout = k.lerp(before, mugs[now].x, k.ease(q / 0.32));
      const pour = s.maxed || s.p <= 0 ? 0 : k.ease((q - 0.26) / 0.12) * (1 - k.ease((q - 0.96) / 0.04));
      const fill = (j) => k.clamp((parts[j] - 0.32) / 0.66);

      const steam = (sx, sy, z, i, o) => {
        let d = "";
        for (let j = 0; j < 2; j++) {
          const u = (t * 0.00035 * (1 + 0.2 * j) + k.rnd(i, j + 3)) % 1, bx = sx + (j ? 13 : -13) * z, w = 7 * z * Math.sin(t * 0.0012 + i + j);
          d += `<path d="M${f(bx)} ${f(sy - 13 * z * u)}q${f(8 * z)} ${f(-8 * z)} 0 ${f(-16 * z)}q${f(-8 * z)} ${f(-8 * z)} ${f(w)} ${f(-16 * z)}" opacity="${(Math.sin(Math.PI * u) * o).toFixed(2)}"/>`;
        }
        return d;
      };
      // The kettle: its spout stays over the mug while the body tips.
      const Z = 0.72, tip = 6 + 22 * pour + (s.p > 0 && !s.maxed ? 5 : 0) + Math.sin(t * 0.002) * 0.8 + 2 * s.mv * Math.sin(t * 0.009), a = (tip * Math.PI) / 180;
      const tx = Z * (58 * Math.cos(a) + 20 * Math.sin(a)), dy = Z * (58 * Math.sin(a) - 20 * Math.cos(a));
      const cx = spout - tx, cy = 72 - 3 * (1 - pour) + Math.sin(t * 0.0017) * 0.8, sx = spout, sy = cy + dy, z = mugs[now].z, level = COUNTER - (163 - k.lerp(160, 104, fill(now))) * z;
      const wide = pour * (2 + 2.6 * s.mv), stream = pour > 0.05 ? `<path d="M${f(sx - 0.5)} ${f(sy + 0.5)}Q${f(sx + 3)} ${f((sy + level) / 2)} ${f(sx + 1.5 + 0.8 * Math.sin(t * 0.01))} ${f(level)}" fill="none" stroke="${INK}" stroke-width="${f(wide + 1.6)}" stroke-linecap="round" opacity=".5"/><path d="M${f(sx - 0.5)} ${f(sy + 0.5)}Q${f(sx + 3)} ${f((sy + level) / 2)} ${f(sx + 1.5 + 0.8 * Math.sin(t * 0.01))} ${f(level)}" fill="none" stroke="#7A4524" stroke-width="${f(wide)}" stroke-linecap="round"/>` : "";
      let steams = "";
      const cups = mugs.map((m, j) => {
        const tier = m.i < 0 ? null : s.tiers[m.i], v = fill(j), z = m.z * (tier ? tier.pop : 1), ly = k.lerp(160, 104, v), bent = ly > 146 ? 16 * (1 - Math.sqrt(1 - ((ly - 146) / 16) ** 2)) : 0;
        const wob = now === j ? pour * (0.6 + s.mv * 2) * Math.sin(t * 0.012) : 0, rx = 35 - bent;
        const coffee = v > 0.01 ? `<path d="M${f(51 + bent)} ${f(ly)}${bent ? `L62 162H110L${f(121 - bent)} ${f(ly)}` : `V146Q51 161 66 161H106Q121 161 121 146V${f(ly)}`}Z" fill="#4A2C1A"/><path d="M${f(114 - bent * 0.5)} ${f(ly + 6)}V${f(Math.max(ly + 7, 144))}" stroke="#7A4A2A" stroke-width="4" stroke-linecap="round" opacity=".6"/><ellipse cx="86" cy="${f(ly)}" rx="${f(rx)}" ry="${f(7 + wob)}" fill="#6B4027"/><ellipse cx="86" cy="${f(ly)}" rx="${f(rx - 1)}" ry="${f(6.4 + wob)}" fill="none" stroke="#C89B6A" stroke-width="${f(1.4 + 2.4 * v)}"/>` : "";
        if (v >= 1) steams += steam(m.x, 92 + (m.i < 0 ? 22 : 0) + (0.66 - z) * (m.i < 0 ? 0 : 66), Math.max(0.5, z / 0.66), j, 0.95);
        const on = tier && tier.reached, ink = on ? PAPER : INK;
        const tag = tier ? `<circle cx="86" cy="130" r="18.500" fill="${on ? ACC : PAPER}" stroke="${INK}" stroke-width="2"/>${on ? '<circle cx="86" cy="130" r="15.400" fill="none" stroke="#F5EFE8" stroke-opacity=".55" stroke-width="1"/>' : ""}<g transform="translate(86 130) scale(${tier.truck ? 1.12 : 1.22})">${tier.truck ? k.truck(ink, 2.1) : k.percent(ink, 2.4)}</g>` : "";
        const open = `<g transform="translate(${f(m.x)} ${COUNTER}) scale(${z.toFixed(3)}) translate(-86-163)">`;
        // The stream runs into the mug: behind its front, icon and coffee.
        return `${open}<use href="#${ID}behind"/>${now === j ? `</g>${stream}${open}` : ""}${coffee}
<use href="#${ID}front"/>${tag}</g>`;
      }).join("");

      // A line of roasted beans on the counter, pale where the kettle has yet to go.
      let beans = "";
      for (let bx = 9, i = 0; bx < W - 6; bx += 10.5, i++) {
        const on = s.p > 0 && bx <= x;
        beans += `<use href="#${ID}bean${on ? "" : "-pale"}${i % 2}" x="${bx}"/>`;
      }

      const kettle = `<g transform="translate(${f(cx)} ${f(cy)}) rotate(${f(tip)}) scale(${Z})"><path d="M-22-10Q-42-10-38 8Q-35 17-23 14" fill="none" stroke="#2A2420" stroke-width="6" stroke-linecap="round"/><path d="${SPOUT}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="${SPOUT}" fill="none" stroke="${STEEL}" stroke-width="3.600" stroke-linecap="round"/>
<path d="M22-12Q24 18 14 22H-18Q-26 18-24-12Q-22-22 0-22Q20-22 22-12Z" fill="${STEEL}" stroke="${INK}" stroke-width="2.500"/><path d="M20-14Q22 17 13 20H4Q14 10 10-20Q18-19 20-14Z" fill="#B9B1A5" fill-opacity=".6"/><path d="M-17-10Q-18 6-14 14" fill="none" stroke="#FFF" stroke-width="3.600" stroke-linecap="round"/><path d="M-24 5H22.500" stroke="${ACC}" stroke-width="3.600"/><path d="M-12-23Q-12-29-8-29H8Q12-29 12-23Z" fill="#2A2420" stroke="${INK}" stroke-width="1.600"/><circle cy="-31.500" r="3.400" fill="${ACC}" stroke="${INK}" stroke-width="1.600"/></g>`;
      return `<defs>${MUGS}${s.nobg ? bean("-pale", "#EFE3D3", "#C2A278") : bean("-pale", "#E3C79E", "#B58F5E")}</defs>${s.nobg ? `<path d="M0 ${COUNTER}H${W}" stroke="#B98A5A" stroke-width="2"/>` : ""}<g fill="none" stroke="${s.nobg ? "#CDB8A2" : "#FFF"}" stroke-width="2.600" stroke-linecap="round">${steams}</g>
${cups}${beans}${kettle}
${k.confetti(s, x, 72, [ACC, "#FFC93C", INK, "#7FC8F8", "#F0508A", PAPER])}`;
    },
  });
})();
