/*
  Cart layout of iw-rope ("Tightrope walker"): the stick figure walks the sagging
  rope over the roofs to the red flag. A lantern hangs on the rope for every
  discount and lights up when it gets there; bunting drops down behind it.
*/
(function () {
  const BLK = "#141414", RED = "#D8382A", CREAM = "#FBF4E4", GOLD = "#F6B92B";
  const ID = "dwb-iw-rope-", END = 103, SIZE = 1.28, STRIDE = 6.8;
  const CLOUD = "M0 0C-10 0-12-12 0-13C2-24 20-25 24-15C34-20 44-10 38 0Z";

  // A trestle that holds the rope at (0, END).
  const POST = `<path d="M0 ${END + 1}L-9 143M0 ${END + 1}L9 143M-6 128H6M-3.5 116H3.5" fill="none" stroke="#7A4A2A" stroke-width="3" stroke-linecap="round"/><path d="M-9 ${END}H9" stroke="#5A331C" stroke-width="4" stroke-linecap="round"/>`;

  // Where a foot is, for `u` steps walked: on the rope it stays where it was put
  // (so it goes back under the body at walking speed), then it swings forward.
  function foot(u) {
    const q = ((u % 2) + 2) % 2;
    if (q < 1) return [STRIDE * (1 - 2 * q), 0];
    const e = (q - 1) * (q - 1) * (3 - 2 * (q - 1));
    return [STRIDE * (2 * e - 1), -4.5 * Math.sin((q - 1) * Math.PI)];
  }

  window.DiscountWidgets.bar.scene("iw-rope", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700&display=swap",
    look: { ink: "#23243A", accent: "#A3200F", nobgAccent: "#C22F1E", paper: "#DCEEF2", font: "'Fraunces',Georgia,serif", weight: 700, size: 18.5 },
    layout: (W) => ({ from: 46, to: W - 54 }),

    back(s, k) {
      const { W, H } = s, f = k.f;
      // Two rows of roofs, far below.
      const roofs = (y, seed, wide, lift) => {
        let d = `M-4 ${H}V${y}`, wx = -4;
        for (let i = 0; wx < W + 4; i++) {
          const w = wide * (0.7 + 0.8 * k.rnd(i, seed)), h = y - lift * k.rnd(i, seed + 1);
          d += k.rnd(i, seed + 2) > 0.6 ? `V${f(h)}L${f(wx + w / 2)} ${f(h - 9)}L${f(wx + w)} ${f(h)}` : `V${f(h)}h${f(w * 0.6)}v-4h4v4H${f(wx + w)}`;
          wx += w;
        }
        return `${d}V${H}Z`;
      };
      let panes = "";
      for (let i = 0; i < W / 26; i++) panes += `M${f(i * 26 + 14 * k.rnd(i, 7))} ${f(133 + 4 * k.rnd(i, 8))}h3v4h-3z`;
      return `<defs><linearGradient id="${ID}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9D5EF"/><stop offset=".5" stop-color="#DCEEF2"/><stop offset=".78" stop-color="#FCE9C9"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${ID}sky)"/><circle cx="${f(W * 0.76)}" cy="82" r="30" fill="#FFF3CF" fill-opacity=".45"/><circle cx="${f(W * 0.76)}" cy="82" r="18" fill="#FFF3CF"/>
<path d="${roofs(119, 11, 34, 14)}" fill="#BCD4E3"/><path d="${roofs(134, 21, 46, 9)}" fill="#A9C6D8"/><path d="${panes}" fill="#FCE9C9"/><rect y="142" width="${W}" height="${H - 142}" fill="#CFE1EA"/><path d="M0 142.5H${W}" stroke="#8FB2C8" stroke-width="2"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x } = s, x0 = 14, x1 = W - 14;
      // The rope is pulled down where the walker stands.
      const low = END + 2 + 7 * Math.sin(Math.PI * k.clamp((x - x0) / (x1 - x0)));
      const ry = (q) => (q <= x ? k.lerp(END, low, (q - x0) / (x - x0)) : k.lerp(low, END, (q - x) / (x1 - x)));
      let clouds = "";
      for (let i = 0; i < W / 150; i++) {
        const span = W + 80, cx = ((i * 163 + 70 * k.rnd(i, 1) - t * 0.003 - s.p * 24) % span + span) % span - 50;
        clouds += `<path transform="translate(${f(cx)} ${f(66 + 26 * k.rnd(i, 3))}) scale(${(0.5 + 0.35 * k.rnd(i, 4)).toFixed(2)})" d="${CLOUD}"/>`;
      }
      // Bunting on the part that is done; each flag drops when he has gone past.
      let flags = "";
      const inks = [RED, CREAM, GOLD, "#3E6FA3"];
      for (let i = 0, bx = x0 + 12; bx < x1 - 8; bx += 13, i++) {
        const g = s.p > 0 ? k.back(k.clamp((x - 9 - bx) / 16)) : 0;
        if (g <= 0 || s.tiers.some((q) => Math.abs(q.x - bx) < 17)) continue;
        flags += `<path d="M-4.5 0H4.5L${f(Math.sin(t * 0.003 + bx) * 1.5)} 11Z" fill="${inks[i % 4]}" stroke="${BLK}" stroke-opacity=".35" stroke-width=".7" transform="translate(${bx} ${f(ry(bx))}) scale(1 ${g.toFixed(2)})"/>`;
      }
      const lamps = s.tiers.map((q, i) => {
        const y = ry(q.x), r = q.last ? 13 : 12, near = Math.max(0, 1 - Math.abs(x - q.x) / 40);
        const swing = Math.sin(t * 0.0016 + i * 1.3) * (2.5 + 3 * near) + s.v * 5 * near, c = q.reached ? "#FFF" : "#23243A";
        return `<g transform="translate(${f(q.x)} ${f(y)}) rotate(${f(swing)})"><path d="M0 0V6" stroke="${BLK}" stroke-width="1.5"/><g transform="translate(0 5) scale(${(1 + (q.pop - 1) * 0.4).toFixed(3)})">${q.reached ? `<circle cy="${r + 1}" r="${r + 7}" fill="${GOLD}" fill-opacity=".34"/>` : ""}<ellipse cy="${r + 1}" rx="${r + 1.5}" ry="${r}" fill="${q.reached ? RED : "#FFFDF4"}" stroke="${q.reached ? "#7E1512" : "#5B6478"}" stroke-width="1.2"/><path d="M-5 ${f(r * 0.13 + 1)}Q-${r - 1} ${r + 1}-5 ${f(r * 1.87 + 1)}M5 ${f(r * 0.13 + 1)}Q${r - 1} ${r + 1} 5 ${f(r * 1.87 + 1)}" fill="none" stroke="${q.reached ? "#7E1512" : "#5B6478"}" stroke-opacity=".35"/><path d="M-5 1.5H5M-5 ${2 * r + 0.5}H5" stroke="${q.reached ? GOLD : "#5B6478"}" stroke-width="2.8" stroke-linecap="round"/><g transform="translate(0 ${r + 1}) scale(${q.truck ? 0.76 : 0.88})">${q.truck ? k.truck(c, 2.3) : k.percent(c, 2.6)}</g></g></g>`;
      }).join("");

      // The walker. Steps go by distance, the wobble by time.
      const u = (x - s.from) / (2 * STRIDE * SIZE), A = foot(u + 0.5), B = foot(u + 1.5), glad = s.maxed ? 1 : 0;
      const limb = ([fx, fy]) => { const L = Math.hypot(fx, fy + 19), out = Math.sqrt(Math.max(0, 9.9 * 9.9 - (L * L) / 4)); return `M0-19L${f(fx / 2 + (out * (fy + 19)) / L)} ${f((fy - 19) / 2 - (out * fx) / L)}L${f(fx)} ${f(fy)}l2.2 0`; };
      const wob = Math.sin(t * 0.0021) * 3 + Math.sin(t * 0.0053) * (1.2 + 3 * s.mv), hop = glad * Math.abs(Math.sin(t * 0.005)) * 4 * (s.top ? 1 : 0.4);
      const pole = glad ? Math.sin(t * 0.004) * 7 : wob * 1.7;
      const walker = `<g transform="translate(${f(x)} ${f(low - 1.5 - hop)}) rotate(${f(wob * 0.5 + s.v * 3)}) scale(${SIZE})" fill="none" stroke="${BLK}" stroke-linecap="round" stroke-linejoin="round"><path d="${limb(B)}" stroke-width="3.4" stroke="#33343C"/><path d="${limb(A)}" stroke-width="3.6"/><path d="M0-19V-32" stroke-width="6.2"/><circle cy="-40.5" r="4.7" fill="${BLK}" stroke="none"/><path d="M-3.5-37H3.5" stroke="${RED}" stroke-width="2.4"/><path d="M-3-37Q-9-${f(37 + Math.sin(t * 0.006) * 2)}-12-${f(34 + Math.sin(t * 0.006 + 1) * 2 + 3 * s.v)}" stroke="${RED}" stroke-width="2.2"/><g transform="translate(0 -26) rotate(${f(pole)})"><path d="M-2 -4L-8 0M2 -4L8 0" stroke-width="2.7"/><path d="M-29 2.5Q0-2.5 29 2.5" stroke="#5A331C" stroke-width="2"/><circle cx="-29" cy="2.5" r="1.9" fill="${RED}" stroke="none"/><circle cx="29" cy="2.5" r="1.9" fill="${RED}" stroke="none"/></g></g>`;
      const wave = (a) => Math.sin(t * 0.004 + a) * 2;
      return `<g fill="${s.nobg ? "#D3E4F3" : "#FFF"}" fill-opacity=".85">${clouds}</g>
<g transform="translate(${x0} 0)">${POST}</g><g transform="translate(${x1} 0)"><path d="M0 ${END}V46" stroke="${BLK}" stroke-width="2.2" stroke-linecap="round"/><circle cy="45" r="2.6" fill="${GOLD}"/><path d="M0 48Q-10 ${f(47 + wave(0))}-26 ${f(56 + wave(1.5))}Q-12 ${f(61 + wave(0.8))} 0 65Z" fill="${RED}"/><path d="M0 57Q-12 ${f(56 + wave(0.6))}-26 ${f(56 + wave(1.5))}Q-12 ${f(61 + wave(0.8))} 0 65Z" fill="#7E1512" fill-opacity=".3"/>${POST}</g>
<path d="M-4 ${END - 4}L${x0} ${END}M${x1} ${END}L${W + 4} ${END - 4}" stroke="${BLK}" stroke-width="1.5"/><path d="M${x} ${f(low)}L${x1} ${END}" stroke="${BLK}" stroke-width="1.7"/><path d="M${x0} ${END}L${f(x)} ${f(low)}" stroke="${BLK}" stroke-width="2.7" stroke-linecap="round"/>
${flags}${lamps}${walker}
${k.confetti(s, s.to - 6, 72, [RED, GOLD, "#23243A", "#7FC8F8", "#F0508A"])}`;
    },
  });
})();
