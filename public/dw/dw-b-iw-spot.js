/*
  Cart layout of iw-spot ("Spotlight"): a stage lamp runs along its rail to the
  right and its beam lights up the percent signs on the stage one after another.
  Signs and footlights it has passed stay on.
*/
(function () {
  const ACC = "#D8382A", GLOW = "#FFD964", CREAM = "#FBF4E4", INK = "#26262C";
  const ID = "dwb-iw-spot-", RAIL = 49, FLOOR = 135;

  // The left curtain; the right one is its mirror image.
  const CURTAIN = `<path d="M-2 43H31Q30 86 13 109Q20 122 18 ${FLOOR + 3}H-2Z" fill="${ACC}"/><path d="M8 43Q9 84 3 107Q8 122 7 ${FLOOR + 3}H1Q2 120-1 107V43ZM24 43Q23 84 9 108L13 109Q30 86 31 43Z" fill="#8E1B16" fill-opacity=".55"/><path d="M15 43Q15 82 6 107" fill="none" stroke="#F0685A" stroke-width="1.6" stroke-opacity=".7"/><path d="M-2 104Q8 111 15 107" fill="none" stroke="${GLOW}" stroke-width="3.4" stroke-linecap="round"/><path d="M12 109l-1.6 8h5z" fill="${GLOW}"/>`;

  window.DiscountWidgets.bar.scene("iw-spot", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700&display=swap",
    look: { ink: CREAM, nobgInk: "#23243A", accent: GLOW, nobgAccent: "#C22F1E", paper: "#2346C8", font: "'Fraunces',Georgia,serif", weight: 700, size: 18.5 },
    layout: (W) => ({ from: 50, to: W - 56 }),

    back(s, k) {
      const { W, H } = s;
      let boards = "";
      for (let i = 0; i <= 12; i++) boards += `M${k.f((W * i) / 12)} 139L${k.f(W / 2 + (i / 12 - 0.5) * W * 1.5)} ${H}`;
      return `<defs><radialGradient id="${ID}pale"><stop offset="0" stop-color="#FFF" stop-opacity=".17"/><stop offset="1" stop-color="#FFF" stop-opacity="0"/></radialGradient><filter id="${ID}grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="11"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.4 -.72"/></filter></defs>
<rect width="${W}" height="${H}" fill="#2346C8"/><ellipse cx="${k.f(W * 0.24)}" cy="60" rx="170" ry="80" fill="url(#${ID}pale)"/><ellipse cx="${k.f(W * 0.8)}" cy="110" rx="150" ry="70" fill="url(#${ID}pale)"/>
<rect y="139" width="${W}" height="46" fill="#18308E"/><path d="${boards}" stroke="#0F2272" stroke-opacity=".45"/><rect width="${W}" height="${H}" filter="url(#${ID}grain)" opacity=".5"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x } = s, steel = s.nobg ? INK : "#0E1C5C";
      let truss = `M0 ${RAIL - 3}H${W}M0 ${RAIL + 4}H${W}M0 ${RAIL + 4}`, off = "", on = "";
      const lit = s.maxed ? W : x;
      for (let i = 1; i * 9 < W + 9; i++) truss += `L${i * 9} ${i % 2 ? RAIL - 3 : RAIL + 4}`;
      for (let bx = 26; bx < W - 20; bx += 12) {
        const dot = `<circle cx="${bx}" cy="${FLOOR + 3.6}" r="${bx <= lit && s.p > 0 ? 2.3 : 1.7}"/>`;
        if (bx <= lit && s.p > 0) on += dot; else off += dot;
      }
      // The lamp looks a little ahead while it moves.
      const swing = -s.v * 9 + Math.sin(t * 0.0011) * 1.6, rad = (swing * Math.PI) / 180;
      const mx = x - Math.sin(rad) * 27, my = RAIL + 5 + Math.cos(rad) * 24, cx = x - Math.sin(rad) * 84;
      const w = 25 + (s.burst && s.burst.age < 600 ? 7 * Math.sin((Math.PI * s.burst.age) / 600) : 0);
      let dust = "";
      for (let i = 0; i < 9; i++) {
        const q = (k.rnd(i, 1) + t * 0.00004 * (1 + k.rnd(i, 2))) % 1;
        dust += `<circle cx="${f(k.lerp(mx, cx, q) + (k.rnd(i, 3) - 0.5) * 2 * k.lerp(9, w - 5, q))}" cy="${f(k.lerp(my, FLOOR - 4, q))}" r="${f(0.7 + k.rnd(i, 4) * 0.8)}"/>`;
      }
      // Once every sign is on, two more beams sweep over the stage.
      let extra = "";
      if (s.maxed) [[0.2, 1], [0.62, -1]].forEach(([at, dir], i) => {
        const ax = W * at, bx = ax + dir * 34 + Math.sin(t * 0.0012 + i * 2) * 30;
        extra += `<path d="M${f(ax - 5)} ${RAIL + 5}H${f(ax + 5)}L${f(bx + 20)} ${FLOOR}H${f(bx - 20)}Z" fill="${s.nobg ? GLOW : "#C9D6FF"}" fill-opacity="${s.nobg ? 0.4 : 0.22}"/>`;
      });
      const signs = s.tiers.map((q, i) => {
        const r = q.last ? 18 : 15.5, y = FLOOR - 13 - r, c = q.reached ? ACC : s.nobg ? "#5A6CB8" : "#B9C8FF";
        let bulbs = "";
        for (let j = 0; j < 12; j++) {
          const a = (j / 12) * Math.PI * 2, lit = (j + Math.floor(t / 420) + i) % 2;
          bulbs += `<circle cx="${f(Math.cos(a) * (r - 1))}" cy="${f(Math.sin(a) * (r - 1))}" r="1.35" fill="${q.reached ? (lit ? "#FFF" : GLOW) : s.nobg ? "#C9D2F2" : "#5E7BE0"}"/>`;
        }
        return `<g transform="translate(${f(q.x)} 0)">${q.reached ? `<ellipse cy="${FLOOR}" rx="${r + 6}" ry="4" fill="#F5CF62" fill-opacity=".92"/><circle cy="${f(y)}" r="${r + 9}" fill="#FFA14A" fill-opacity=".18"/><circle cy="${f(y)}" r="${r + 4.5}" fill="#FFA14A" fill-opacity=".38"/>` : ""}
<path d="M0 ${f(y)}V${FLOOR - 1}M-8 ${FLOOR}Q0 ${FLOOR - 5} 8 ${FLOOR}" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
<g transform="translate(0 ${f(y)}) scale(${q.pop.toFixed(3)})"><circle r="${r + 1}" fill="${q.reached ? ACC : s.nobg ? "#E8ECFA" : "#1B3699"}" stroke="${INK}" stroke-opacity=".35"/><circle r="${r - 3}" fill="${q.reached ? GLOW : s.nobg ? "#FFF" : "#16297A"}"/>${bulbs}<g transform="scale(${q.truck ? r / 21.5 : r / 18.5})">${q.truck ? k.truck(c, 2.4) : k.percent(c, 2.9)}</g></g></g>`;
      }).join("");
      return `<defs><linearGradient id="${ID}beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE48C"/><stop offset="1" stop-color="${GLOW}" stop-opacity=".9"/></linearGradient></defs>
<path d="${truss}" fill="none" stroke="${steel}" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M0 ${FLOOR - 4}H${W}V143H0Z" fill="#18308E"/><path d="M0 ${FLOOR - 4}H${W}" stroke="#4A68DC" stroke-width="1.4"/>${extra}
<path d="M${f(mx - 11)} ${f(my)}L${f(mx + 11)} ${f(my)}L${f(cx + w)} ${FLOOR}Q${f(cx)} ${FLOOR + 5} ${f(cx - w)} ${FLOOR}Z" fill="url(#${ID}beam)"/><ellipse cx="${f(cx)}" cy="${FLOOR}" rx="${f(w)}" ry="3.6" fill="#FFE9A4"/>
<g fill="#FFFBEA">${dust}</g>${signs}
<g fill="#5E7BE0">${off}</g><g fill="${GLOW}">${on}</g>
<g transform="translate(${f(x)} ${RAIL + 5}) rotate(${f(swing)})"><path d="M-10 13V5Q-10 1-6 1H6Q10 1 10 5V13" fill="none" stroke="${INK}" stroke-width="3"/><path d="M-13 25L-8 8Q0 4 8 8L13 25Z" fill="${INK}"/><path d="M-9.5 20L-6 10.5" stroke="#6E6E7A" stroke-width="1.8" stroke-linecap="round"/><path d="M-13 25H13" stroke="#FFF3C4" stroke-width="2.6" stroke-linecap="round"/><circle cx="-10" cy="13" r="2.2" fill="#6E6E7A"/><circle cx="10" cy="13" r="2.2" fill="#6E6E7A"/></g>
<rect x="${f(x - 12)}" y="${RAIL - 5}" width="24" height="10" rx="3" fill="${INK}"/><circle cx="${f(x - 6)}" cy="${RAIL}" r="2" fill="#6E6E7A"/><circle cx="${f(x + 6)}" cy="${RAIL}" r="2" fill="#6E6E7A"/>
${CURTAIN}<g transform="translate(${W} 0) scale(-1 1)">${CURTAIN}</g>
${k.confetti(s, s.to - 6, 74, [ACC, GLOW, "#7FC8F8", "#F0508A", CREAM])}`;
    },
  });
})();
