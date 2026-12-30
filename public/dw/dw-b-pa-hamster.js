/*
  Cart layout of pa-hamster ("Hamster wheel"): the hamster rolls to the right in its
  wheel along a wooden track. The wheel turns exactly as far as it rolls. Every
  discount is a biscuit in a bowl; the hamster takes a bite when it gets there.
*/
(function () {
  const INK = "#2C1F0C", ORANGE = "#F29F3D", RED = "#E8654A", FUR = "#F7C98B", PINK = "#FF8FA3", WOOD = "#C9B48E";
  const R = 38, FLOOR = 134, CY = FLOOR - R - 3;
  const SHAVINGS = "q4 3 9 0", ring = (r, c, w, more = "") => `<circle r="${r}" fill="none" stroke="${c}" stroke-width="${w}" ${more}/>`;

  // A round biscuit with a bite out of its top right when `bitten`.
  const BISCUIT = (() => {
    const shape = (bite) => {
      let d = "";
      for (let i = 0; i <= 96; i++) {
        const a = (i / 96) * Math.PI * 2, wave = 13.6 + 0.5 * Math.cos(a * 14);
        let x = Math.cos(a) * wave, y = Math.sin(a) * wave; // each bite pushes the edge in to its own arc
        if (bite) [[13.5, -7, 6], [8, -13, 6]].forEach(([bx, by, br]) => {
          const q = Math.hypot(x - bx, y - by);
          if (q < br) { const z = Math.hypot(bx, by), px = -bx / z, py = -by / z, h = (x - bx) * -py + (y - by) * px, go = Math.sqrt(br * br - h * h); x = bx + px * go - py * h; y = by + py * go + px * h; }
        });
        d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
      }
      return d + "Z";
    };
    return [shape(false), shape(true)];
  })();

  window.DiscountWidgets.bar.scene("pa-hamster", {
    fonts: "https://fonts.googleapis.com/css2?family=Nunito:wght@900&display=swap",
    look: { ink: INK, accent: "#8F4404", paper: "#F6DDAD", font: "Nunito,system-ui,sans-serif", weight: 900, size: 19, wide: 0.57 },
    layout: (W) => ({ from: 48, to: W - 46 }),

    back(s, k) {
      const { W, H } = s;
      let bars = "", chips = "";
      for (let x = 10; x < W; x += 22) bars += `M${x} 0V140`;
      for (let i = 0; i < W / 30; i++) chips += `M${k.f(i * 30 + 14 * k.rnd(i, 1))} ${k.f(i % 2 ? 180 + 2 * k.rnd(i, 2) : 143 + 2 * k.rnd(i, 2))}${SHAVINGS}`;
      return `<defs><linearGradient id="dwb-pa-hamster-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBE0A6"/><stop offset=".75" stop-color="#FEF3D4"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#dwb-pa-hamster-wall)"/><path d="${bars}" stroke="#FFF" stroke-opacity=".6" stroke-width="2"/><path d="M0 52H${W}" stroke="#FFF" stroke-opacity=".7" stroke-width="2.4"/>
<rect y="136" width="${W}" height="48" fill="#F6DDAD"/><path d="${chips}" fill="none" stroke="#DDB878" stroke-width="1.8" stroke-linecap="round"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x, p } = s;
      // It stops just before the last bowl.
      const end = 58 * k.ease((p - 0.72) / 0.28);
      const wx = x - end, turn = ((wx - s.from) / R) * 57.3, age = s.burst ? s.burst.age : 1e9;
      const party = s.top && age < 1800 ? Math.abs(Math.sin(age * 0.008)) * 5 * (1 - age / 1800) : 0;

      // Home at the end, and the water bottle at the start.
      const hx = s.to;
      const home = `<g transform="translate(${f(hx)} 136)"><path d="M-27 0V-42L0-64L27-42V0Z" fill="#D9A566"/><path d="M12-54L27-42V0H12Z" fill="#C48F50"/><path d="M-27-28H12M-27-14H12" stroke="#C48F50" stroke-width="1.2"/><path d="M-34-37L0-66L34-37" fill="none" stroke="#B5533C" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-32-39L0-67" stroke="#D27258" stroke-width="2" stroke-linecap="round"/><path d="M-19 0V-22A19 19 0 0 1 19-22V0Z" fill="#6B4526"/><path d="M0-54l1.9 0c1.5-3 5 0 0 4.5c-5-4.5-1.5-7.5 0-4.5Z" fill="#FFF3D4"/></g>`;
      const bottle = `<g transform="translate(13 52) scale(.92)"><path d="M4 48V56L12 64" fill="none" stroke="#A58A5C" stroke-width="3" stroke-linecap="round"/><rect x="-5" y="4" width="18" height="44" rx="6" fill="#E3F1F6" stroke="#8FA9B3" stroke-width="1.4"/><path d="M-4 22H12V42Q12 47 7 47H1Q-4 47-4 42Z" fill="#9CCBE0"/><path d="M-1 12V36" stroke="#FFF" stroke-width="2" stroke-linecap="round"/><rect x="-3" width="14" height="7" rx="2" fill="${RED}"/></g>`;

      // The track: a plank with an orange groove as far as the wheel has been.
      const done = Math.max(s.from, s.maxed ? s.to : x);
      let grain = "";
      for (let gx = 18; gx < W - 14; gx += 46) grain += `M${gx} 139.5h${14 + ((gx * 7) % 13)}`;
      const track = `<rect x="6" y="${FLOOR}" width="${W - 12}" height="8" rx="4" fill="#DDBB82" stroke="${INK}" stroke-width="1.8"/><path d="${grain}" stroke="#B9935A" stroke-width="1.1" stroke-linecap="round"/><path d="M12 ${FLOOR + 3}H${f(done)}" stroke="${INK}" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/><path d="M12 ${FLOOR + 3}H${f(done)}" stroke="${ORANGE}" stroke-width="3.6" stroke-linecap="round"/>`;

      const bowls = s.tiers.map((q, i) => {
        const c = q.reached ? ORANGE : "#FFF6DF", ink = q.reached ? INK : "#7A5A34", bit = q.reached ? 1 : 0;
        const wait = q.next ? Math.sin(t * 0.004) * 1.2 : 0;
        let crumbs = "";
        if (q.age >= 0 && q.age < 900) for (let j = 0; j < 7; j++) {
          const z = q.age / 900;
          crumbs += `<circle cx="${f(9 + (k.rnd(j, i) - 0.3) * 44 * z)}" cy="${f(-34 - 26 * z * k.rnd(j, 5) + 44 * z * z)}" r="${f(1 + 1.3 * k.rnd(j, 7))}" fill="${j % 2 ? "#D9812A" : "#F6C680"}"/>`;
        }
        return `<g transform="translate(${f(q.x)} 141)"><g transform="translate(0 ${f(-24 + wait)}) scale(${((q.last ? 1.08 : 1) * q.pop).toFixed(3)}) rotate(${f(q.reached ? 6 : 0)})"><path d="${BISCUIT[bit]}" fill="${c}" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/><path d="M-9.5-4A10.3 10.3 0 0 1-1-10.2" fill="none" stroke="#FFF" stroke-opacity=".7" stroke-width="1.7" stroke-linecap="round"/><g transform="translate(-.4 .4) scale(${q.truck ? 0.74 : 0.8})">${q.truck ? k.truck(ink, 2.3) : k.percent(ink, 2.5)}</g></g>${crumbs}
<path d="M-15-11Q0-15 15-11Z" fill="#A9713B" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/><path d="M-9-12.5l3-1M2-13.5l3 .5M8-12l2 .4" stroke="#E9C48A" stroke-width="1.6" stroke-linecap="round"/><path d="M-17-11H17L13 1Q12 3 10 3H-10Q-12 3-13 1Z" fill="${RED}" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/><path d="M-12.5-7.5L-10-.5" stroke="#FFB49E" stroke-width="1.9" stroke-linecap="round"/></g>`;
      }).join("");

      // The hamster runs a little up the front of the wheel, so a biscuit never hides its face. It breathes and looks around when it stands still.
      const run = ((wx - s.from) / 9) * Math.PI, fast = k.clamp(s.mv * 3), step = Math.sin(run) * 6, idle = Math.sin(t * 0.003);
      const hy = CY + R - 15.5 - Math.abs(Math.sin(run)) * 1.5 * fast - party, blink = (t + 700) % 3600 < 130, tilt = -13 - 6 * fast + (1 - fast) * idle * 0.8;
      const face = s.v < -0.05 ? -1 : 1; // things leave the cart: it runs back
      const eye = blink ? `<path d="M13-6H17" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>` : `<circle cx="15" cy="-6" r="2.1" fill="${INK}"/><circle cx="15.7" cy="-6.8" r=".7" fill="#FFF"/>`;
      const hamster = `<g transform="translate(${f(wx + (7 + 3 * fast) * face)} ${f(hy)}) rotate(${f(tilt * face)}) scale(${(0.98 * face).toFixed(2)} .98)"><path d="M-12 7l${f(step - 1)} 6M8 7l${f(-step + 1)} 6" stroke="#B98244" stroke-width="4.2" stroke-linecap="round"/><circle cx="-22.5" cy="-1" r="2.8" fill="${FUR}" stroke="${INK}" stroke-width="1.6"/><circle cx="1" cy="-16.5" r="4" fill="#E9B06C" stroke="${INK}" stroke-width="1.8"/>
<path d="M-22-4Q-22-18-4-18Q8-18 14-14Q24-12 24-2Q24 9 8 10H-10Q-22 9-22-4Z" fill="${FUR}" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/><path d="M-18-9Q-12-16-3-15.5" fill="none" stroke="#FFE4BE" stroke-width="2.6" stroke-linecap="round"/><path d="M-14 2Q-4 9 10 6Q4 10-8 10Q-14 8-14 2Z" fill="#FFF" fill-opacity=".8"/><circle cx="8" cy="-17" r="4.7" fill="${FUR}" stroke="${INK}" stroke-width="1.9"/><circle cx="8" cy="-17" r="2.1" fill="${PINK}"/>${eye}<circle cx="23.6" cy="-2.6" r="1.7" fill="${PINK}" stroke="${INK}"/><circle cx="12" cy="0" r="3.2" fill="${PINK}" fill-opacity=".6"/><path d="M20 1.5Q18 3.5 16 2.5" fill="none" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"/><path d="M-7 8l${f(-step)} 5.5M12 7.5l${f(step)} 5.5" stroke="${FUR}" stroke-width="4" stroke-linecap="round"/></g>`;

      // Rungs and orange marks turn; the light on the rim stays.
      let rungs = "";
      for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; rungs += `M${f(Math.cos(a) * (R - 3.5))} ${f(Math.sin(a) * (R - 3.5))}L${f(Math.cos(a) * (R + 3.5))} ${f(Math.sin(a) * (R + 3.5))}`; }
      const c = 2 * Math.PI * R, wheelBack = `<g transform="translate(${f(wx)} ${CY})"><circle r="${R}" fill="#FFF" fill-opacity=".62"/><g transform="rotate(${f(turn)})"><path d="M0-${R}V${R}M-${R} 0H${R}M-26.9-26.9L26.9 26.9M-26.9 26.9L26.9-26.9" stroke="${INK}" stroke-opacity=".28" stroke-width="2"/></g></g>`;
      const wheelRim = `<g transform="translate(${f(wx)} ${CY})">${ring(R, INK, 8.5)}${ring(R, "#FFF1D2", 5)}<g transform="rotate(${f(turn - 90)})">${ring(R, ORANGE, 5, `stroke-dasharray="${f(c / 8 - 5)} ${f(c / 8 + 5)}"`)}<path d="${rungs}" stroke="${INK}" stroke-opacity=".3" stroke-width="1.2"/></g><path d="M-31.5-21A38 38 0 0 1-14-35.3" fill="none" stroke="#FFF" stroke-width="1.8" stroke-linecap="round" stroke-opacity=".9"/><circle r="4.6" fill="${WOOD}" stroke="${INK}" stroke-width="2"/><circle r="1.3" fill="${INK}"/></g>`;
      let wind = "";
      if (s.mv > 0.12) for (let i = 0; i < 4; i++) {
        const w = 9 + 15 * s.mv * (0.6 + 0.4 * Math.sin(t * 0.012 + i * 2)), y = CY - 22 + i * 14, x0 = wx - face * (R + 9 + 4 * k.rnd(i, 2) - Math.abs(i - 1.5) * 3);
        wind += `M${f(x0)} ${y}h${f(-face * w)}`;
      }
      return `${bottle}${home}${track}<ellipse cx="${f(wx)}" cy="${FLOOR + 1}" rx="22" ry="2" fill="${INK}" fill-opacity=".25"/>
<path d="${wind}" stroke="${INK}" stroke-opacity="${f(Math.min(0.5, s.mv))}" stroke-width="2" stroke-linecap="round"/>${wheelBack}${hamster}${wheelRim}${bowls}
${k.confetti(s, s.to - 10, 72, [ORANGE, "#FFC93C", "#7FC8F8", "#F0508A", RED])}`;
    },
  });
})();
