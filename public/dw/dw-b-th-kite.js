/*
  Cart layout of th-kite ("Fly a kite"): the kite flies to the right on a string that
  gets longer and longer, held by the small figure on the hill. Every discount is a
  toy windmill that starts to spin when the kite gets there.
*/
(function () {
  const NAVY = "#2B3446", ACC = "#D9533A", GOLD = "#F2B134", GROUND = 140;
  const STAR = "M0-7Q1-1 7 0Q1 1 0 7Q-1 1-7 0Q-1-1 0-7Z";
  const CLOUD = "M-26 0Q-24-8-14-7Q-10-15 0-11Q8-17 15-9Q25-10 26 0Z";
  // The kite of the floating widget, 0,0 where the string is tied.
  const KITE = `<path d="M0-21L15-4H0Z" fill="#F08A6B"/><path d="M0-21L-15-4H0Z" fill="#E8654A"/><path d="M-15-4L0 23V-4Z" fill="#C94F38"/><path d="M15-4L0 23V-4Z" fill="#F4A98B"/><path d="M0-21V23M-15-4Q0-8 15-4M0-21L15-4L0 23L-15-4Z" fill="none" stroke="${NAVY}" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><g fill="#FFF" fill-opacity=".75"><circle cx="7" cy="-9" r="1.3"/><circle cx="4" cy="-13" r="1"/><circle cx="9.5" cy="-5.8" r="1"/></g><path d="M-9 0H-3M-7 5H-3M-5 10H-2.5" stroke="#F4A98B" stroke-width="1.4" stroke-linecap="round"/>`;
  // One sail of a windmill and its folded half.
  const SAILS = (a, b, line) => [0, 90, 180, 270].map((r, i) => `<g transform="rotate(${r})"><path d="M0 0V-17Q8-17.5 12-11Q7-4 0 0Z" fill="${i % 2 ? a : b}" stroke="${line}" stroke-width="1" stroke-linejoin="round"/><path d="M0 0V-17Q5-12 4-3.5Z" fill="${NAVY}" fill-opacity=".16"/></g>`).join("");
  const STILL = SAILS("#FFFDF4", "#EFE9D8", "#8E99A3"), SPIN = [["#E8654A", "#F4A98B"], [GOLD, "#E8654A"], ["#7FB0BF", GOLD]].map(([a, b]) => SAILS(a, b, NAVY));

  window.DiscountWidgets.bar.scene("th-kite", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&display=swap",
    look: { ink: "#1F2A18", accent: "#9C2F1B", paper: "#E9E2C6", font: "'Fraunces',Georgia,serif", weight: 700, italic: true, size: 19, wide: 0.52 },
    layout: (W) => ({ from: 78, to: W - 46 }),

    back(s, k) {
      const { W, H } = s, f = k.f;
      return `<defs><linearGradient id="dwb-th-kite-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BCD8E0"/><stop offset=".75" stop-color="#FBEAC8"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#dwb-th-kite-sky)"/><circle cx="${f(W * 0.76)}" cy="100" r="40" fill="#FFF3D0" fill-opacity=".8"/><circle cx="${f(W * 0.76)}" cy="100" r="25" fill="#FFF8E2"/>
<path d="M0 116Q${f(W * 0.14)} 98 ${f(W * 0.3)} 114Q${f(W * 0.48)} 94 ${f(W * 0.66)} 112Q${f(W * 0.84)} 96 ${W} 106V150H0Z" fill="#A9B7BE" fill-opacity=".7"/><rect y="142" width="${W}" height="42" fill="#E3DDBE"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x, p } = s;
      let sky = "";
      for (let i = 0; i < Math.ceil(W / 120); i++) {
        const span = W + 80, cx = ((i * 127 + 50 * k.rnd(i, 1) - p * 50 + t * 0.002) % span + span) % span - 40;
        sky += `<path transform="translate(${f(cx)} ${f(60 + 36 * k.rnd(i, 3))}) scale(${(0.55 + 0.4 * k.rnd(i, 4)).toFixed(2)})" d="${CLOUD}" fill="${s.nobg ? "#D3E3EA" : "#FFF"}" fill-opacity=".8"/>`;
      }
      for (let i = 0; i < 3; i++) {
        const bx = W * (0.3 + 0.27 * i) + Math.sin(t * 0.0004 + i * 2) * 12, w = 3 + 1.5 * Math.sin(t * 0.007 + i * 2);
        sky += `<path d="M${f(bx - 6)} ${f(56 + 13 * i - w)}Q${f(bx - 3)} ${f(53 + 13 * i - w * 0.5)} ${f(bx)} ${56 + 13 * i}Q${f(bx + 3)} ${f(53 + 13 * i - w * 0.5)} ${f(bx + 6)} ${f(56 + 13 * i - w)}" fill="none" stroke="${NAVY}" stroke-opacity=".7" stroke-width="1.3" stroke-linecap="round"/>`;
      }
      // Grass that leans with the wind.
      let grass = "";
      for (let gx = 58; gx < W; gx += 7) {
        const h = 4 + 5 * k.rnd(gx, 1), l = 2 + 2 * Math.sin(t * 0.002 + gx * 0.05) + s.mv * 2;
        grass += `M${gx} 140l${f(l)} ${f(-h)}l${f(2.6 - l)} ${f(h)}z`;
      }

      // The kite: takes off at the hand, then up and along. Its tail waves behind it.
      const age = s.top ? s.burst.age : 1e9, rise = k.ease(p / 0.16);
      const kx = x + Math.sin(t * 0.0013) * 2.5, ky = 88 - 15 * rise - 3 * Math.sin(p * 11) + Math.sin(t * 0.0021) * 2;
      const loop = age < 900 ? 360 * k.ease(age / 900) : 0, rot = 26 + Math.sin(t * 0.0017) * 5 + s.v * 12, r = (rot * Math.PI) / 180, z = 1.2;
      const bx = kx - Math.sin(r) * 23 * z, by = ky + Math.cos(r) * 23 * z, len = k.lerp(30, 58, rise);
      const tail = (u) => [bx - u * len, by + u * (9 - 6 * s.mv) - 7 * Math.sin(u * 3.1) + Math.sin(u * 7 - t * 0.0052) * 6 * u];
      const line = [];
      for (let i = 0; i <= 14; i++) line.push(tail(i / 14));
      const bows = [0.3, 0.62, 0.95].map((u, i) => {
        const a = tail(u), b = tail(u + 0.04), turn = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI + 90;
        return `<path d="M0 0L-6.5-3.8Q-5 0-6.5 3.8ZM0 0L6.5-3.8Q5 0 6.5 3.8Z" fill="${[NAVY, "#E08A3C", "#7FA9B5"][i]}" transform="translate(${f(a[0])} ${f(a[1])}) rotate(${f(turn + Math.sin(t * 0.005 + i) * 12)})"/>`;
      }).join("");
      const kite = `<path d="${k.smooth(line)}" fill="none" stroke="${NAVY}" stroke-width="1.4" stroke-linecap="round"/>${bows}<g transform="translate(${f(kx)} ${f(ky)}) rotate(${f(rot + loop)}) scale(${z})">${KITE}</g>`;

      // The figure leans back when the kite pulls.
      const pull = 4 + 5 * s.mv + Math.sin(t * 0.0017) * 1.5, hand = [42 - pull * 0.4, 97 + Math.sin(t * 0.0021) * 1.2], scarf = Math.sin(t * 0.006) * 2;
      const cheer = s.maxed ? 1 : 0, other = cheer ? `M21 108Q14 103 ${f(12 + Math.sin(t * 0.008) * 2)} 94` : "M21 108Q16 113 18 120";
      const figure = `<g transform="rotate(${f(-pull)} 24 130)"><path d="M22 118L18 133M26 118L31 133" stroke="${NAVY}" stroke-width="4.2" stroke-linecap="round"/><path d="${other}" fill="none" stroke="#E8654A" stroke-width="3.6" stroke-linecap="round"/><path d="M18.5 107Q24 103.5 29.5 107L29 122H19Z" fill="#E8654A" stroke="${NAVY}" stroke-width="1" stroke-linejoin="round"/><circle cx="24.5" cy="97" r="6.5" fill="#F3C9A5" stroke="${NAVY}" stroke-width="1"/><path d="M17.5 97Q17 89.5 24.5 89.5Q31 90 31.5 94.5L34.5 95.5Q28 97 17.5 97Z" fill="${NAVY}"/><circle cx="28.5" cy="98.5" r=".9" fill="${NAVY}"/><path d="M19 104.5H30" stroke="${GOLD}" stroke-width="3.4" stroke-linecap="round"/><path d="M19 104.5Q12 ${f(103 + scarf)} 6 ${f(106 - scarf)}" fill="none" stroke="${GOLD}" stroke-width="3" stroke-linecap="round"/></g><path d="M27 108Q34 108 ${f(hand[0])} ${f(hand[1])}" fill="none" stroke="#E8654A" stroke-width="3.6" stroke-linecap="round"/><circle cx="${f(hand[0])}" cy="${f(hand[1])}" r="2.4" fill="#F3C9A5" stroke="${NAVY}" stroke-width=".9"/>`;
      const sag = 4 + 10 * rise * (1 - s.mv * 0.6), string = `<path d="M${f(hand[0])} ${f(hand[1])}Q${f((hand[0] + kx) / 2)} ${f((hand[1] + ky) / 2 + sag)} ${f(kx)} ${f(ky)}" fill="none" stroke="${NAVY}" stroke-width="1.3" stroke-linecap="round"/>`;

      const tight = Math.min(1, ...s.tiers.map((q, i) => (i ? (q.x - s.tiers[i - 1].x) / 33 : 1))); // smaller where six share a phone
      const mills = s.tiers.map((q, i) => {
        const a = q.reached ? (t * 0.13 + i * 40) % 360 : 45 + Math.sin(t * 0.0012 + i) * 4, ink = q.reached ? NAVY : "#5D6875";
        return `<path d="M${f(q.x)} 112V${GROUND + 1}" stroke="${q.reached ? "#A8502F" : "#8E99A3"}" stroke-width="2.6" stroke-linecap="round"/><g transform="translate(${f(q.x)} 113) scale(${((q.last ? 1.18 : 1.05) * tight * q.pop).toFixed(3)})"><g transform="rotate(${f(a)})">${q.reached ? SPIN[i % 3] : STILL}</g><circle r="9.2" fill="${q.reached ? "#FFF8E2" : "#FFFDF4"}" stroke="${q.reached ? NAVY : "#8E99A3"}" stroke-width="1.3"/><g transform="scale(${q.truck ? 0.56 : 0.64})">${q.truck ? k.truck(ink, 2.4) : k.percent(ink, 2.6)}</g></g>`;
      }).join("");
      const stars = !s.maxed ? "" : Array.from({ length: Math.round(W / 60) }, (_, i) => `<path d="${STAR}" fill="${[GOLD, "#E8654A", NAVY][i % 3]}" transform="translate(${f(60 + i * 60 * ((W - 150) / W) + 14 * k.rnd(i, 7))} ${f(50 + 16 * k.rnd(i, 8))}) scale(${((0.4 + 0.4 * k.rnd(i, 9)) * (0.75 + 0.3 * Math.sin(t * 0.003 + i * 1.9))).toFixed(2)})"/>`).join("");
      return `${sky}<path d="M0 126Q${f(W * 0.2)} 130 ${f(W * 0.42)} 128T${W} 122V144H0Z" fill="#8FA08F"/><path d="${grass}" fill="#76897A"/>
<path d="M0 130Q26 128 52 134Q${f(W * 0.35)} 142 ${f(W * 0.6)} 139T${W} 137V${s.nobg ? 143 : 146}H0Z" fill="#76897A"/>${stars}${string}${mills}${figure}${kite}
${k.confetti(s, s.to - 8, 76, ["#E8654A", NAVY, "#A9C4CC", GOLD, "#F4A98B"])}`;
    },
  });
})();
