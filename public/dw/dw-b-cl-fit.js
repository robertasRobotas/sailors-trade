/*
  Cart layout of cl-fit ("The perfect fit"): in a small shoe shop the high heel
  glides to the right, past a shoe box for every discount, to the foot the woman
  on the stool holds out. At the last discount it slides on.
*/
(function () {
  const INK = "#1A1A1A", GOLD = "#B58E62", ID = "dwb-cl-fit-";
  // Her size, and the top of her platform: smaller where the heading is as wide as the card.
  const fitIn = (W) => (W < 600 ? { Z: 0.55, FLOOR: 132 } : { Z: 0.62, FLOOR: 130 });
  const STAR = "M0-6Q.7-.7 6 0Q.7.7 0 6Q-.7.7-6 0Q-.7-.7 0-6Z";
  // The drawing of the floating widget. There she looks to the right; here the
  // whole group is mirrored, so the heel comes to her from the left.
  const BACK = `<path d="M-15.6 -8.4 L-14.7 0 L-12.7 0 L-9.8 -7.3 C-11.5 -6.8 -13.6 -7 -15.6 -8.4 Z" fill="url(#${ID}Gold)" stroke="#1A1A1A" stroke-width="0.4" stroke-linejoin="round"/><path d="M6 -7.6 C2 -5.6 -4.5 -5.8 -8.5 -8.6 C-4 -9.3 2 -8.8 6 -7.6 Z" fill="#EBD3B8" stroke="#1A1A1A" stroke-width="0.35" stroke-linejoin="round"/>`;
  const FRONT = `<path d="M-15 -15.5 C-16.3 -12.5 -16.2 -10 -15.6 -8.2 C-13.5 -7 -11.5 -7 -10 -7.4 C-6 -6 -2 -1.6 3 -1.3 L15.2 -1.3 C17.4 -1.3 18.2 -2 17.2 -2.9 C13.5 -5 10 -6.8 6 -7.6 C2 -5.6 -4.5 -5.8 -8.5 -8.6 C-11.5 -10.6 -13 -13.6 -15 -15.5 Z" fill="url(#${ID}Shoe)" stroke="#1A1A1A" stroke-width="0.45" stroke-linejoin="round"/><path d="M-10 -6.9 C-6 -5.4 -2 -0.8 3 -0.5 L15.6 -0.5" fill="none" stroke="url(#${ID}Gold)" stroke-width="0.9" stroke-linecap="round"/><path d="M-14.6 -13.4 C-15.3 -11.6 -15.2 -10 -14.8 -8.8 M9.5 -4.8 Q13 -3.6 15.8 -2.6" fill="none" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="0.6" stroke-linecap="round"/><path d="M8 -6.2 L5 -8.6 L5.4 -4.6 Z M8 -6.2 L11 -8.2 L10.4 -4.4 Z" fill="url(#${ID}Gold)" stroke="#1A1A1A" stroke-width="0.3" stroke-linejoin="round"/><circle cx="8" cy="-6.2" r="0.8" fill="#8F6B2E"/>`;
  const BEHIND = `<path d="M12 110 L5 166 M48 110 L54 166" stroke="#B87F42" stroke-width="4.6" stroke-linecap="round"/><path d="M9 142 L51 142" stroke="#B87F42" stroke-width="2.8"/><path d="M12 110 L5 166 M48 110 L54 166" stroke="#E0B173" stroke-width="1.8" stroke-linecap="round"/>
<path d="M77 119 C75 129 69 134.5 67.8 141 C67.8 142.6 68.6 144.4 69.6 146 L61.4 146 C61.6 144 61.8 142.6 61.7 141 C61.6 133 64.4 126 65.6 116 Z" fill="#DDB596"/>
<g transform="translate(76 166) scale(1.1)">${BACK}<path d="M-13 -22.6 C-12.9 -18 -14.8 -15 -14.8 -12 C-14.8 -9 -12.5 -8.2 -10 -7.8 C-6 -6.4 -2 -2.1 3 -1.8 L13.5 -1.8 C16 -1.8 16.5 -3.1 15 -3.9 C12 -5.3 9 -6.7 6 -8.4 C1 -11.2 -4.6 -15.4 -7.6 -21.6 Z" fill="#DDB596"/>${FRONT}</g>
<path d="M56 98 L82 94 C86 98 85 106 79.4 123.6 L63.4 119.4 C65 112 63 108 56 106 Z" fill="#2A1F23"/>
<rect x="2" y="106" width="58" height="7.5" rx="3.7" fill="#D9A35F" stroke="#9A672F" stroke-width="0.8"/><path d="M7 108.3 L54 108.3" stroke="#F3D2A0" stroke-width="1.3" stroke-linecap="round"/>`;
  const TORSO = `<path d="M29.5 24 L38.5 27 C38 32 38.6 36 41 39 L26 41 C29 36 30 31 29.5 24 Z" fill="#E2B999"/>
<path d="M28 37 C21 39 17 47 17 57 C17 68 21 77 18 92 L46 92 C45 84 42 78 42.6 72 C43.2 67 46.4 63 46.4 57 C46.4 49 43 40 38.6 37 C35 39.4 31 39.4 28 37 Z" fill="#F1E7D8" stroke="#BFAE95" stroke-width="0.8" stroke-linejoin="round"/>
<path d="M27.6 37 C31 39.8 35.6 39.8 39 37" fill="none" stroke="#BFAE95" stroke-width="1.8" stroke-linecap="round"/>`;
  const ARM = `<path d="M22.6 97 C25.6 97 27.4 99.4 28.6 101.6 C30.6 103 33.4 103.6 34.6 105 C34 106.4 30 106.6 26.6 106.2 C23 105.6 21.4 101 20.4 97.6 Z" fill="#EFCDB2"/>
<path d="M29.6 47 C25.6 56 22.4 65 22 73 C21.6 81 22 90 22.8 97.6" fill="none" stroke="#BFAE95" stroke-width="9.6" stroke-linejoin="round"/><path d="M29.8 46 C25.6 56 22.4 65 22 73 C21.6 81 22 90 22.8 97" fill="none" stroke="#FAF3E8" stroke-width="8.2" stroke-linecap="butt" stroke-linejoin="round"/><circle cx="29.6" cy="46" r="4.3" fill="#FAF3E8"/>`;
  const HEAD = `<circle cx="39.5" cy="13" r="6" fill="#3A251B"/>
<path d="M46 13 C47 7.5 53 4.8 58 7 C61.4 8.6 62.4 11.6 62.4 14 C62.6 15.6 64.6 17.6 64.4 18.6 C64.2 19.4 63 19.4 62.8 19.8 C63.2 20.8 63 21.4 62.4 21.8 C62.8 22.6 62.4 23 62 23.6 C62 26 60 27.2 57 26.6 C52 27.6 46 24 46 13 Z" fill="#EFCDB2"/>
<path d="M61.6 12.4 C59 11.6 57 9.8 56 8.8 C55 13 53 16 51.6 21 C48.6 24.6 45 23.6 43.4 20 C41 13 44 5 51.6 3.4 C57.6 2.4 62 6 61.6 12.4 Z" fill="#4A3024"/>
<path d="M45.6 9 C48 6 52 5 55.6 5.6" fill="none" stroke="#8A6049" stroke-width="1.1" stroke-linecap="round"/>
<path d="M58.6 16 C59.6 16.8 60.8 16.8 61.6 16.2" fill="none" stroke="#3A251B" stroke-width="0.9" stroke-linecap="round"/><path d="M60.6 21.8 L62.6 21.6" stroke="#B4473F" stroke-width="1.1" stroke-linecap="round"/><circle cx="52.4" cy="20.6" r="1.1" fill="#D9B877" stroke="#8F6B2E" stroke-width="0.4"/>
`;
  const DEFS = `<defs><linearGradient id="${ID}Shoe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7A5240"/><stop offset=".5" stop-color="#4A3024"/><stop offset="1" stop-color="#26160F"/></linearGradient><linearGradient id="${ID}Gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6E3A8"/><stop offset=".5" stop-color="#C9A25A"/><stop offset="1" stop-color="#8F6B2E"/></linearGradient><linearGradient id="${ID}Tr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A3A3F"/><stop offset="1" stop-color="#2E2327"/></linearGradient><radialGradient id="${ID}Glow"><stop offset="0" stop-color="#F9E2A0" stop-opacity=".95"/><stop offset="1" stop-color="#F9E2A0" stop-opacity="0"/></radialGradient></defs>`;

  const ez = (v) => { const c = Math.max(0, Math.min(1, v)); return c * c * (3 - 2 * c); };
  // Height of the heel, `rem` px before the foot: a calm wave that ends at the foot.
  const lift = (rem) => -(24 + 5 * Math.sin(rem * 0.026)) * ez((rem - 6) / 70);

  window.DiscountWidgets.bar.scene("cl-fit", {
    fonts: "https://fonts.googleapis.com/css2?family=Jost:wght@600&display=swap",
    look: { ink: INK, accent: "#7A4E1E", paper: "#DCE6DA", font: "'Jost','Century Gothic',system-ui,sans-serif", weight: 600, size: 18.5, wide: 0.54 },
    layout: (W) => ({ from: 38, to: W - 6 - 148 * fitIn(W).Z }),

    // The shop: a sage wall with lit niches full of shoes and boxes, and a pale floor.
    back(s, k) {
      const { W, H } = s, f = k.f, PUMP = "M-9-9C-10-5-9.5-3-8.5 0H-7.5L-6-4C-2-3.5 0 0 4 0H10C11-1 10-2 8-2.6C3-4-4-5-9-9Z";
      const shoes = ["#C98E7E", "#A9B9A8", "#CDA66B"], crates = [["#E6CDB9", "#D8B79F"], ["#CBD7C8", "#B4C5B3"], ["#EBD9B4", "#DBC38F"]];
      let o = "";
      const n = Math.max(1, Math.floor((W - 120) / 138)), step = (W - 120) / n;
      for (let i = 0; i < n; i++) {
        const cx = 8 + step * (i + 0.5);
        o += `<path d="M${f(cx - 42)} 126V72Q${f(cx - 42)} 47 ${f(cx)} 47T${f(cx + 42)} 72V126Z" fill="#F1F3E9" stroke="#B9C8BB" stroke-width="1.2"/><path d="M${f(cx - 41)} 76H${f(cx + 41)}M${f(cx - 41)} 103H${f(cx + 41)}" stroke="#D3BC9A" stroke-width="2.2"/>`;
        for (let j = 0; j < 3; j++) {
          const x = cx - 26 + j * 26, [c, lid] = crates[(i + j) % 3], h = [9, 6, 12][(i * 2 + j) % 3];
          o += `<path transform="translate(${f(x)} 75) scale(.9)" d="${PUMP}" fill="${shoes[(i + j) % 3]}" opacity=".75"/><rect x="${f(x - 9)}" y="${102 - h}" width="18" height="${h}" fill="${c}"/><rect x="${f(x - 10)}" y="${102 - h}" width="20" height="3.5" rx="1" fill="${lid}"/>`;
        }
      }
      return `<defs><linearGradient id="${ID}wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D3DFD5"/><stop offset="1" stop-color="#E6ECE1"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${ID}wall)"/>${o}<rect y="121" width="${W}" height="6" fill="#F4F5EC"/><rect y="127" width="${W}" height="57" fill="#EFDDC5"/><path d="M0 127H${W}" stroke="#CBAE88" stroke-width="1.2"/>`;
    },

    draw(s, k) {
      const { f, clamp } = k, { W, t, x } = s, { Z, FLOOR } = fitIn(W);
      const rem = (s.to - x) / Z, fit = 1 - ez(rem / 24), age = s.burst ? s.burst.age : 1e9;
      const KX = 80, KY = 99, q = (a, b) => `${f(KX + a)} ${f(KY + b)}`;
      const kick = Math.sin(t * 0.0025) * 2.5 * ez(1 - rem / 2);
      // Her foot points down to let the heel on, then relaxes (as on the card).
      const ptS = 9 * ez(rem / 13), ptF = ptS * (1 - ez((rem - 17) / 20));
      const legAt = (p) => `rotate(${f(-12 - p * 0.5)} 92 106)`, footAt = (p) => `translate(139.3 146) rotate(-22) scale(1.1) rotate(${f(kick + 12 + p)} -9.5 -20)`;
      const FP = (a, b) => {
        const r = ((kick + 12 + ptF) * Math.PI) / 180, c = (-22 * Math.PI) / 180, dx = a + 9.5, dy = b + 20;
        const x1 = 1.1 * (dx * Math.cos(r) - dy * Math.sin(r) - 9.5), y1 = 1.1 * (dx * Math.sin(r) + dy * Math.cos(r) - 20);
        return `${f(139.3 + x1 * Math.cos(c) - y1 * Math.sin(c))} ${f(146 + x1 * Math.sin(c) + y1 * Math.cos(c))} `;
      };
      const legD = "M99.6 103.6 C108 108.6 " + FP(-13.2, -26.8) + FP(-8, -21.6) + "C" + FP(-4.2, -17.8) + FP(0, -12) + FP(6, -8.4) + "C" + FP(9, -6.7) + FP(12, -5.3) + FP(15, -3.9) + "C" + FP(16.5, -3.1) + FP(16, -1.8) + FP(13.5, -1.8) + "L" + FP(3, -1.8) + "C" + FP(-2, -2.1) + FP(-6, -6.2) + FP(-10, -7.7) + "C" + FP(-12.6, -8.4) + FP(-14.9, -9.4) + FP(-15, -12) + "C" + FP(-15.1, -14.8) + FP(-15.4, -16.4) + FP(-17.4, -18.8) + "C" + FP(-22, -23.6) + "103 126 88 113 Z";
      const thighD = "M18 86 L45.4 86 C52 86 " + q(-14, -10.5) + " " + q(-3, -10.5) + " C" + q(4, -10.4) + " " + q(9, -6.5) + " " + q(13, -2.5) + " L" + q(22.3, 5.2) + " L" + q(12, 19.6) + " L" + q(-5, 9.6) + " C" + q(-14, 8) + " 52 107 44 107 L22 107 C10 107 11 95 18 86 Z";
      const p = { legTf: legAt(ptF), footTf: footAt(ptF), legD, thighD, thighH: `M46 91.5 C54 91 ${q(-16, -6)} ${q(-5, -5.5)}` };
      // On its way the heel is nearer to us, so larger; it reaches its real size at the foot.
      const big = 1 + 1.15 * ez((rem - 12) / 95), air = ez((rem - 14) / 30), bob = Math.sin(t * 0.0019) * 2 * air, tilt = (Math.sin(t * 0.0019 - 0.9) * 2.5 - s.v * 9) * air + 26 * ez((rem - 24) / 50);
      const fly = `translate(${rem.toFixed(2)} ${((lift(rem * Z) + bob) / Z).toFixed(2)}) ${legAt(ptS)} ${footAt(ptS)} rotate(${(-20 * ez(rem / 14) + tilt).toFixed(2)} 15 -2.5) translate(1 -8) scale(${big.toFixed(3)}) translate(-1 8)`;
      const her = `<g transform="translate(${W - 6} ${FLOOR}) scale(${-Z} ${Z}) translate(0 -166)">`;
      
      // A golden trail behind the heel.
      let trail = "", stars = "";
      for (let a = s.from - 12; a <= x - 26; a += 7) { const g = s.to - a; trail += `${trail ? "L" : "M"}${f(a)} ${f(FLOOR - 25 + lift(g))}`; }
      const star = (sx, sy, r, o, c = "#C9A25A") => { stars += `<path d="${STAR}" transform="translate(${f(sx)} ${f(sy)}) scale(${r.toFixed(2)})" fill="${c}" fill-opacity="${o.toFixed(2)}"/>`; };
      for (let i = 0; i < 5; i++) {
        const a = x - 30 - i * 13, w = 0.5 + 0.5 * Math.sin(t * 0.004 + i * 2.1);
        if (a > s.from - 12) star(a, (FLOOR - 25) + lift(s.to - a) + (i % 2 ? 9 : -9) * (0.6 + 0.4 * w), (0.75 - i * 0.09) * (0.7 + 0.4 * w), 0.5 + 0.5 * w);
      }
      if (s.maxed) [[-22, 96, 1], [17, 88, 0.7], [-13, 82, 0.6]].forEach(([dx, y, z], i) => { const w = 0.5 + 0.5 * Math.sin(t * 0.004 + i * 2); star(s.to + dx, y, z * (0.8 + 0.4 * w), 0.6 + 0.4 * w); });

      // Shoe boxes on the runner: shut, and open with tissue paper once reached. The
      // last one is lower and has none, or it would hide the foot.
      const gap = Math.min(...s.tiers.map((o, i) => (i ? o.x - s.tiers[i - 1].x : 99))), small = Math.min(1, gap / 40);
      const boxes = s.tiers.map((o, i) => {
        const w = 17 * small, open = o.reached ? k.out3(clamp(o.age / 500)) : 0, body = o.reached ? "#8A5C2C" : "#FBF3E6", side = o.reached ? "#6E4720" : "#E9D8C0", lid = o.reached ? "#C79A5E" : "#F3E4CF", line = o.reached ? "#4E3115" : "#A98457", ink = o.reached ? "#FFF" : "#7A5A34";
        const tissue = open > 0.05 && !o.last ? `<path d="M${f(-w + 2)} -15Q${f(-w * 0.8)} ${f(-15 - 8 * open)} ${f(-w * 0.4)} ${f(-16 - 3 * open)}Q${f(-w * 0.1)} ${f(-15 - 10 * open)} ${f(w * 0.3)} ${f(-16 - 4 * open)}Q${f(w * 0.7)} ${f(-15 - 8 * open)} ${f(w - 2)} -15Z" fill="#FFF7EA" stroke="#D9BE98" stroke-width=".8" stroke-linejoin="round"/>` : "";
        // The lid stands behind the open box, leaning to the left.
        const cover = `<g transform="translate(${f(-w * 0.95 * open)} ${f(-15 + 3 * open)}) rotate(${f(-62 * open)})"><rect x="${f(-w - 1.5)}" y="-5" width="${f(2 * w + 3)}" height="6" rx="1.2" fill="${lid}" stroke="${line}" stroke-width="1"/><path d="M${f(-w + 1)} -3.3H${f(w - 5)}" stroke="#FFF" stroke-opacity=".65" stroke-width="1.1" stroke-linecap="round"/></g>`;
        return `<g transform="translate(${f(o.x)} 142) scale(${((o.last ? 0.88 : 1) * (1 + (o.pop - 1) * 0.6)).toFixed(3)})"><ellipse rx="${f(w + 5)}" ry="2.4" fill="#4A2E14" fill-opacity=".25"/>${open > 0.02 ? cover + tissue : ""}<rect x="${f(-w)}" y="-16" width="${f(2 * w)}" height="16" rx="1.2" fill="${body}" stroke="${line}" stroke-width="1.1"/><path d="M${f(w - 5)} -15.5H${f(w - 0.5)}V-.5H${f(w - 5)}Z" fill="${side}" fill-opacity=".8"/>${open > 0.02 ? "" : cover}<g transform="translate(${f(-1.5 * small)} ${o.reached ? -8 : -6.8}) scale(${o.truck ? 0.55 : 0.6})">${o.truck ? k.truck(ink, 2.4) : k.percent(ink, 2.7)}</g></g>`;
      }).join("");

      const ph = 142 - FLOOR, left = W - 78, runner = `<rect x="8" y="138" width="${W - 16}" height="5.5" rx="2.7" fill="#A9BDAA"/><path d="M12 140.7H${W - 12}" stroke="#F1F3E9" stroke-width="1" stroke-dasharray="4 3"/>
<path d="M${left} ${FLOOR + 1}H${W - 6}V143H${left}Z" fill="#E2C9A6"/><path d="M${left} ${FLOOR + 5}H${W - 6}V${FLOOR + ph / 2 + 1}H${left}Z" fill="#CFB088" fill-opacity=".5"/><rect x="${left - 3}" y="${FLOOR - 1}" width="${W - left}" height="4" rx="2" fill="#FBF3E6" stroke="#C6A880" stroke-width=".9"/>`;
      const glow = `<ellipse cx="${s.to}" cy="114" rx="34" ry="26" fill="url(#${ID}Glow)" opacity="${(fit * (0.85 + 0.15 * Math.sin(t * 0.003))).toFixed(2)}"/>`;
      const nod = f(8 + 5 * s.p + Math.sin(t * 0.0016));
      if (age < 900) for (let j = 0; j < 9; j++) { const a = (j / 9) * 6.28 + 0.3, r = 18 + 24 * k.out3(age / 900); star(x + Math.cos(a) * r, (FLOOR - 25) + lift(s.to - x) + Math.sin(a) * r * 0.8, 1.1 * (1 - age / 900) + 0.2, 1 - age / 900); }
      return `${DEFS}${runner}${glow}<path d="${trail}" fill="none" stroke="#C9A25A" stroke-width="2.2" stroke-linecap="round" stroke-dasharray=".1 7"/>${boxes}
<ellipse cx="${f(x)}" cy="138.5" rx="${f(9 + 6 * (big - 1))}" ry="1.8" fill="#4A2E14" fill-opacity=".2"/>
${her}${BEHIND}<g transform="${fly}">${BACK}</g><g transform="${p.legTf}"><path d="${p.legD}" fill="#EFCDB2"/><g transform="${p.footTf}"><path d="M14.2 -3.8 C15.4 -3.6 16 -2.9 15.8 -2.4 C15 -2.5 14.4 -3 14.2 -3.8 Z" fill="#9E2F3A"/></g></g>${TORSO}<path d="${p.thighD}" fill="url(#${ID}Tr)"/><path d="${p.thighH}" fill="none" stroke="#FFFFFF" stroke-opacity="0.14" stroke-width="2.2" stroke-linecap="round"/>${ARM}<g transform="translate(34 29.5) rotate(${nod}) scale(1.1) translate(-51 -25.5)">${HEAD}</g><g transform="${fly}">${FRONT}</g></g>
${stars}${k.confetti(s, s.to, 74, [GOLD, INK, "#FFFFFF", "#E8D3A8", "#F0508A", "#4A8CFF"])}`;
    },
  });
})();
