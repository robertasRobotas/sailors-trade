/*
  Cart layout of iw-climb ("Rope climber"): the black figure goes hand over hand
  along a white rope over a canyon, to the dark hole in the rock on the right.
  Every discount is a big knot on the rope.
*/
(function () {
  const BLK = "#141414", CREAM = "#F6F1E4", CORAL = "#E5615A";
  const PULL = 33; // about how far the body moves on one hand

  // Where the body is when the hands change. Every knot is such a place, so there
  // the hands are to the left and right of it and its icon stays free.
  function stops(s) {
    const at = [s.from - PULL, s.from];
    s.tiers.forEach((q) => {
      const a = at[at.length - 1], n = Math.max(1, Math.round((q.x - a) / PULL));
      for (let i = 1; i <= n; i++) at.push(a + ((q.x - a) * i) / n);
    });
    return at.concat(s.to + PULL, s.to + 2 * PULL);
  }

  window.DiscountWidgets.bar.scene("iw-climb", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700&display=swap",
    look: { ink: BLK, accent: "#4A0B0A", label: "#6E1410", nobgAccent: "#B3301F", paper: CORAL, font: "'Fraunces',Georgia,serif", weight: 700, size: 18.5 },
    layout: (W) => ({ from: 54, to: W - 62 }),

    back(s, k) {
      const { W, H } = s, f = k.f;
      const mesa = (y, seed, step) => {
        let d = `M-4 ${H}V${y}`;
        for (let i = 0; i * step < W + step; i++) { const a = i * step + step * 0.3 * k.rnd(i, seed), h = y - 6 - 20 * k.rnd(i, seed + 1); d += `L${f(a)} ${y}l5 ${f(h - y)}h${f(step * (0.25 + 0.3 * k.rnd(i, seed + 2)))}l7 ${f(y - h)}`; }
        return `${d}L${W + 4} ${y}V${H}Z`;
      };
      return `<defs><filter id="dwb-iw-climb-grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 .9 0 0 0 0 .85 0 0 0 -1.4 .86"/></filter></defs><rect width="${W}" height="${H}" fill="${CORAL}"/><circle cx="${f(W * 0.36)}" cy="92" r="40" fill="#F08D82" fill-opacity=".45"/><circle cx="${f(W * 0.36)}" cy="92" r="27" fill="#F6A99C" fill-opacity=".6"/>
<path d="${mesa(132, 3, 92)}" fill="#D4524C"/><path d="${mesa(142, 9, 124)}" fill="#C2443F"/><path d="M-2 141Q${f(W * 0.3)} 137 ${f(W * 0.6)} 141T${W + 2} 140V${H + 2}H-2Z" fill="#F08D82"/><rect width="${W}" height="${H}" filter="url(#dwb-iw-climb-grain)" opacity=".16"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x } = s, x0 = 12, x1 = W - 12, edge = s.nobg;
      // The rope sags to where he hangs.
      const low = 62 + 7 * Math.sin(Math.PI * k.clamp((x - x0) / (x1 - x0))) + Math.sin(t * 0.0018) * 0.7;
      const ry = (q) => (q <= x ? k.lerp(58, low, (q - x0) / (x - x0)) : k.lerp(low, 60, (q - x) / (x1 - x)));
      const done = `M${x0} 58L${f(x)} ${f(low)}`, ahead = `M${f(x)} ${f(low)}L${x1} 60`;
      let twist = "";
      for (let q = x0 + 5; q < x - 2; q += 6) twist += `M${f(q - 1.5)} ${f(ry(q) + 1.7)}l3-3.4`;
      const under = edge ? `<path d="${done}" stroke="${BLK}" stroke-width="6.4"/><path d="${ahead}" stroke="${BLK}" stroke-width="4"/>` : "";

      const knots = s.tiers.map((q) => {
        const r = q.last ? 14.5 : 13, c = q.reached ? BLK : edge ? "#8E3B35" : CREAM, line = q.reached ? BLK : edge ? "#C98C84" : CREAM;
        return `<g transform="translate(${f(q.x)} ${f(ry(q.x))}) scale(${q.pop.toFixed(3)})">${q.reached ? `<circle r="${r + 4.5}" fill="none" stroke="${edge ? CORAL : CREAM}" stroke-width="2" stroke-dasharray="1 5.4" stroke-linecap="round" transform="rotate(${f(t * 0.008)})"/>` : ""}<ellipse cx="${-r - 1}" rx="4" ry="4.6" fill="${q.reached ? CREAM : edge ? "#F3D5D0" : "#D98A80"}" stroke="${line}"/><ellipse cx="${r + 1}" rx="4" ry="4.6" fill="${q.reached ? CREAM : edge ? "#F3D5D0" : "#D98A80"}" stroke="${line}"/><circle r="${r}" fill="${q.reached ? CREAM : edge ? "#FFF" : "#A93A35"}" stroke="${line}" stroke-width="${q.reached ? 1.2 : 1.8}"/><path d="M${-r * 0.8} ${-r * 0.55}Q${-r * 0.35} 0 ${-r * 0.8} ${r * 0.55}M${r * 0.8} ${-r * 0.55}Q${r * 0.35} 0 ${r * 0.8} ${r * 0.55}M${-r * 0.5} ${-r * 0.84}Q0 ${-r * 0.5} ${r * 0.5} ${-r * 0.84}M${-r * 0.5} ${r * 0.84}Q0 ${r * 0.5} ${r * 0.5} ${r * 0.84}" fill="none" stroke="${c}" stroke-opacity=".32" stroke-width="1.2"/><g transform="scale(${q.truck ? 0.74 : 0.86})">${q.truck ? k.truck(c, 2.4) : k.percent(c, 2.8)}</g></g>`;
      }).join("");

      // The climber. One hand holds the rope while the body swings past below it,
      // the other lets go and reaches for the grip after that.
      const at0 = stops(s), last = at0.length - 3;
      let m = 1;
      while (m < last && x >= at0[m + 1] - 0.01) m++;
      const grip = (i) => (at0[i] + at0[i + 1]) / 2, q = k.clamp((x - at0[m]) / (at0[m + 1] - at0[m])), e = k.ease(q);
      const glad = s.maxed && s.p >= 1, beat = Math.sin(q * Math.PI) * (m % 2 ? 1 : -1);
      const hold = [grip(m) - x, 0], free = glad ? [-21 + 3 * Math.sin(t * 0.007), 9 + 3 * Math.cos(t * 0.007)] : [k.lerp(grip(m - 1), grip(m + 1), e) - x, 10 * Math.sin(q * Math.PI)];
      const sway = (0.5 - q) * 0.22 + Math.sin(t * 0.0019) * (glad ? 0.09 : 0.04) - s.v * 0.1;
      const neck = [0, 25 + 4 * Math.sin(q * Math.PI)], at = (px, py) => [neck[0] + px * Math.cos(sway) - py * Math.sin(sway), neck[1] + px * Math.sin(sway) + py * Math.cos(sway)];
      const hip = at(0, 19), head = at(1, -9.5);
      const arm = (h) => {
        const side = k.clamp(h[0] / 14 + 0.5) * 2 - 1, sh = at(4.5 * side, 1), dx = h[0] - sh[0], dy = h[1] - sh[1], L = Math.hypot(dx, dy), out = side * Math.sqrt(Math.max(0, 14.5 * 14.5 - (L * L) / 4));
        return `M${f(neck[0])} ${f(neck[1] + 1)}L${f(sh[0])} ${f(sh[1])}L${f(sh[0] + dx / 2 - (out * dy) / L)} ${f(sh[1] + dy / 2 + (out * dx) / L)}L${f(h[0])} ${f(h[1])}`;
      };
      const leg = (a, bend) => { const r = sway + a, kx = hip[0] - 11.5 * Math.sin(r - bend), ky = hip[1] + 11.5 * Math.cos(r - bend); return `M${f(hip[0])} ${f(hip[1])}L${f(kx)} ${f(ky)}L${f(kx - 10.5 * Math.sin(r + bend * 1.4))} ${f(ky + 10.5 * Math.cos(r + bend * 1.4))}`; };
      const kick = glad ? Math.sin(t * 0.006) * 0.35 : beat * 0.4 + 0.1 + Math.sin(t * 0.0019 + 1) * 0.05;
      const [near, far] = m % 2 ? [hold, free] : [free, hold];
      const climber = `<g transform="translate(${f(x)} ${f(low)})" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="${BLK}"><path d="${arm(far)}" stroke-width="4.8" stroke="#33292A"/><path d="${leg(0.12 - kick, 0.42)}" stroke-width="5.6" stroke="#33292A"/><path d="M${f(neck[0])} ${f(neck[1] + 2)}L${f(hip[0])} ${f(hip[1])}" stroke-width="9.5"/><path d="${leg(-0.1 + kick, 0.5)}" stroke-width="6"/><path d="${arm(near)}" stroke-width="5"/><circle cx="${f(head[0])}" cy="${f(head[1])}" r="6.6" fill="${BLK}" stroke="none"/></g>`;

      const drop = Math.sin(t * 0.0014) * 3, rock = edge ? "#D4524C" : "#A93A35";
      return `<path d="M-4 143V40Q8 42 11 52L8 74L16 96L11 118L19 143Z" fill="${rock}"/><path d="M-4 143V60L4 78L1 100L8 122L7 143Z" fill="#7E2522" fill-opacity=".5"/>
<path d="M${W + 4} 143V40Q${W - 18} 41 ${W - 25} 54L${W - 21} 78L${W - 28} 102L${W - 22} 122L${W - 34} 143Z" fill="${rock}"/><path d="M${W - 25} 54L${W - 21} 78L${W - 28} 102L${W - 22} 122L${W - 34} 143H${W - 26}L${W - 15} 122L${W - 21} 102L${W - 14} 78L${W - 17} 50Z" fill="#F0988C" fill-opacity=".28"/><ellipse cx="${W - 7}" cy="76" rx="13" ry="31" fill="${BLK}"/>${edge ? `<path d="M0 141Q${f(W * 0.3)} 138 ${f(W * 0.6)} 141T${W} 140V143H0Z" fill="#F08D82"/>` : ""}
<g fill="none" stroke-linecap="round">${under}<path d="${ahead}" stroke="${edge ? "#EBD9CF" : CREAM}" stroke-opacity="${edge ? 1 : 0.72}" stroke-width="2.2"/><path d="${done}" stroke="${CREAM}" stroke-width="4.4"/><path d="${twist}" stroke="#A98F7C" stroke-width="1.1"/><path d="M${x0} 58Q${f(15 + drop)} 84 ${f(17 + drop)} 102" stroke="${edge ? BLK : CREAM}" stroke-width="${edge ? 4.4 : 3}"/>${edge ? `<path d="M${x0} 58Q${f(15 + drop)} 84 ${f(17 + drop)} 102" stroke="${CREAM}" stroke-width="2.4"/>` : ""}<circle cx="${x0}" cy="58" r="5" stroke="${BLK}" stroke-width="3"/></g><circle cx="${f(17 + drop)}" cy="103" r="3.4" fill="${CREAM}"${edge ? ` stroke="${BLK}"` : ""}/>
${knots}${climber}
${k.confetti(s, s.to - 4, 72, [BLK, "#FFC93C", CREAM, "#7FC8F8", "#F9B4AA"])}`;
    },
  });
})();
