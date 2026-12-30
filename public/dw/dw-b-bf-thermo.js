/*
  Cart layout of bf-thermo ("Lipstick"): a lipstick draws a thick glossy stroke to the
  right across the mirror. Every discount is a pair of lips on its way that turns red
  when the stroke gets there. The bullet wears down a little as it goes.
*/
(function () {
  const RED = "#E2453C", DARK = "#1F1A1C", GOLD = "#EBC47A", ID = "dwb-bf-thermo-", MID = 113;
  const STAR = "M0-7Q1-1 7 0Q1 1 0 7Q-1 1-7 0Q-1-1 0-7Z";
  const r2 = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };
  // Lips around 0,0, 60 wide, a little open. Upper and lower lip.
  const UPPER = "M-30-1C-22-6-14-16-7-16C-3-16-2-13 0-13C2-13 3-16 7-16C14-16 22-6 30-1C20-4 12-5 0-4C-12-5-20-4-30-1Z";
  const LOWER = "M-30-1C-20 3-12 5 0 5C12 5 20 3 30-1C22 10 12 18 0 18C-12 18-22 10-30-1Z";

  window.DiscountWidgets.bar.scene("bf-thermo", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&display=swap",
    look: { ink: "#1F2A18", accent: "#961B1E", paper: "#FCE3DB", font: "'Fraunces',Georgia,serif", weight: 700, italic: true, size: 19, wide: 0.52 },
    layout: (W) => ({ from: 40, to: W - 50 }),

    back(s, k) {
      const { W, H } = s, f = k.f;
      let glare = "";
      for (const [q, w] of [[0.12, 26], [0.19, 9], [0.55, 40], [0.64, 12], [0.77, 18]]) glare += `M${f(q * (W - 40) + 46)} 47h${w}l-46 92h-${w}z`;
      return `<defs><linearGradient id="${ID}wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6B3AF"/><stop offset="1" stop-color="#F8C8C1"/></linearGradient><linearGradient id="${ID}glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF3EE"/><stop offset=".5" stop-color="#FBDDD7"/><stop offset="1" stop-color="#FDEBE5"/></linearGradient><linearGradient id="${ID}frame" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7DDA6"/><stop offset=".5" stop-color="${GOLD}"/><stop offset="1" stop-color="#C99749"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#${ID}wall)"/><rect y="134" width="${W}" height="50" fill="#FCE3DB"/><path d="M0 134H${W}" stroke="#E9ABA4" stroke-width="1.500"/><ellipse cx="${W / 2}" cy="143" rx="${W / 2 - 14}" ry="3" fill="#B0605A" fill-opacity=".22"/>
<rect x="8" y="44" width="${W - 16}" height="98" rx="25" fill="url(#${ID}frame)"/><rect x="11.500" y="47.500" width="${W - 23}" height="91" rx="21.500" fill="url(#${ID}glass)"/><path d="${glare}" fill="#FFF" fill-opacity=".5"/><rect x="11.500" y="47.500" width="${W - 23}" height="91" rx="21.500" fill="none" stroke="#B9853B" stroke-opacity=".55"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x, p } = s, start = s.from - 14, end = x + 24 * k.ease((p - 0.97) / 0.03);
      const wave = (gx) => 1.5 * Math.sin(gx * 0.03) + 0.7 * Math.sin(gx * 0.08 + 1);
      let stroke = "", gloss = "", dry = "";
      if (p > 0.001) {
        const top = [], low = [], len = end - start;
        for (let gx = start; ; gx += 6) {
          const q = Math.min(gx, end), i = Math.round((q - start) / 6), at = k.clamp((q - start) / 12), out = Math.sqrt(k.clamp((end - q + 2) / 9)), h = 13 * (0.82 + 0.18 * at) * (0.5 + 0.5 * out);
          top.push([q, MID + wave(q) - h + (r2(i, 1) - 0.5) * 1.1]);
          low.push([q, MID + wave(q + 9) + h + (r2(i, 2) - 0.5) * 1.1]);
          if (gx >= end) break;
        }
        stroke = k.line(top.concat([[end + 3, MID + wave(end) + 1]], low.reverse(), [[start - 9, MID + 9], [start - 1, MID + 6.5], [start - 13, MID + 3], [start - 2, MID + 0.5], [start - 8, MID - 3], [start + 1, MID - 5], [start - 6, MID - 9]]), true);
        for (let i = 0; i < len / 23; i++) {
          const a = start + 2 + i * 23 + 12 * r2(i, 3), b = Math.min(end - 5, a + 26 + 34 * r2(i, 4)), g = MID - 10 + 6 * r2(i, 8);
          if (b > a + 3) gloss += `M${f(a)} ${f(g + wave(a))}L${f(b)} ${f(g + wave(b))}`;
          const c = start + i * 23 + 14 * r2(i, 5), d = Math.min(end - 5, c + 30 + 30 * r2(i, 6)), y = MID - 1 + 11 * r2(i, 7);
          if (d > c + 3) dry += `M${f(c)} ${f(y + wave(c))}L${f(d)} ${f(y + wave(d))}`;
        }
      }

      const gap = Math.min(80, ...s.tiers.slice(1).map((q, i) => q.x - s.tiers[i].x)), size = Math.min(q0(gap), 1.06);
      function q0(g) { return g / 60; }
      const lips = s.tiers.map((q, i) => {
        const on = q.reached, c = on ? "#B4201F" : "#A85B5B", z = size * (q.last ? 1.06 : 1) * q.pop, beat = on ? 1 + 0.02 * Math.sin(t * 0.003 + i) : 1;
        const wink = on ? Math.max(0, Math.sin(t * 0.0022 + i * 2.2)) ** 6 : 0;
        // On a phone with many discounts the lips are small, so their icon is drawn larger.
        const icon = `<g transform="translate(0 1.500) scale(${(size < 0.75 ? 1.25 : 1).toFixed(2)})"><circle r="11.500" fill="${on ? "#FFF8F2" : "#FFFDFB"}" stroke="${on ? "#8E1614" : "#D98F8C"}" stroke-width="1.300"/><g transform="scale(${q.truck ? 0.6 : 0.72})">${q.truck ? k.truck(c, 2.4) : k.percent(c, 2.6)}</g></g>`;
        return `<g transform="translate(${f(q.x)} ${MID - 1}) scale(${(z * beat).toFixed(3)})">${on ? `<path d="${UPPER}${LOWER}" fill="none" stroke="#FFF1EC" stroke-width="6" stroke-linejoin="round"/><path d="M-30-1C-20-4-12-5 0-4C12-5 20-4 30-1C20 3 12 5 0 5C-12 5-20 3-30-1Z" fill="#5A0D10"/><path d="${UPPER}" fill="url(#${ID}upper)"/><path d="${LOWER}" fill="url(#${ID}lower)"/><path d="M-13 10.500Q-6 14.500 3 14.300M9 13L12 11.600M-13-10Q-9-13-6-13" fill="none" stroke="#FFF" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/>` : `<path d="${UPPER}${LOWER}" fill="#FBE3DD" stroke="#D98F8C" stroke-width="1.500" stroke-linejoin="round"/><path d="M-30-1C-20-4-12-5 0-4C12-5 20-4 30-1C20 3 12 5 0 5C-12 5-20 3-30-1Z" fill="#E9B4AE"/>`}${icon}<path d="${STAR}" transform="translate(21-13) scale(${(1.2 * wink).toFixed(2)})" fill="#FFF"/></g>`;
      }).join("");

      let stars = "";
      for (let i = 0; i < Math.floor((W - 98) / 84) + 1; i++) {
        const z = (0.4 + 0.6 * r2(i, 9)) * (0.7 + 0.3 * Math.sin(t * 0.003 + i * 1.9)) * (s.maxed ? 1.4 : 1);
        stars += `<path d="${STAR}" fill="${["#E2453C", "#EBA84A", DARK][i % 3]}" transform="translate(${f(44 + i * 84 + 30 * r2(i, 7))} ${f(58 + 24 * r2(i, 8))}) rotate(${f(Math.sin(t * 0.001 + i) * 12)}) scale(${z.toFixed(2)})"/>`;
      }

      // The lipstick, tip on the stroke's end, upright near the right edge of the card. At the end it lifts off and stands back.
      const off = k.ease((p - 0.975) / 0.025), rub = Math.sin(x * 0.2) * Math.min(1, s.mv * 2), wear = 13 * p;
      const lx = x + 4 - 62 * off, ly = MID + wave(x) - 1 + rub * 3 - 3 * off + Math.sin(t * 0.0022) * 0.8;
      const lipstick = `<ellipse cx="${f(lx + 7)}" cy="${f(ly + 5 + 8 * off)}" rx="14" ry="4" fill="#7A2B2B" fill-opacity="${f(0.22 - 0.14 * off)}"/><g transform="translate(${f(lx)} ${f(ly)}) rotate(${f(k.lerp(-146, -166, Math.max(off, k.ease((x - W + 110) / 60))) + rub * 3 + s.v * 4)}) scale(.56)">
<g transform="translate(-110 ${f(1 - wear)})"><path d="M80 72V27Q80 18 87 12.500L103 1.500Q110-2.500 113.500 4Q116 10 116 22V72Z" fill="${RED}"/><path d="M105 .6Q110-2.500 113.500 4Q116 10 116 22V72H106V20Q106 8 105 .6Z" fill="#B8302C"/><path d="M86 25Q91 15.500 101 10" fill="none" stroke="#F9D9A0" stroke-width="2.600" stroke-linecap="round"/><path d="M86.500 36V60" stroke="#FFF" stroke-opacity=".4" stroke-width="3" stroke-linecap="round"/></g>
<g transform="translate(-110 ${f(-62 - wear)})"><path d="M75 134V106Q98 113 121 106V134Z" fill="${GOLD}"/><path d="M111 109.200Q117 107.800 121 106V134H111Z" fill="#D2A257"/><path d="M82 112V129" stroke="#FFF3D6" stroke-width="2.600" stroke-linecap="round"/><path d="M75 106Q98 113 121 106" fill="none" stroke="${DARK}" stroke-width="1.900" stroke-linecap="round"/><path d="M67 189V129Q98 138 129 129V189Q98 197 67 189Z" fill="#A9683E"/><path d="M117 132Q124 130.800 129 129V189Q123 191 117 192.200Z" fill="#8A4F2E"/><path d="M67 129Q98 138 129 129M68 135.500Q98 144 128 135.500" fill="none" stroke="${DARK}" stroke-width="1.700" stroke-linecap="round"/><path d="M121 146V166M121 171V183" stroke="${GOLD}" stroke-width="1.700" stroke-linecap="round"/><path d="M74 145V181" stroke="#C98A5C" stroke-width="2.400" stroke-linecap="round"/></g></g>`;
      return `<defs><linearGradient id="${ID}ink" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9534A"/><stop offset=".3" stop-color="#DE3F3A"/><stop offset="1" stop-color="#CB3031"/></linearGradient><linearGradient id="${ID}upper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9322F"/><stop offset="1" stop-color="#A31A1D"/></linearGradient><linearGradient id="${ID}lower" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C42526"/><stop offset=".5" stop-color="#E5473F"/><stop offset="1" stop-color="#B32022"/></linearGradient></defs>
${s.nobg ? `<rect x="6" y="${MID - 24}" width="${W - 12}" height="48" rx="24" fill="#FDEBE6"/>` : ""}${stars}<path d="M${start} ${MID}H${f(s.to)}" stroke="#E7A9A3" stroke-width="2.200" stroke-linecap="round" stroke-dasharray=".1 8"/>
${stroke ? `<path d="${stroke}" fill="#7A2B2B" fill-opacity=".13" transform="translate(.5 1.500)"/><path d="${stroke}" fill="url(#${ID}ink)"/><path d="${dry}" fill="none" stroke="#9C1B20" stroke-opacity=".38" stroke-width="1.300" stroke-linecap="round"/><path d="${gloss}" fill="none" stroke="#FFF" stroke-opacity=".42" stroke-width="1.700" stroke-linecap="round"/>` : ""}
${lips}${lipstick}${k.confetti(s, s.to - 6, 74, [RED, "#F4B1AD", "#F6C61E", "#FFF", GOLD])}`;
    },
  });
})();
