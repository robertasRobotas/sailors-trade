/*
  Cart layout of ft-streak ("Workout flame"): a flame runs to the right along a
  skipping rope, grows and turns from blue to red. The rope burns behind it. Every
  discount is a kettlebell that catches fire when the flame gets there.
*/
(function () {
  const INK = "#18202C", BLUE = "#2F80ED", GOLD = "#FFC93C", FLOOR = 137;
  const HEAT = [[0, [74, 140, 255]], [0.35, [150, 96, 240]], [0.65, [240, 80, 138]], [0.85, [240, 80, 50]], [1, [226, 46, 34]]];
  // The flame of the floating widget: 0,0 is the middle of its foot, 86 high.
  const FLAME = "M0 0C-20 0-30-12-30-28C-30-40-24-48-19-56C-18-48-14-44-10-44C-14-60-4-76 8-86C7-72 16-64 22-54C24-58 24-62 23-66C32-56 34-42 32-28C30-12 20 0 0 0Z";
  const DROP = "M-22-68C-27-63-28-56-23-54C-18-56-18-63-22-68Z";
  const GLOW = `<path d="M0-3C-14-3-21-12-21-24C-21-33-16-38-13-43C-11-36-7-34-3-36C-5-48 1-58 7-64C8-54 14-48 18-40C23-32 24-22 20-14C16-7 9-3 0-3Z" fill="#FFF" fill-opacity=".42"/><path d="M1-3C-8-3-13-9-13-17C-13-24-8-28-5-33C-3-28 1-27 3-30C4-36 7-40 9-43C11-36 15-30 15-20C15-10 9-3 1-3Z" fill="#FFE7A3"/><path d="M1-4C-4-4-7-8-7-13C-7-18-2-21 1-26C4-21 8-18 8-13C8-8 5-4 1-4Z" fill="#FFF8DC"/>`;
  // A small one, for the rope and the kettlebells.
  const LICK = "M0 0C-5 0-7-3-7-7C-7-11-3-13-1-20C2-16 3-14 4-11C5-12 5-13 5-15C8-11 8-3 0 0Z", CORE = "M0-1C-3-1-3.5-4-2-7C-1-9 0-9 .5-11C3-7 4-2 0-1Z";

  window.DiscountWidgets.bar.scene("ft-streak", {
    fonts: "https://fonts.googleapis.com/css2?family=Teko:wght@700&display=swap",
    look: { labelSize: 14.5, ink: INK, accent: "#1A57B0", paper: "#D3E0EF", font: "Teko,system-ui,sans-serif", weight: 700, size: 25, wide: 0.42 },
    layout: (W) => ({ from: 40, to: W - 48 }),

    back(s, k) {
      const { W, H } = s, f = k.f, mid = W * 0.5;
      // A tall window, a rack with dumbbells and the rubber floor.
      let panes = "", rack = "";
      const bells = Math.floor(W / 84);
      for (let i = 0; i < bells; i++) {
        const x = (W - bells * 84) / 2 + i * 84 + 20;
        rack += `M${f(x)} 101h44v4h-44zM${f(x + 5)} 93h6v20h-6zM${f(x)} 96h5v14h-5zM${f(x + 33)} 93h6v20h-6zM${f(x + 39)} 96h5v14h-5z`;
      }
      for (let i = 1; i < 5; i++) panes += `M${f(W * 0.2 * i)} 0V84`;
      return `<defs><linearGradient id="dwb-ft-streak-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9DDF4"/><stop offset=".75" stop-color="#EAF2FB"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#dwb-ft-streak-wall)"/><path d="${panes}" stroke="#FFF" stroke-opacity=".35" stroke-width="3"/><ellipse cx="${mid}" cy="82" rx="${f(W * 0.46)}" ry="54" fill="#FFF" fill-opacity=".5"/>
<path d="${rack}" fill="#B9CCE2"/><path d="M0 115H${W}V119H0Z" fill="#A9BFD8"/><path d="M0 115H${W}" stroke="#C6D6E8" stroke-width="1.5"/><rect y="128" width="${W}" height="56" fill="#D3E0EF"/><path d="M0 128H${W}" stroke="#A9BFD8" stroke-width="2"/><path d="M0 181H${W}" stroke="#BFD0E3" stroke-width="1.2"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x, p } = s;
      const at = (gx) => k.clamp((gx - s.from) / (s.to - s.from)), age = s.top ? s.burst.age : 1e9;

      // The rope: beads ahead, glowing with little flames behind.
      let beads = "", licks = "";
      const burnt = s.maxed ? W - 18 : x;
      for (let gx = 26, i = 0; gx < W - 26; gx += 9, i++) if (gx > burnt - 2) beads += `<rect x="${gx - 3.5}" y="${FLOOR - 2.5}" width="7" height="5" rx="2" fill="${i % 3 ? "#FFF" : BLUE}" stroke="#6F8DB3" stroke-width=".8"/>`;
      let glow = "";
      const gap = W > 600 ? 19 : 13;
      if (p > 0) for (let gx = 18, i = 0; gx < burnt - 4; gx += gap, i++) {
        const c = k.mix(HEAT, at(gx)), flick = Math.sin(t * 0.011 + i * 2.1) * Math.sin(t * 0.0047 + i), z = (0.42 + 0.3 * k.rnd(i, 1) + 0.14 * flick + 0.2 * s.mv) * k.clamp((burnt - gx) / 20);
        glow += `<path d="M${gx} ${FLOOR}H${f(Math.min(burnt, gx + gap + 0.5))}" stroke="${c}"/>`;
        licks += `<g transform="translate(${f(gx + 4)} ${FLOOR - 0.5}) skewX(${f(8 * s.v + 6 * flick)}) scale(${z.toFixed(2)})"><path d="${LICK}" fill="${c}"/><path d="${CORE}" fill="#FFE7A3"/></g>`;
      }
      const handle = (hx, dir) => `<rect x="${dir > 0 ? hx : hx - 18}" y="${FLOOR - 4}" width="18" height="8" rx="4" fill="${INK}"/><path d="M${hx + dir * 5} ${FLOOR - 3}V${FLOOR + 3}M${hx + dir * 9} ${FLOOR - 3}V${FLOOR + 3}" stroke="#5B6B82" stroke-width="1.4"/>`;
      const rope = `<path d="M20 ${FLOOR}H${W - 20}" stroke="#8FA8C8" stroke-width="2.4"/>${beads}<g stroke-width="8" stroke-opacity=".28" stroke-linecap="round">${glow}</g><g stroke-width="3.6" stroke-linecap="round">${glow}</g>${handle(4, 1)}${handle(W - 4, -1)}`;

      const tight = Math.min(1, ...s.tiers.map((q, i) => (i ? (q.x - s.tiers[i - 1].x) / 34 : 1))); // smaller where six share a phone
      const bells = s.tiers.map((q, i) => {
        // Its own fire is out while the big flame stands right behind it.
        const hot = q.reached ? k.back(k.clamp(q.age / 420)) * k.clamp((Math.abs(x - q.x) - 18) / 26) : 0, c = q.reached ? k.mix(HEAT, at(q.x)) : "#6D87A8", z = (q.last ? 1.16 : 1) * tight * q.pop;
        const flick = Math.sin(t * 0.013 + i * 2) * 0.06, fire = hot > 0.02 ? `<g transform="translate(0 -26) scale(${(1.15 * hot).toFixed(2)} ${(hot * (1.15 + flick)).toFixed(2)})"><path d="${LICK}" transform="translate(0 4) scale(1.15)" fill="${c}" stroke="${INK}" stroke-width="1"/><path d="${CORE}" transform="translate(0 3)" fill="#FFE7A3"/></g>` : "";
        return `<ellipse cx="${f(q.x)}" cy="${FLOOR + 5}" rx="${f(14 * z)}" ry="2.2" fill="${INK}" fill-opacity=".22"/><g transform="translate(${f(q.x)} ${FLOOR + 5}) scale(${z.toFixed(3)})">${q.reached ? `<path d="M-8.5-22C-12-37 12-37 8.5-22" fill="none" stroke="#FFF" stroke-width="10.4"/><path d="M-9.5-1C-19-8-16-26 0-26S19-8 9.5-1Q0 .5-9.5-1Z" fill="#FFF" stroke="#FFF" stroke-width="4.4" stroke-linejoin="round"/>` : ""}${fire}<path d="M-8.5-22C-12-37 12-37 8.5-22" fill="none" stroke="${INK}" stroke-width="7.6" stroke-linecap="round"/><path d="M-8.5-22C-12-37 12-37 8.5-22" fill="none" stroke="${c}" stroke-width="4.6" stroke-linecap="round"/><path d="M-9.5-1C-19-8-16-26 0-26S19-8 9.5-1Q0 .5-9.5-1Z" fill="${c}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/><path d="M-11.5-13Q-10.5-20-4-22.5" fill="none" stroke="#FFF" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/><path d="M4-1.5Q13-6 13.5-14Q17-6 9.5-1.5Z" fill="${INK}" fill-opacity=".2"/><g transform="translate(0 -12.5) scale(${q.truck ? 0.78 : 0.86})">${q.truck ? k.truck("#FFF", 2.3) : k.percent("#FFF", 2.5)}</g></g>`;
      }).join("");

      // The flame flickers when it is calm and leans back when it runs.
      const step = Math.abs(Math.sin(x / 9)) * 5 * k.clamp(s.mv * 3), flick = 1 + Math.sin(t * 0.009) * 0.035 + Math.sin(t * 0.023) * 0.015;
      const size = (0.56 + 0.42 * p) * (age < 700 ? 1 + 0.12 * Math.sin((Math.PI * age) / 700) : 1), c = k.mix(HEAT, p), fx = x - 4 * k.clamp(s.mv * 3), fy = FLOOR + 1 - step;
      let sparks = "";
      for (let i = 0; i < 9; i++) {
        const q = (t * 0.0007 * (1 + 0.5 * k.rnd(i, 1)) + k.rnd(i, 2)) % 1, h = 84 * size, sx = fx + (k.rnd(i, 3) - 0.5) * 40 * size - s.v * 46 * q + Math.sin(q * 6 + i) * 3;
        sparks += `<circle cx="${f(sx)}" cy="${f(Math.max(44, fy - h * (0.35 + 0.75 * q)))}" r="${f((1 - q) * (1.5 + 1.3 * k.rnd(i, 4)))}" fill="${i % 3 ? c : GOLD}"/>`;
      }
      const flame = `<ellipse cx="${f(fx)}" cy="${FLOOR + 2}" rx="${f(34 * size)}" ry="4" fill="${c}" fill-opacity=".3"/>${sparks}<g transform="translate(${f(fx)} ${f(fy)}) skewX(${f(Math.sin(t * 0.0045) * 3 + s.v * 13)}) scale(${(size * (2 - flick)).toFixed(3)} ${(size * flick).toFixed(3)})"><path d="${FLAME}" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="${DROP}" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round" transform="translate(${f(-4 * s.v)} ${f(Math.sin(t * 0.006) * 2)})"/>${GLOW}</g>`;
      return `${rope}${licks}${flame}${bells}
${k.confetti(s, s.to - 6, 70, [BLUE, GOLD, "#F0508A", "#7FC8F8", "#E22E22"])}`;
    },
  });
})();
