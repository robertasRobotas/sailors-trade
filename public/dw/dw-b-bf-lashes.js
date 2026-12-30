/*
  Cart layout of bf-lashes ("Lash lift"): one wide closed eye. The mascara wand goes
  along the lash line to the right; behind it the lashes are long, dark and curled
  and the lid has its eyeshadow. Every discount is a pearl on the lid.
*/
(function () {
  const PINK = "#C7386A", DARK = "#1F1A1C", ID = "dwb-bf-lashes-";
  const STAR = "M0-7Q1-1 7 0Q1 1 0 7Q-1 1-7 0Q-1-1 0-7Z", HEART = "M0 5C-9-2-5-9 0-4.500C5-9 9-2 0 5Z";
  const r2 = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };
  // The widget's mascara wand; the brush is around 0,0 and the handle goes to the right.
  const WAND = `<path d="M12-1.500H28V1.500H12Z" fill="#B9B3B6"/><path d="M12-1.500H28V-.3H12Z" fill="#E4E0E2"/><path d="M-13-4V4M-10.500-5V5M-8-5.800V5.800M-5.500-6.500V6.500M-3-7.200V7.200M-.5-7.800V7.800M2-8.400V8.400M4.500-8.800V8.800M7-9V9M9.500-8.600V8.600M12-7V7" fill="none" stroke="${DARK}" stroke-width="1.500" stroke-linecap="round"/><path d="M-15.500 0Q-15-2.600-12-3L11-5.400Q13.500-5 13.500 0Q13.500 5 11 5.400L-12 3Q-15 2.600-15.500 0Z" fill="#3A3236"/><path d="M-11-1.200L9-2.600" fill="none" stroke="#6B5F65" stroke-width="1.200" stroke-linecap="round"/><path d="M27-4L31-6V6L27 4Z" fill="${DARK}"/><rect x="31" y="-6" width="5" height="12" rx="1" fill="#F6C61E"/><path d="M36-6H72Q79-6 79 0Q79 6 72 6H36Z" fill="${PINK}"/><path d="M36 2H72Q77 2 78.400-1Q79 6 72 6H36Z" fill="#A32955"/><path d="M40-3H70" fill="none" stroke="#FFF" stroke-opacity=".6" stroke-width="1.800" stroke-linecap="round"/>`;

  window.DiscountWidgets.bar.scene("bf-lashes", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&display=swap",
    look: { ink: "#1F2A18", accent: "#9C1F50", paper: "#FFEFF3", font: "'Fraunces',Georgia,serif", weight: 700, italic: true, size: 19, wide: 0.52 },
    layout: (W) => ({ from: 46, to: W - 50 }),

    back(s, k) {
      const { W, H } = s, f = k.f;
      return `<defs><linearGradient id="${ID}skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F9D0DA"/><stop offset="1" stop-color="#FBE3E6"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${ID}skin)"/>
<ellipse cx="${f(W * 0.06)}" cy="20" rx="110" ry="46" fill="#F2A9BC" fill-opacity=".32"/><ellipse cx="${f(W * 0.95)}" cy="120" rx="100" ry="52" fill="#F2A9BC" fill-opacity=".5"/><ellipse cx="${f(W * 0.05)}" cy="128" rx="90" ry="34" fill="#F2A9BC" fill-opacity=".4"/>
<path d="M0 146C${f(W * 0.2)} 156 ${f(W * 0.38)} 143 ${f(W * 0.56)} 146C${f(W * 0.74)} 149 ${f(W * 0.86)} 153 ${W} 144V${H}H0Z" fill="#FFEFF3"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x, p } = s, x0 = 14, x1 = W - 12, mid = (x0 + x1) / 2, half = (x1 - x0) / 2;
      const bow = (gx) => 1 - k.clamp(((gx - mid) / half) ** 2);
      const line = (gx) => 95 + 14 * bow(gx) - 3 * ((gx - mid) / half), lid = (gx) => line(gx) - 52 * bow(gx) ** 0.42;
      const curve = (fn, a, b, back) => { const n = 32, pts = []; for (let i = 0; i <= n; i++) { const gx = a + ((b - a) * (1 - Math.cos((Math.PI * i) / n))) / 2; pts.push([gx, fn(gx)]); } return k.line(back ? pts.reverse() : pts); };
      const shape = `${curve(line, x0, x1)}L${curve(lid, x0, x1, true).slice(1)}Z`;
      const front = p <= 0 ? -60 : x + 70 * k.ease((p - 0.94) / 0.06), between = (a, b) => `${curve(line, a, b)}L${curve(lid, a, b, true).slice(1)}Z`;
      // Eyeshadow up to the front, where it fades out in thin strips.
      const full = Math.min(x1, front - 34);
      let shade = full > x0 ? `<path d="${between(x0, full)}" fill="#E0688F" fill-opacity=".66"/>` : "";
      for (let i = 0; i < 12; i++) {
        const a = Math.max(x0, front - 34 + i * 4), b = Math.min(x1, front - 30 + i * 4);
        if (b > a) shade += `<path d="${k.line([[a, line(a)], [b, line(b)], [b, lid(b)], [a, lid(a)]], true)}" fill="#E0688F" fill-opacity="${(0.66 * k.ease(1 - (i + 0.5) / 12)).toFixed(2)}"/>`;
      }

      let faint = "", lashes = "";
      const n = Math.round((x1 - x0 - 24) / 11.5);
      for (let i = 0; i <= n; i++) {
        const u = i / n, gx = x0 + 16 + u * (x1 - x0 - 46), g = k.ease((front - gx + 18) / 34);
        for (const [off, long, wide] of [[0, 1, 1], [5.6, 0.6, 0.55]]) {
          const bx = gx + off, by = line(bx), flutter = Math.sin(t * 0.0022 + i * 0.6 + off) * 1.5 + s.mv * 3 * Math.sin(t * 0.02) * k.clamp(1 - Math.abs(bx - x) / 40);
          // Straight down and short at first; lifted it swings outward and curls up.
          // In the middle it hangs straight, so it is shorter there to stay off the labels.
          const side = (u - 0.42) * 1.5, bend = Math.tanh(side * 3.5), a0 = (90 - side * 42 + flutter) * 0.01745, turn = bend * (8 + 62 * g) * 0.01745, a1 = a0 - turn, a2 = a1 - turn * 0.7 * g;
          const L = (23 + 12 * Math.abs(bend) + [0, 4, 1, 5][i % 4]) * (0.4 + 0.6 * g) * long, h = (0.9 + 1.25 * g) * wide;
          const cx = bx + Math.cos(a0) * L * 0.55, cy = by + Math.sin(a0) * L * 0.55, mx = cx + Math.cos(a1) * L * 0.36, my = cy + Math.sin(a1) * L * 0.36, ex = mx + Math.cos(a2) * L * 0.22, ey = my + Math.sin(a2) * L * 0.22;
          const px = -Math.sin(a0) * h, py = Math.cos(a0) * h, qx = -Math.sin(a1) * h * 0.4, qy = Math.cos(a1) * h * 0.4;
          const d = `M${f(bx - px)} ${f(by - py)}Q${f(cx - px * 0.8)} ${f(cy - py * 0.8)} ${f(mx - qx)} ${f(my - qy)}L${f(ex)} ${f(ey)}L${f(mx + qx)} ${f(my + qy)}Q${f(cx + px * 0.8)} ${f(cy + py * 0.8)} ${f(bx + px)} ${f(by + py)}Z`;
          if (g > 0.3) lashes += d; else faint += d;
        }
      }

      const gap = Math.min(80, ...s.tiers.slice(1).map((q, i) => q.x - s.tiers[i].x)), size = Math.min(1, gap / 38);
      const pearls = s.tiers.map((q, i) => {
        const y = Math.min((line(q.x) + lid(q.x)) / 2 + 1, line(q.x) - 18), c = q.reached ? "#FFF" : "#9C3A5E", glow = Math.max(0, Math.sin(t * 0.0023 + i * 2)) ** 5;
        const icon = `<g transform="scale(${q.truck ? 0.62 : 0.74})">${q.truck ? k.truck(c, 2.4) : k.percent(c, 2.6)}</g>`;
        let rays = "";
        if (q.reached) for (let j = 0; j < 8; j++) rays += `<circle cx="${f(16.5 * Math.cos(j * 0.7854 + 0.39))}" cy="${f(16.5 * Math.sin(j * 0.7854 + 0.39))}" r="1.700"/>`;
        return `<g transform="translate(${f(q.x)} ${f(y)}) scale(${(size * q.pop).toFixed(3)})">${q.reached ? `<g fill="#FFF">${rays}</g><circle cy="1.500" r="13" fill="#7A1840" fill-opacity=".3"/><circle r="12.600" fill="url(#${ID}gem)" stroke="#FFF" stroke-width="1.500"/>${icon}<path d="M-8.500-4Q-6.500-8.500-2-9.700" fill="none" stroke="#FFF" stroke-opacity=".75" stroke-width="1.800" stroke-linecap="round"/><path d="${STAR}" transform="translate(11-11) scale(${(1.1 * glow).toFixed(2)})" fill="#FFF"/>` : `<circle r="12.600" fill="#FFF9F6" stroke="${PINK}" stroke-opacity=".75" stroke-width="1.500" stroke-dasharray="2.500 3.200" stroke-linecap="round"/>${icon}`}</g>`;
      }).join("");

      let glitter = "";
      for (let i = 0; i < W / 17; i++) {
        const gx = x0 + 26 + r2(i, 1) * (x1 - x0 - 52), on = k.clamp((front - gx) / 26);
        if (on > 0) glitter += `<path d="${STAR}" transform="translate(${f(gx)} ${f(k.lerp(lid(gx) + 5, line(gx) - 5, r2(i, 2)))}) scale(${(on * (0.2 + 0.3 * r2(i, 3)) * (0.65 + 0.35 * Math.sin(t * 0.004 + i * 1.7))).toFixed(2)})"/>`;
      }
      const decor = [[0.035, 60, 1.05, -14, "#E4567F"], [0.075, 50, 0.6, 10, "#F291AE"], [0.965, 58, 0.95, 12, "#E4567F"], [0.925, 49, 0.55, -8, "#F291AE"]]
        .map((q, i) => `<path d="${HEART}" fill="${q[4]}" transform="translate(${f(q[0] * W)} ${f(q[1] + Math.sin(t * 0.0018 + i * 1.3) * 2)}) rotate(${q[3]}) scale(${(q[2] * (s.maxed ? 1.3 : 1)).toFixed(2)})"/>`).join("");

      // The wand brushes up and down through the lashes; it leaves when all are done.
      const away = k.ease((p - 0.97) / 0.03), comb = Math.sin(x * 0.24), wy = line(x) + 13 + comb * 4 * Math.min(1, p * 20) + Math.sin(t * 0.002) * 0.8;
      const wand = away < 0.98 ? `<g transform="translate(${f(x + 2 - 26 * away)} ${f(wy - 26 * away)}) rotate(${f(-114 + comb * 4 - 4 * s.v)}) scale(.9)" opacity="${f(1 - away)}">${WAND}</g>` : "";
      return `<defs><linearGradient id="${ID}lid"><stop offset="0" stop-color="#FDE9DC"/><stop offset="1" stop-color="#FAD9CB"/></linearGradient><linearGradient id="${ID}deep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF" stop-opacity=".28"/><stop offset=".5" stop-color="#C7386A" stop-opacity="0"/><stop offset="1" stop-color="#A8285A" stop-opacity=".34"/></linearGradient><radialGradient id="${ID}gem" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#EE7FA6"/><stop offset=".5" stop-color="#C7386A"/><stop offset="1" stop-color="#8E1C4A"/></radialGradient></defs>
${decor}<path d="${curve((gx) => lid(gx) - 3.5 * bow(gx) - 1, x0 + 4, x1 - 4)}" fill="none" stroke="#C9678A" stroke-width="2.200" stroke-linecap="round"/><path d="${shape}" fill="url(#${ID}lid)"/>${shade}<path d="${shape}" fill="url(#${ID}deep)"/><path d="${curve((gx) => lid(gx) + 6, x0 + half * 0.2, x0 + half * 0.62)}" fill="none" stroke="#FFF" stroke-opacity=".75" stroke-width="3.400" stroke-linecap="round"/>
<g fill="#FFF">${glitter}</g>${pearls}<path d="${faint}" fill="#8A6470"/><path d="${lashes}" fill="${DARK}"/>
<path d="${curve((gx) => line(gx) - 2.2, x0 - 3, x1 + 2)}L${f(x1 + 11)} ${f(line(x1) - 9)}L${curve((gx) => line(gx) + 2.4, x0 - 1, x1 + 3, true).slice(1)}Z" fill="${DARK}"/>
${wand}${k.confetti(s, s.to - 6, 74, [PINK, "#F8C9D4", "#F6C61E", "#FFF", "#E4567F"])}`;
    },
  });
})();
