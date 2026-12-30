/*
  Cart layout of iw-rocket ("Rocket"): the rocket flies to the right through a sky
  that turns to night. Every discount is a planet on its way; the last is the
  biggest. The trail behind it stays.
*/
(function () {
  const ACC = "#2346C8", GOLD = "#F6B92B", CREAM = "#F3E6C8", RED = "#D8382A";
  const ID = "dwb-iw-rocket-", MID = 96;
  const STAR = "M0-6L1.6-1.6L6 0L1.6 1.6L0 6L-1.6 1.6L-6 0L-1.6-1.6Z";
  // Planets: body and shade.
  const PLANETS = [["#F0A8B8", "#D87F95"], ["#7FC8D8", "#549FB4"], ["#F2B25C", "#D58E38"], ["#B7A6EA", "#8F7BCB"], ["#9CCB8E", "#6FA763"]];

  // Its height on the way: a slow wave that ends level with the last planet.
  const lane = (q) => MID - 9 * Math.sin(q * Math.PI * 2.2) * (1 - q * q);

  window.DiscountWidgets.bar.scene("iw-rocket", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700&display=swap",
    look: { ink: "#FBF4E4", nobgInk: "#23243A", accent: "#FFD15C", nobgAccent: ACC, paper: "#3A479A", font: "'Fraunces',Georgia,serif", weight: 700, size: 18.5 },
    layout: (W) => ({ from: 46, to: W - 50 }),

    back(s, k) {
      const { W, H } = s, night = k.ease(s.p);
      return `<defs><radialGradient id="${ID}glow"><stop offset="0" stop-color="#FFF" stop-opacity=".16"/><stop offset="1" stop-color="#FFF" stop-opacity="0"/></radialGradient><filter id="${ID}grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 -1.4 .86"/></filter></defs>
<rect width="${W}" height="${H}" fill="#4656AE"/><ellipse cx="${W * 0.2}" cy="20" rx="180" ry="90" fill="url(#${ID}glow)"/><ellipse cx="${W * 0.85}" cy="120" rx="150" ry="90" fill="url(#${ID}glow)"/>
<rect width="${W}" height="${H}" fill="#1B2050" opacity="${(0.25 + 0.65 * night).toFixed(2)}"/><rect width="${W}" height="${H}" filter="url(#${ID}grain)" opacity=".16"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x, p } = s;
      let stars = "";
      const count = Math.round(W / 26);
      for (let i = 0; i < count; i++) {
        const sx = ((k.rnd(i, 1) * W - p * 34 * (0.4 + k.rnd(i, 5))) % W + W) % W, on = k.clamp((p * 1.25 - k.rnd(i, 2)) / 0.12);
        const z = (0.24 + 0.42 * k.rnd(i, 3)) * (0.8 + 0.2 * Math.sin(t * 0.004 + i)) * on;
        if (z > 0.02) stars += `<path transform="translate(${f(sx)} ${f(46 + 92 * k.rnd(i, 4))}) scale(${z.toFixed(2)})" d="${STAR}"/>`;
      }
      const planets = s.tiers.map((q, i) => {
        const [c, shade] = PLANETS[i % PLANETS.length], r = (q.last ? 21 : 14.5) * q.pop, y = lane((q.x - s.from) / (s.to - s.from));
        const dim = q.reached ? 1 : 0.92;
        return `<g transform="translate(${f(q.x)} ${f(y)})" opacity="${dim}">${q.reached ? `<circle r="${f(r + 4)}" fill="none" stroke="${GOLD}" stroke-width="2.4" stroke-dasharray="1 6.2" stroke-linecap="round" transform="rotate(${f(t * 0.012)})"/>` : ""}
<circle r="${f(r)}" fill="${q.last ? "#EBD6AA" : c}"/><path d="M${f(r * 0.42)} ${f(-r * 0.9)}A${f(r)} ${f(r)} 0 1 1 ${f(-r * 0.72)} ${f(r * 0.7)}A${f(r * 1.05)} ${f(r * 1.05)} 0 0 0 ${f(r * 0.42)} ${f(-r * 0.9)}Z" fill="${q.last ? "#CDB27C" : shade}" fill-opacity=".75"/>
${q.last ? `<circle cx="-11" cy="-9" r="3.2" fill="#CDB27C" fill-opacity=".7"/><circle cx="-13" cy="4" r="1.9" fill="#CDB27C" fill-opacity=".7"/>` : `<ellipse rx="${f(r * 1.5)}" ry="${f(r * 0.34)}" fill="none" stroke="${i % 2 ? CREAM : "none"}" stroke-width="2" transform="rotate(-18)"/>`}
<g transform="scale(${q.last ? 1 : 0.78})">${q.truck ? k.truck("#23243A", 2.1) : k.percent("#23243A", 2.5)}</g></g>`;
      }).join("");
      let trail = "";
      if (p > 0.03) {
        const n = Math.ceil((x - s.from) / 9);
        for (let i = 0; i <= n; i++) { const q = (p * i) / n; trail += `${i ? "L" : "M"}${f(s.from - 16 + q * (s.to - s.from) - 16 * q)} ${f(lane(q))}`; }
      }
      // At the end it stops just before the planet, nose at its edge.
      const near = k.ease((p - 0.86) / 0.14), rx = x - 46 * near, y = lane(p) + Math.sin(t * 0.0026) * 1.4;
      const tilt = Math.atan2(lane(p + 0.02) - lane(p), 0.02 * (s.to - s.from)) * 57;
      const fire = 9 + 5 * Math.sin(t * 0.03) * Math.sin(t * 0.011) + 17 * s.mv;
      let puffs = "";
      if (s.mv > 0.08) for (let i = 0; i < 6; i++) {
        const q = (t * 0.0016 + i / 6) % 1;
        puffs += `<circle cx="${f(rx - 32 - fire * 0.6 - 34 * q)}" cy="${f(y + (k.rnd(i, 8) - 0.5) * 16 * q)}" r="${f(2 + 4.5 * q)}" fill="${CREAM}" fill-opacity="${((1 - q) * 0.5 * Math.min(1, s.mv * 2)).toFixed(2)}"/>`;
      }
      const cloud = (shift, y0, fill) => {
        let d = `M-20 190V${y0}`;
        for (let i = -1; i < W / 38 + 2; i++) d += `Q${f(i * 38 + 19 - shift)} ${f(y0 - 13 - 7 * k.rnd(i + 3, 9))} ${f(i * 38 + 38 - shift)} ${f(y0 + 2)}`;
        return `<path d="${d}V190Z" fill="${fill}"/>`;
      };
      return `<g fill="${s.nobg ? "#C99A2B" : "#FFE6A6"}">${stars}</g>${s.nobg ? "" : cloud(p * 22, 146, "#5C6BBF") + cloud(16 + p * 10, 154, "#39468F") + `<rect y="152" width="${W}" height="34" fill="#39468F"/>`}
<path d="${trail}" fill="none" stroke="${GOLD}" stroke-width="4" stroke-linecap="round" stroke-dasharray=".1 9"/>
${planets}${puffs}
<g transform="translate(${f(rx)} ${f(y)}) rotate(${f(90 + tilt)}) scale(.88)"><path d="M-7 23Q0 ${f(27 + fire * 1.7)} 7 23Z" fill="${GOLD}"/><path d="M-3.6 23Q0 ${f(25 + fire)} 3.6 23Z" fill="#EE7A2E"/><path d="M-10 8L-21 25L-9 21ZM10 8L21 25L9 21Z" fill="${s.nobg ? ACC : "#5E82F2"}"/><path d="M0-33C14-19 13 6 10 23H-10C-13 6-14-19 0-33Z" fill="${RED}"/><path d="M0-33C6-26 9-17 9.8-8H-9.8C-9-17-6-26 0-33Z" fill="${CREAM}"/><path d="M4-28C13-15 12 6 9.6 23H5C8 6 9-13 4-28Z" fill="#7E1512" fill-opacity=".28"/><circle cy="2" r="6.6" fill="${CREAM}"/><circle cy="2" r="4.4" fill="#7FC8F8"/><path d="M-2.6 .6A3 3 0 0 1 0-1.2" stroke="#FFF" stroke-width="1.3" stroke-linecap="round" fill="none"/></g>
${k.confetti(s, s.to - 6, 70, [GOLD, "#7FC8F8", "#F0508A", CREAM, "#5E82F2"])}`;
    },
  });
})();
