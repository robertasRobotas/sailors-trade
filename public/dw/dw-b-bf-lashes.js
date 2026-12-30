/*
  Cart layout of bf-lashes ("Lash lift"): the mascara wand paints a glossy line to
  the right. Above every discount is one small closed lash, like a beauty logo; as
  the wand comes by it gets long, dark and curled. No lid and no skin on purpose:
  one eye stretched over the whole width looked creepy.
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
    layout: (W) => ({ from: 58, to: W - 56 }),

    back(s, k) {
      const { W, H } = s, f = k.f;
      return `<defs><linearGradient id="${ID}skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F9D0DA"/><stop offset="1" stop-color="#FBE3E6"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${ID}skin)"/>
<ellipse cx="${f(W * 0.06)}" cy="20" rx="110" ry="46" fill="#F2A9BC" fill-opacity=".32"/><ellipse cx="${f(W * 0.95)}" cy="120" rx="100" ry="52" fill="#F2A9BC" fill-opacity=".5"/><ellipse cx="${f(W * 0.05)}" cy="128" rx="90" ry="34" fill="#F2A9BC" fill-opacity=".4"/>
<path d="M0 146C${f(W * 0.2)} 156 ${f(W * 0.38)} 143 ${f(W * 0.56)} 146C${f(W * 0.74)} 149 ${f(W * 0.86)} 153 ${W} 144V${H}H0Z" fill="#FFEFF3"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x, p } = s, x0 = 40, x1 = W - 22;
      const line = (gx) => 122 + 2.6 * Math.sin(gx * 0.045);
      const strip = (a, b, up, low) => {
        const top = [], bot = [], n = Math.max(2, Math.ceil((b - a) / 9));
        for (let i = 0; i <= n; i++) { const gx = a + ((b - a) * i) / n; top.push([gx, line(gx) - up(gx, i)]); bot.push([gx, line(gx) + low(gx, i)]); }
        return `${k.smooth(top)}L${k.smooth(bot.reverse()).slice(1)}Z`;
      };
      // The painted line: thin where it starts, with the uneven edge a brush leaves.
      const end = s.maxed ? x1 : p > 0 ? x : 0, thick = (gx) => 4.3 * Math.min(1, 0.35 + (gx - x0) / 60) * (s.maxed ? Math.min(1, 0.15 + (x1 - gx) / 26) : 1);
      const track = `<path d="${strip(x0, x1, () => 3, () => 3)}" fill="#FFF7F9" stroke="#E9A3B8" stroke-width="1.2" stroke-linejoin="round"/>`;
      let paint = "";
      if (end > x0 + 3) {
        const gloss = [];
        for (let gx = x0 + 10; gx < end - 8; gx += 9) gloss.push([gx, line(gx) - 2.3]);
        paint = `<path d="${strip(x0, end, (gx) => thick(gx) * (0.85 + 0.3 * r2(Math.round(gx / 9), 1)), (gx) => thick(gx) * (0.85 + 0.3 * r2(Math.round(gx / 9), 2)))}" fill="${DARK}"/>${gloss.length > 2 ? `<path d="${k.smooth(gloss)}" fill="none" stroke="#FFF" stroke-opacity=".5" stroke-width="1.500" stroke-linecap="round" stroke-dasharray="22 7 5 9"/>` : ""}`;
      }

      const gap = Math.min(90, ...s.tiers.slice(1).map((q, i) => q.x - s.tiers[i].x)), size = Math.min(1, gap / 38), wide = Math.min(1, gap / 80);
      // One closed lash, 0,0 in the middle of the lash line. g: 0 short and pale, 1 lifted.
      const lash = (g, i) => {
        let d = "";
        for (let j = 0; j < 7; j++) {
          const u = j / 3 - 1, bx = u * 21, by = 7 * (1 - u * u), a0 = (90 - u * 40 + Math.sin(t * 0.0022 + i + j * 0.5) * 1.6) * 0.01745, turn = (u * 44 + 10) * g * 0.01745, a1 = a0 - turn, L = (8 + 10 * g) * (1 + 0.22 * Math.abs(u)), h = 0.8 + 0.8 * g;
          const cx = bx + Math.cos(a0) * L * 0.6, cy = by + Math.sin(a0) * L * 0.6, ex = cx + Math.cos(a1) * L * 0.5, ey = cy + Math.sin(a1) * L * 0.5, px = -Math.sin(a0) * h, py = Math.cos(a0) * h;
          d += `M${f(bx - px)} ${f(by - py)}Q${f(cx - px * 0.7)} ${f(cy - py * 0.7)} ${f(ex)} ${f(ey)}Q${f(cx + px * 0.7)} ${f(cy + py * 0.7)} ${f(bx + px)} ${f(by + py)}Z`;
        }
        const c = g > 0.35 ? DARK : "#B9788D";
        return `${g > 0 ? `<path d="M-22-1Q0-25 22-1Q0 13-22-1Z" fill="url(#${ID}shade)" fill-opacity="${f(g)}"/>` : ""}<path d="${d}" fill="${c}"/><path d="M-23.500-1.500Q0 15.500 23.500-1.500" fill="none" stroke="${c}" stroke-width="${f(1.8 + 1.2 * g)}" stroke-linecap="round"/>`;
      };
      let lashes = "", pearls = "";
      s.tiers.forEach((q, i) => {
        const g = q.reached ? 1 : 0.8 * k.ease((x - q.x + 34) / 34) * (p > 0 ? 1 : 0), glow = Math.max(0, Math.sin(t * 0.0023 + i * 2)) ** 5, c = q.reached ? "#FFF" : "#9C3A5E";
        const big = wide * (q.last ? 1.12 : 1) * (1 + (q.pop - 1) * 0.5);
        lashes += `<g transform="translate(${f(q.x)} ${f(75 + 12 * (1 - wide) + Math.sin(t * 0.0016 + i * 1.4) * 0.8)}) scale(${big.toFixed(3)})">${lash(g, i)}${q.reached ? `<path d="${STAR}" transform="translate(23-15) scale(${(0.45 + 0.55 * glow).toFixed(2)})" fill="#F6C61E"/>` : ""}</g>`;
        const icon = `<g transform="scale(${q.truck ? 0.62 : 0.74})">${q.truck ? k.truck(c, 2.4) : k.percent(c, 2.6)}</g>`;
        pearls += `<g transform="translate(${f(q.x)} ${f(line(q.x))}) scale(${(size * q.pop).toFixed(3)})">${q.reached ? `<circle r="13.600" fill="url(#${ID}gem)" stroke="#FFF" stroke-width="2"/>${icon}<path d="M-9-4.500Q-7-9-2.500-10.200" fill="none" stroke="#FFF" stroke-opacity=".75" stroke-width="1.800" stroke-linecap="round"/>` : `<circle r="13" fill="#FFF9F6" stroke="${PINK}" stroke-opacity=".75" stroke-width="1.500" stroke-dasharray="2.500 3.200" stroke-linecap="round"/>${icon}`}</g>`;
      });

      const hearts = [[0.035, 62, 0.95, -14, "#E4567F"], [0.085, 52, 0.55, 10, "#F291AE"], [0.972, 56, 0.8, 12, "#E4567F"]]
        .map((q, i) => `<path d="${HEART}" fill="${q[4]}" transform="translate(${f(q[0] * W)} ${f(q[1] + Math.sin(t * 0.0018 + i * 1.3) * 2)}) rotate(${q[3]}) scale(${(q[2] * (s.maxed ? 1.3 : 1)).toFixed(2)})"/>`).join("");
      // The open tube the wand came from.
      const tube = `<ellipse cx="25" cy="137" rx="15" ry="2.500" fill="#A32955" fill-opacity=".22"/><rect x="20" y="86" width="10" height="9" rx="1.500" fill="${DARK}"/><ellipse cx="25" cy="86.500" rx="5" ry="1.600" fill="#4A4045"/><rect x="16" y="94" width="18" height="5" rx="1" fill="#F6C61E"/><path d="M15 99H35V132Q35 137 30 137H20Q15 137 15 132Z" fill="${PINK}"/><path d="M29 99H35V132Q35 137 30 137H27Q29 135 29 131Z" fill="#A32955"/><path d="M19 104V129" stroke="#FFF" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>`;

      // The wand paints with small strokes; it leaves when all is done.
      const away = s.maxed ? k.ease((s.top ? s.burst.age : 1e9) / 500) : 0, comb = Math.sin(x * 0.2);
      const wand = away < 0.98 ? `<g transform="translate(${f(x + 14 * away)} ${f(line(x) - 2 + comb * 2 * Math.min(1, p * 20) + Math.sin(t * 0.002) * 0.8 - 24 * away)}) rotate(${f(-62 + comb * 3 - 5 * s.v)}) scale(.86)" opacity="${f(1 - away)}">${WAND}</g>` : "";
      return `<defs><linearGradient id="${ID}shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E0688F" stop-opacity=".1"/><stop offset="1" stop-color="#D9487A" stop-opacity=".75"/></linearGradient><radialGradient id="${ID}gem" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#EE7FA6"/><stop offset=".5" stop-color="${PINK}"/><stop offset="1" stop-color="#8E1C4A"/></radialGradient></defs>
${hearts}${tube}${track}${paint}${lashes}${pearls}${wand}${k.confetti(s, s.to - 6, 74, [PINK, "#F8C9D4", "#F6C61E", "#FFF", "#E4567F"])}`;
    },
  });
})();
