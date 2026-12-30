/*
  Cart layout of gn-balloon ("Hot air balloon"): the balloon flies to the right
  over the hills, past a pennant for every discount. The land slides by below.
*/
(function () {
  const RED = "#D9452E", BLUE = "#3E6FA3", GOLD = "#F2C14E", CREAM = "#FBEFD8";
  const CLOUD = "M-14 4C-19 4-19-3-13-3C-13-9-4-10-2-5C1-9 9-8 9-3C15-4 16 4 11 4Z";
  const GROUND = 136;

  // The balloon, built once. 0,0 is the middle of the envelope, the basket ends at y 57.
  const BALLOON = (() => {
    const w = (y) => (y < -1 ? 28 * Math.sqrt(Math.max(0, 1 - ((y + 1) / 27) ** 2)) : 7 + 21 * Math.cos((((y + 1) / 37) * Math.PI) / 2));
    const n = (v) => v.toFixed(1), path = (pts) => pts.map((p) => `${n(p[0])} ${n(p[1])}`).join("L");
    const ys = [];
    for (let y = -28; y <= 36; y += 4) ys.push(y);
    const edge = (q) => ys.map((y) => [q * w(y), y]);
    const strip = (a, b) => `M${path(edge(a))}L${path(edge(b).reverse())}Z`;
    const row = (y0, sag) => Array.from({ length: 17 }, (_, i) => { const q = -1 + i / 8, y = y0 + sag * (1 - q * q); return [q * w(y), y]; });
    const band = (a, b, sag, c) => `<path d="M${path(row(a, sag))}L${path(row(b, sag).reverse())}Z" fill="${c}"/>`;
    const cuts = [-1, -0.809, -0.309, 0.309, 0.809, 1];
    return [RED, CREAM, "#E2533A", CREAM, "#C93D28"].map((c, i) => `<path d="${strip(cuts[i], cuts[i + 1])}" fill="${c}"/>`).join("") +
      band(-28, -21.5, 2, BLUE) + band(-4, 5, 5, BLUE) + band(5, 7.6, 5, GOLD) + band(29, 36, 1.6, BLUE) +
      `<path d="${strip(0.45, 1)}" fill="#5A2A1A" fill-opacity=".15"/><path d="${strip(-0.86, -0.58)}" fill="#FFF" fill-opacity=".28"/><path d="${strip(-1, 1)}" fill="none" stroke="#8E3B2C" stroke-opacity=".6" stroke-width=".9"/>
<path d="M-7 36L-6 47M7 36L6 47M-2.6 36V47M2.6 36V47" fill="none" stroke="#7A5A3A" stroke-width=".8"/><path d="M-7 47H7L6 56.6Q0 58.4-6 56.6Z" fill="#C08A4E"/><path d="M-6.6 50.2H6.6M-6.3 53.6H6.3M-3.2 47L-2.8 57.4M0 47V57.8M3.2 47L2.8 57.4" fill="none" stroke="#8A5A2B" stroke-opacity=".75" stroke-width=".7"/><path d="M-7.6 47H7.6" stroke="#7A4A22" stroke-width="2" stroke-linecap="round"/>`;
  })();

  // A strip of hills across W, moved left by `shift`; heights from two sines.
  function hills(W, shift, y, a, b, len, k) {
    let d = `M-10 140V${k.f(y)}`;
    for (let x = -10; x <= W + 20; x += 14) {
      const u = (x + shift) / len;
      d += `L${x} ${k.f(y - a * Math.sin(u) - b * Math.sin(u * 2.3 + 1.7))}`;
    }
    return `${d}V140Z`;
  }

  window.DiscountWidgets.bar.scene("gn-balloon", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&display=swap",
    look: { ink: "#1F2A18", accent: "#A32D1A", paper: "#E4EFE9", font: "'Fraunces',Georgia,serif", weight: 700, italic: true, size: 19, wide: 0.52 },
    layout: (W) => ({ from: 44, to: W - 48 }),

    back(s, k) {
      return `<defs><linearGradient id="dwb-gn-balloon-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A6D0EE"/><stop offset=".55" stop-color="#DDEEF3"/><stop offset=".8" stop-color="#FBEBCB"/></linearGradient></defs>
<rect width="${s.W}" height="${s.H}" fill="url(#dwb-gn-balloon-sky)"/><circle cx="${s.W - 34}" cy="56" r="11" fill="#FBE3A0"/><circle cx="${s.W - 34}" cy="56" r="17" fill="#FBE3A0" fill-opacity=".35"/>
<rect y="140" width="${s.W}" height="44" fill="#DEE7AC"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x, p } = s;
      const drift = p * 70;
      let sky = "";
      for (let i = 0; i < Math.ceil(W / 110); i++) {
        const span = W + 60, cx = ((i * 113 + 60 * k.rnd(i, 1) - drift * 0.5 - t * 0.0022 * (1 + k.rnd(i, 2))) % span + span) % span - 30;
        sky += `<path transform="translate(${f(cx)} ${f(54 + 38 * k.rnd(i, 3))}) scale(${(0.65 + 0.5 * k.rnd(i, 4)).toFixed(2)})" d="${CLOUD}" fill="${s.nobg ? "#C5DAF1" : "#FFF"}" fill-opacity=".9"/>`;
      }
      let trees = "";
      const step = 58;
      for (let i = -1; i < W / step + 3; i++) {
        const j = i + Math.floor((drift * 0.9) / step), tx = j * step + 26 * k.rnd(j, 5) - drift * 0.9, h = 10 + 7 * k.rnd(j, 6);
        trees += `M${f(tx)} 133l4 ${f(-h)}l4 ${f(h)}zM${f(tx + 7)} 134l3.4 ${f(-h * 0.75)}l3.4 ${f(h * 0.75)}z`;
      }
      const flags = s.tiers.map((q) => {
        const h = q.last ? 34 : 27, wave = Math.sin(t * 0.004 + q.x) * 1.6, up = q.reached ? k.back(k.clamp(q.age / 420)) : 0.62;
        const y = GROUND - 7 - (h - 9) * up, c = q.reached ? RED : "#FFFDF4", ink = q.reached ? "#FFF" : "#6B7C62";
        return `<g transform="translate(${f(q.x)} 0)"><ellipse cy="${GROUND + 1}" rx="7" ry="2" fill="#3F5A2A" fill-opacity=".25"/><path d="M0 ${GROUND + 1}V${GROUND - h - 4}" stroke="#7A5A3A" stroke-width="2" stroke-linecap="round"/><circle cy="${GROUND - h - 5}" r="2.2" fill="${GOLD}"/><g transform="translate(0 ${f(y)}) scale(${q.pop.toFixed(3)})"><path d="M1 -9Q9 ${f(-11 + wave)} 23 ${f(-8 + wave)}L19 ${f(-1 + wave)}L23 ${f(6 + wave)}Q9 ${f(3 + wave)} 1 5Z" fill="${c}" stroke="#7A3A28" stroke-opacity=".55" stroke-width=".9" stroke-linejoin="round"/><g transform="translate(10 ${f(-2.4 + wave * 0.6)}) scale(${q.truck ? 0.55 : 0.62})">${q.truck ? k.truck(ink, 2.4) : k.percent(ink, 2.5)}</g></g></g>`;
      }).join("");
      // It lifts off at the start, sinks a little at the end, and leans into the wind.
      const air = k.ease(p / 0.09) * (1 - 0.35 * k.ease((p - 0.93) / 0.07));
      const by = GROUND - 1 - 20 * air - 6 * Math.sin(p * Math.PI) * air + Math.sin(t * 0.0021) * 1.8 * air;
      const lean = s.v * 9 + Math.sin(t * 0.0013) * 2 * air, flame = 5 + 3 * Math.abs(Math.sin(t * 0.02) * Math.sin(t * 0.0037)) + s.mv * 4;
      const size = 0.79 * (s.top && s.burst.age < 560 ? 1 + 0.09 * Math.sin((Math.PI * s.burst.age) / 560) : 1);
      return `${sky}
<path d="${hills(W, drift * 0.35 + 40, 120, 9, 6, 46, k)}" fill="#A7B6C8" fill-opacity=".7"/>
<path d="${hills(W, drift * 0.8, 127, 7, 3, 70, k)}" fill="#7FAE7A"/><path d="${trees}" fill="#3F6B57"/>
<path d="M-4 ${GROUND - 2}Q${f(W * 0.3)} ${GROUND - 6} ${f(W * 0.55)} ${GROUND - 2}T${W + 4} ${GROUND - 3}V${s.nobg ? 143 : 146}Q${f(W * 0.6)} ${s.nobg ? 141 : 150} ${f(W * 0.35)} ${s.nobg ? 143 : 145}T-4 ${s.nobg ? 142 : 147}Z" fill="#A9BF63"/>
<path d="M${s.from} ${GROUND + 1}H${f(x)}" stroke="${RED}" stroke-width="3" stroke-linecap="round" stroke-dasharray=".1 7"/>
<ellipse cx="${f(x)}" cy="${GROUND + 1}" rx="${f(12 - 4 * air)}" ry="2.4" fill="#3F5A2A" fill-opacity=".28"/>
${flags}
<g transform="translate(${f(x)} ${f(by)}) rotate(${f(lean)}) scale(${size.toFixed(3)}) translate(0 -57)">${BALLOON}<path d="M0 ${f(46 - flame * 1.5)}Q3 43 0 46Q-3 43 0 ${f(46 - flame * 1.5)}Z" fill="#F2A22E" stroke="#FBE08A" stroke-width=".6"/></g>
${k.confetti(s, x, 70, [RED, BLUE, GOLD, "#7FAE7A", "#F4A46A", CREAM])}`;
    },
  });
})();
