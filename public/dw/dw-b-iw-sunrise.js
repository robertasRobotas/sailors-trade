/*
  Cart layout of iw-sunrise ("Sunrise"): the sun with its percent face sails along the
  horizon to the right and rises. The sea it has passed is blue with gold glitter,
  ahead it is still night. Every discount is a sailing boat waiting for the light.
*/
(function () {
  const INK = "#23243A", ORANGE = "#EE7A2E", BLUE = "#2346C8", GOLD = "#F6B92B", LIGHT = "#FFD964", CREAM = "#F3E6C8", SAND = "#EBD6AA";
  const ID = "dwb-iw-sunrise-", SEA = 110, SHORE = 141;
  const FACE = `<g fill="none" stroke="${CREAM}" stroke-width="3.1"><ellipse cx="-6.5" cy="-6" rx="3.9" ry="4.3"/><ellipse cx="6.5" cy="6.2" rx="3.9" ry="4.3"/><path d="M8-10.5Q1 0-8 10.5" stroke-linecap="round"/></g>`;
  const height = (q) => 94 - 23 * Math.sin(Math.min(1, q) * 1.7);

  // The night: drawn from 0 to the right, in long flat bands of cloud that get denser towards the sea.
  function bands(W) {
    return [[52, 0], [68, 3], [83, 1], [97, 5]].map(([y, j]) => {
      let d = `M10 ${y + 6}Q18 ${y} 40 ${y}`;
      for (let i = 0; i * 64 < W + 64; i++) d += `q16 ${i % 2 ? -4 : 3 - j * 0.4} 32 0t32 ${i % 2 ? 1 : -1}`;
      return `<path d="${d}V${SEA}H10Z"/>`;
    }).join("");
  }

  window.DiscountWidgets.bar.scene("iw-sunrise", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700&display=swap",
    look: { ink: INK, accent: BLUE, paper: SAND, font: "'Fraunces',Georgia,serif", weight: 700, size: 18.5 },
    layout: (W) => ({ from: 44, to: W - 48 }),

    back(s) {
      const { W, H } = s;
      return `<defs><linearGradient id="${ID}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EFDDB6"/><stop offset=".6" stop-color="#F9D9A0"/></linearGradient><filter id="${ID}grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 -1.4 .9"/></filter></defs>
<rect width="${W}" height="${H}" fill="url(#${ID}sky)"/><rect y="${SHORE}" width="${W}" height="50" fill="${SAND}"/><rect width="${W}" height="${H}" filter="url(#${ID}grain)" opacity=".38"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x, p } = s;
      const y = height(p) + Math.sin(t * 0.0016) * 0.8, R = 29 * (s.top && s.burst.age < 560 ? 1 + 0.12 * Math.sin((Math.PI * s.burst.age) / 560) : 1);
      // The shore line: water runs up the sand a little and back.
      const shore = (up) => { let d = ""; for (let gx = W + 10; gx >= -20; gx -= 30) d += `L${gx} ${f(SHORE + up + 1.5 * Math.sin(gx * 0.045 + t * 0.0009))}`; return d; };
      const low = s.nobg ? -1.5 : 1, sea = `M-6 ${SEA}H${W + 6}${shore(low)}Z`;
      const wave = (gx, gy, w) => `M${f(gx)} ${f(gy)}q${f(w / 4)}-3 ${f(w / 2)} 0t${f(w / 2)} 0`;
      let waves = "", glitter = "", stripes = "";
      for (let i = 0; i < W / 24; i++) {
        const gx = 6 + i * 24 + 14 * k.rnd(i, 1), gy = SEA + 6 + 21 * k.rnd(i, 2), dx = 3 * Math.sin(t * 0.0011 + i);
        waves += wave(gx + dx, gy, 13);
        const on = k.clamp((x - gx + 6) / 30) * (0.35 + 0.65 * Math.abs(Math.sin(t * 0.0017 + i * 1.9)));
        if (on > 0.05) glitter += `<path d="M${f(gx - 9 - dx)} ${f(SEA + 4.5 + 24 * k.rnd(i, 5))}h${f(5 + 8 * k.rnd(i, 6))}" stroke-opacity="${on.toFixed(2)}"/>`;
      }
      [62, 50, 37, 25].forEach((w, i) => {
        const ww = w * (0.55 + 0.45 * p) * (1 + 0.07 * Math.sin(t * 0.004 + i) + 0.12 * s.mv * Math.sin(t * 0.013 + i * 2));
        stripes += `<rect x="${f(x - ww / 2 - s.v * 3 * i)}" y="${f(SEA + 3.5 + i * 7)}" width="${f(ww)}" height="4" rx="2"/>`;
      });
      let rays = "";
      for (let i = 0; i < 15; i++) {
        const a = Math.PI + (i / 14) * Math.PI, r = R + 6 + 1.5 * Math.sin(t * 0.003 + i * 2), l = (i % 2 ? 4 : 8) * (0.45 + 0.55 * p);
        const ry = y + Math.sin(a) * r;
        if (ry < SEA - 3) rays += `M${f(x + Math.cos(a) * r)} ${f(ry)}l${f(Math.cos(a) * l)} ${f(Math.sin(a) * l)}`;
      }
      const small = s.tiers.length > 4 && W < 420 ? 0.82 : 1;
      const boats = s.tiers.map((q, i) => {
        const on = q.reached, z = small * (q.last ? 1.08 : 1) * q.pop, rock = Math.sin(t * 0.0014 + i * 1.8), c = on ? BLUE : "#DDE0F5", flag = Math.sin(t * 0.005 + i) * 1.5;
        return `<g transform="translate(${f(q.x)} ${f((s.nobg ? 130.5 : 132) + rock)}) rotate(${f(rock * 2.4)}) scale(${z.toFixed(3)})"><ellipse cy="4.6" rx="22" ry="2.6" fill="#101A5A" fill-opacity=".35"/><path d="M0-3V-38" stroke="${on ? "#7A4A2A" : "#2B2F5C"}" stroke-width="2.4" stroke-linecap="round"/><path d="M1-39Q6 ${f(-42 + flag)} 11 ${f(-38.5 + flag)}L1-34Z" fill="${on ? "#D8382A" : "#5A5F94"}"/>
<path d="M-13.5-32.5Q0-29 13.5-32.5Q18-20 14-7.5Q0-3.5-14-7.5Q-10-20-13.5-32.5Z" fill="${on ? "#FFF9EA" : "#5C62A0"}" stroke="${on ? "#C9A86A" : "#3D427C"}" stroke-width="1.1" stroke-linejoin="round"/><path d="M9-31.5L13.5-32.5Q18-20 14-7.5Q12-6.8 9-6.3Q13-20 9-31.5Z" fill="${on ? "#F3D9A4" : "#494F8B"}"/><g transform="translate(1 -18.6) scale(${q.truck ? 0.8 : 0.86})">${q.truck ? k.truck(c, 2.1) : k.percent(c, 2.5)}</g>
<path d="M-20-4H20Q18 5 11 6H-11Q-18 5-20-4Z" fill="${on ? "#D8382A" : "#343A74"}"/><path d="M-20-4H20L19.2-1H-19.2Z" fill="${on ? CREAM : "#6A70AC"}"/><path d="M8 6Q15 4 16-1H19.2Q17 5 11 6Z" fill="${INK}" fill-opacity=".25"/>${q.last ? `<path d="M-15 2.4h.1M-9 3h.1M-3 3.2h.1M3 3.2h.1M9 3h.1" stroke="${on ? LIGHT : "#8A90C4"}" stroke-width="2.2" stroke-linecap="round"/>` : ""}</g>`;
      }).join("");
      // Gulls follow the sun.
      const gulls = [[-58, -15, 1], [-76, -6, 0.75], [-46, -25, 0.7]].map(([dx, dy, z], i) => {
        const gx = x + dx + 5 * Math.sin(t * 0.0009 + i), up = 3.2 * Math.sin(t * 0.006 + i * 2);
        return gx < 14 ? "" : `<path transform="translate(${f(gx)} ${f(y + dy + 2 * Math.sin(t * 0.0013 + i))}) scale(${z})" d="M-8 ${f(-up)}Q-4-4 0 0Q4-4 8 ${f(-up)}"/>`;
      }).join("");
      const night = (inner) => `<g transform="translate(${f(x + R * 0.6)} 0)">${inner}</g>`;
      return `<defs><linearGradient id="${ID}dusk" gradientUnits="userSpaceOnUse" x1="10" x2="150" y1="0" y2="0"><stop offset="0" stop-color="#7B78BE" stop-opacity="0"/><stop offset="1" stop-color="#7B78BE" stop-opacity=".34"/></linearGradient><linearGradient id="${ID}dark" gradientUnits="userSpaceOnUse" x1="0" x2="90" y1="0" y2="0"><stop offset="0" stop-color="#161C52" stop-opacity="0"/><stop offset="1" stop-color="#161C52" stop-opacity=".82"/></linearGradient><radialGradient id="${ID}glow"><stop offset=".3" stop-color="#FFB35C" stop-opacity=".85"/><stop offset="1" stop-color="#FFB35C" stop-opacity="0"/></radialGradient><clipPath id="${ID}sky-only"><rect x="-10" y="-10" width="800" height="${SEA + 10}"/></clipPath></defs>
${s.nobg || p >= 1 ? "" : night(`<g fill="url(#${ID}dusk)">${bands(W)}</g>`)}
<g clip-path="url(#${ID}sky-only)"><circle cx="${f(x)}" cy="${f(y)}" r="${f(R * 2.1)}" fill="url(#${ID}glow)"/>${s.maxed ? "" : `<circle cx="${f(s.to)}" cy="${f(height(1))}" r="29" fill="none" stroke="${BLUE}" stroke-width="1.8" stroke-dasharray="5 4.5" stroke-opacity="${(0.5 + 0.2 * Math.sin(t * 0.004)).toFixed(2)}"/>`}
<path d="${rays}" stroke="${GOLD}" stroke-width="3" stroke-linecap="round"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(R)}" fill="${ORANGE}"/><g transform="translate(${f(x)} ${f(y)}) scale(${(R / 29).toFixed(3)})"><path d="M26.5 11.8A29 29 0 0 1-17 23.5A33 33 0 0 0 26.5 11.8Z" fill="#C9551A" fill-opacity=".5"/><path d="M-22-10A24 24 0 0 1-7-23" fill="none" stroke="#FFB37A" stroke-width="3" stroke-linecap="round"/><g transform="rotate(${f(s.v * 12)}) scale(1.15)">${FACE}</g></g></g>
<g fill="none" stroke="${INK}" stroke-width="1.7" stroke-linecap="round" stroke-opacity=".75">${gulls}</g>
<path d="${sea}" fill="${BLUE}"/><path d="${waves}" fill="none" stroke="#7F97EA" stroke-width="1.8" stroke-linecap="round" stroke-opacity=".8"/><g stroke="${GOLD}" stroke-width="2.4" stroke-linecap="round">${glitter}</g>
${p >= 1 ? "" : night(`<path d="M0 ${SEA}H${f(W - x)}V${SHORE + low - 1}H0Z" fill="url(#${ID}dark)"/>`)}
<g fill="${GOLD}">${stripes}</g>${s.nobg ? "" : `<path d="M${W + 10} 190${shore(1)}V190Z" fill="${SAND}"/><path d="M${W + 10} ${SHORE + 1}${shore(1)}" fill="none" stroke="#FFF6E0" stroke-width="2.4"/>`}
${boats}
${k.confetti(s, x, 62, [ORANGE, GOLD, BLUE, "#7FC8F8", "#F0508A", CREAM])}`;
    },
  });
})();
