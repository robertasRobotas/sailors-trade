/*
  Cart layout of iw-flame ("Pastel flame"): the flame with its percent face hops to
  the right along a row of candles and lights them one after another. Every discount
  is a thick pillar candle with the reward on it.
*/
(function () {
  const INK = "#26262C", RED = "#D8382A", ORANGE = "#EE7A2E", GOLD = "#F6B92B", CREAM = "#F3E6C8";
  const ID = "dwb-iw-flame-", BASE = 140, TALL = 37;
  const F1 = "M0-120C16-96 44-80 40-44C38-14 20 0 0 0C-20 0-40-14-40-44C-40-68-24-76-16-98C-8-84-4-80 0-120Z";
  const F2 = "M2-86C14-66 28-56 26-32C24-10 12 0 0 0C-14 0-26-10-26-30C-26-48-12-56-8-70C-2-60 0-64 2-86Z";
  const F3 = "M0-52C10-40 16-28 14-16C12-4 6 0 0 0C-8 0-14-6-14-16C-14-28-6-36 0-52Z";
  const FACE = `<g fill="none" stroke="${INK}" stroke-width="3.4"><ellipse cx="-6.5" cy="-6" rx="3.9" ry="4.3"/><ellipse cx="6.5" cy="6.2" rx="3.9" ry="4.3"/><path d="M8-10.5Q1 0-8 10.5" stroke-linecap="round"/></g>`;
  // Thin candles: wax and its shade.
  const WAX = [["#F0A8B8", "#C97A8E"], ["#7FB3C8", "#5688A0"], ["#E8B04A", "#B98225"], ["#B7A6EA", "#8A78C2"]];

  window.DiscountWidgets.bar.scene("iw-flame", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700&display=swap",
    look: { ink: "#FBF4E4", nobgInk: INK, accent: "#FFB347", nobgAccent: "#C23A1B", paper: INK, font: "'Fraunces',Georgia,serif", weight: 700, size: 18.5 },
    layout: (W) => ({ from: 32, to: W - 46 }),

    back(s, k) {
      const { W, H } = s;
      return `<defs><radialGradient id="${ID}cl"><stop offset="0" stop-color="#FFF" stop-opacity=".12"/><stop offset="1" stop-color="#FFF" stop-opacity="0"/></radialGradient><filter id="${ID}grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 -1.4 .86"/></filter></defs>
<rect width="${W}" height="${H}" fill="${INK}"/><ellipse cx="${k.f(W * 0.18)}" cy="30" rx="170" ry="70" fill="url(#${ID}cl)"/><ellipse cx="${k.f(W * 0.85)}" cy="90" rx="150" ry="70" fill="url(#${ID}cl)"/><rect width="${W}" height="${H}" filter="url(#${ID}grain)" opacity=".13"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x, p } = s, tight = s.tiers.length > 4 && W < 420;
      const half = (q) => (tight ? 12.5 : q.last ? 18 : 15.5);
      // Everything the flame can stand on, from left to right.
      const spots = s.tiers.map((q, i) => ({ x: q.x, h: TALL, q, i }));
      const n = Math.max(2, Math.round((s.to - s.from) / 21));
      for (let i = 0; i <= n; i++) {
        const gx = s.from + (i * (s.to - s.from)) / n;
        if (s.tiers.every((q) => Math.abs(q.x - gx) > half(q) + 9)) spots.push({ x: gx, h: 13 + 13 * k.rnd(i, 3), i });
      }
      spots.sort((a, b) => a.x - b.x);
      // The hop: between two wicks it flies in a small bow.
      let a = spots[0], b = a;
      for (const c of spots) if (c.x <= x + 0.01) a = b = c; else { b = c; break; }
      const q = b === a ? 0 : k.clamp((x - a.x) / (b.x - a.x));
      const y = BASE - 5 - k.lerp(a.h, b.h, k.ease(q)) - 7 * Math.sin(Math.PI * q);
      const fl = 1 + 0.045 * Math.sin(t * 0.013) + 0.03 * Math.sin(t * 0.031) + 0.1 * (Math.sin(Math.PI * q) - 0.3) * s.mv;
      const size = (0.37 + 0.055 * p) * (s.top && s.burst.age < 560 ? 1 + 0.14 * Math.sin((Math.PI * s.burst.age) / 560) : 1);
      const flame = (fx, fy, z, i) => {
        const w = 1 + 0.09 * Math.sin(t * 0.012 + i * 1.7) + 0.05 * Math.sin(t * 0.029 + i);
        return `<g transform="translate(${f(fx)} ${f(fy)}) rotate(${f(2.5 * Math.sin(t * 0.003 + i))}) scale(${(z * (2 - w)).toFixed(3)} ${(z * w).toFixed(3)})"><path d="${F1}" fill="${ORANGE}"/><path d="${F2}" fill="#FFD964"/></g>`;
      };
      let glow = "", wax = "", fires = "";
      spots.forEach((c) => {
        const top = BASE - c.h, away = k.clamp((x - c.x - 5) / 15), on = c.q ? c.q.reached : x >= c.x - 0.01;
        if (on) glow += `<circle cx="${f(c.x)}" cy="${f(top - 9)}" r="${c.q ? 34 : 22}" fill="url(#${ID}glow)"/>`;
        // A lit candle keeps a flame of its own once the big one has left.
        if (on && away > 0.05) fires += flame(c.x, top - 3, (c.q ? 0.22 : 0.145) * away, c.i + (c.q ? 20 : 0));
        if (!c.q) {
          const [col, shade] = WAX[c.i % 4];
          wax += `<path d="M${f(c.x)} ${f(top)}v-4.5" stroke="${s.nobg ? "#55505A" : on ? "#17161A" : "#8C8792"}" stroke-width="1.6" stroke-linecap="round"/><g opacity="${on ? 1 : s.nobg ? 0.5 : 0.62}"><rect x="${f(c.x - 3.6)}" y="${f(top)}" width="7.2" height="${f(c.h + 1)}" rx="2" fill="${col}"/><path d="M${f(c.x + 0.9)} ${f(top + 1)}h2.7v${f(c.h)}h-2.7z" fill="${shade}"/><path d="M${f(c.x - 3.6)} ${f(top + 6)}l7.2-3.4M${f(c.x - 3.6)} ${f(top + 12)}l7.2-3.4" stroke="#FFF" stroke-opacity=".55" stroke-width="1.5"/></g>`;
          return;
        }
        const w = half(c.q), ink = on ? "#B3271A" : "#4A4650", melt = on ? 1 : 0.4;
        wax += `<path d="M${f(c.x)} ${top + 2}v-6.5" stroke="${s.nobg ? "#55505A" : on ? "#17161A" : "#A39DA8"}" stroke-width="2" stroke-linecap="round"/><g transform="translate(${f(c.x)} ${BASE}) scale(${c.q.pop.toFixed(3)})"><path d="M${-w} 1V${-TALL + 3}Q${-w} ${-TALL} 0 ${-TALL}T${w} ${-TALL + 3}V1Z" fill="${on ? "#FBEBCB" : "#B5AB98"}" stroke="${s.nobg ? "#A08A62" : "none"}" stroke-width="1"/><path d="M${f(w * 0.5)} ${-TALL + 1}Q${w} ${-TALL + 1} ${w} ${-TALL + 3}V1H${f(w * 0.62)}Z" fill="${on ? "#E3C48D" : "#948A78"}"/>
<ellipse cy="${-TALL + 2.4}" rx="${w}" ry="3" fill="${on ? "#FFD98A" : "#CFC5B0"}"/><path d="M${-w} ${-TALL + 2}V${f(-TALL + 6 + 9 * melt)}a2.4 2.4 0 0 0 4.8 0V${-TALL + 5}ZM${f(w - 9)} ${-TALL + 4}V${f(-TALL + 6 + 5 * melt)}a2 2 0 0 0 4 0V${-TALL + 3.6}Z" fill="${on ? "#FFF7E4" : "#CFC5B0"}"/><g transform="translate(0 -15.5) scale(${tight ? 0.72 : c.q.truck ? 0.92 : 0.98})">${c.q.truck ? k.truck(ink, 2.1) : k.percent(ink, 2.5)}</g></g>`;
      });
      let embers = "";
      for (let i = 0; i < 7; i++) {
        const c = (t * 0.0005 + i / 7) % 1;
        embers += `<circle cx="${f(x + Math.sin(i * 2.1 + c * 6) * 17 - s.v * 20 * c)}" cy="${f(y - 26 - c * 34)}" r="${f(1.9 * (1 - c) + 0.5)}" fill="${s.nobg ? ORANGE : "#FFD964"}" fill-opacity="${((1 - c) * (0.45 + 0.55 * p)).toFixed(2)}"/>`;
      }
      let sparks = "";
      if (s.burst && s.burst.age < 700) for (let i = 0; i < 10; i++) {
        const e = k.out3(s.burst.age / 700), g = (i / 10) * Math.PI * 2 + 0.3, d = 24 + 22 * e, l = 7 * (1 - e) + 1;
        sparks += `M${f(x + Math.cos(g) * d)} ${f(y - 22 + Math.sin(g) * d)}l${f(Math.cos(g) * l)} ${f(Math.sin(g) * l)}`;
      }
      const lean = 13 * s.v - 3 * Math.sin(t * 0.0021);
      let coals = "";
      for (let i = 0; i < W / 34; i++) { const gx = 14 + i * 34 + 14 * k.rnd(i, 6); if (gx < x) coals += `M${f(gx)} ${f(142.6 + (s.nobg ? 0 : 2.4 * k.rnd(i, 7)))}h${f(4 + 5 * k.rnd(i, 8))}`; }
      return `<defs><radialGradient id="${ID}glow"><stop offset="0" stop-color="#FF9A3C" stop-opacity="${s.nobg ? 0.3 : 0.42}"/><stop offset="1" stop-color="#FF9A3C" stop-opacity="0"/></radialGradient></defs>
${glow}<circle cx="${f(x)}" cy="${f(y - 22)}" r="${f(58 + 3 * Math.sin(t * 0.009))}" fill="url(#${ID}glow)"/>
<path d="M-4 ${BASE}Q${f(W * 0.35)} ${BASE - 2} ${f(W * 0.6)} ${BASE}T${W + 4} ${BASE - 0.5}V${s.nobg ? 143.5 : 190}H-4Z" fill="${s.nobg ? "#4A4550" : "#1A191E"}"/>
${fires}${wax}<path d="${coals}" stroke="${RED}" stroke-width="2.2" stroke-linecap="round" stroke-opacity=".8"/>
${embers}<path d="${sparks}" stroke="#FFC93C" stroke-width="2.4" stroke-linecap="round"/>
<g transform="translate(${f(x)} ${f(y + 1)}) rotate(${f(-lean)}) scale(${(size * (2 - fl)).toFixed(3)} ${(size * fl).toFixed(3)})"><path d="${F1}" fill="${RED}"/><path d="${F2}" fill="${ORANGE}"/><path d="${F3}" fill="${GOLD}"/><path d="M-31-52C-31-64-24-70-19-78" fill="none" stroke="#FF8D74" stroke-width="5" stroke-linecap="round"/><circle cy="-30" r="22" fill="${GOLD}"/><g transform="translate(0 -30) scale(1.2)">${FACE}</g></g>
${k.confetti(s, x, 66, [ORANGE, "#FFC93C", RED, "#7FC8F8", "#F0508A", CREAM])}`;
    },
  });
})();
