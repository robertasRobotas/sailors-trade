/*
  Cart layout of hg-tomato ("Ripen the tomatoes"): a tomato vine climbs out of its
  pot and along a cane. A ladybug walks along it to the right, and where it has been
  the fruit is big and red. Every discount is a beef tomato of its own.
*/
(function () {
  const RED = "#A82A14", LINE = "#3A2A22", DARK = "#2E5A2B", CANE = 77, ID = "dwb-hg-tomato-";
  const r2 = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };
  const LEAF = "M0 0C4-6 8-3 10-7C13-4 16-8 19-5C22-6 25-2 28 0C25 2 22 6 19 5C16 8 13 4 10 7C8 3 4 6 0 0Z";
  const DEFS = `<defs>${["#6CA653", "#4F8C42", "#5E9B4A"].map((c, i) => `<g id="${ID}l${i}"><path d="${LEAF}" fill="${c}" stroke="${DARK}" stroke-width="1.100" stroke-linejoin="round"/><path d="M1 0H25M9 0l3-4M9 0l3 4M17 0l3-3.400M17 0l3 3.400" fill="none" stroke="${DARK}" stroke-opacity=".55" stroke-width=".7" stroke-linecap="round"/></g>`).join("")}${[0, 1].map((big) => [0, 1].map((ripe) => `<g id="${ID}t${big}${ripe}"><path d="M5.200-3.300A6.300 5.800 0 0 1-4.600 4A6.600 6 0 0 0 5.200-3.300Z" fill="${ripe ? "#7E1512" : DARK}" fill-opacity=".24"/><ellipse rx="6.300" ry="5.800" fill="none" stroke="${LINE}" stroke-width="${big ? 0.37 : 0.85}"/><path d="M-4.300-.9Q-4-3.400-1.900-4.100" fill="none" stroke="#FFF" stroke-opacity=".85" stroke-width="1.100" stroke-linecap="round"/><path d="M0-5.500Q-2-6.800-4.200-5.200Q-2.200-5-1.500-3.300Q-.4-4.200 0-3Q.5-4.200 1.500-3.300Q2.200-5 4.200-5.200Q2-6.800 0-5.500V-7.600" fill="#4F8C42" stroke="${DARK}" stroke-width=".6" stroke-linejoin="round" stroke-linecap="round"/></g>`).join("")).join("")}<path id="${ID}f" d="M0-5L1.500-1.800L5-1.500L2.400 1L3.200 4.600L0 2.700L-3.200 4.600L-2.400 1L-5-1.500L-1.500-1.800Z" fill="#F4D03F" stroke="#B8901C" stroke-width=".7" stroke-linejoin="round"/></defs>`;
  // l0..l2: leaves; t<big><ripe>: everything of a tomato but its colour; f: a flower.
  // From unripe green over yellow and orange to red, and the shade of each.
  const RIPE = [[141, 178, 85], [226, 200, 74], [238, 138, 58], [222, 58, 40]];
  const ripe = (q, by = 1) => {
    const v = Math.max(0, Math.min(1, q)) * 3, i = Math.min(2, Math.floor(v)), w = v - i;
    return `rgb(${RIPE[i].map((c, j) => Math.round((c + (RIPE[i + 1][j] - c) * w) * by)).join(",")})`;
  };

  window.DiscountWidgets.bar.scene("hg-tomato", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&display=swap",
    look: { ink: "#1F2A18", accent: RED, paper: "#F6E3BF", font: "'Fraunces',Georgia,serif", weight: 700, italic: true, size: 19, wide: 0.52 },
    layout: (W) => ({ from: 62, to: W - 46 }),

    back(s, k) {
      const { W, H } = s, f = k.f;
      let fence = "", shade = "";
      for (let i = 0; i < W / 23 + 1; i++) {
        const x = i * 23 - 6, y = 98 + (r2(i, 3) - 0.5) * 5;
        fence += `M${x} 143V${f(y + 8)}L${x + 7.5} ${f(y)}L${x + 15} ${f(y + 8)}V143Z`;
        shade += `M${x + 11.5} 143V${f(y + 4.5)}L${x + 15} ${f(y + 8)}V143Z`;
      }
      return `<defs><linearGradient id="${ID}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE1E6"/><stop offset=".6" stop-color="#FBF0CB"/></linearGradient><linearGradient id="${ID}wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F1D6A6"/><stop offset="1" stop-color="#F7E5C2"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#${ID}sky)"/><circle cx="${f(W * 0.86)}" cy="62" r="24" fill="#FFF3B8" opacity=".6"/><circle cx="${f(W * 0.86)}" cy="62" r="15" fill="#FFE27A"/>
<path d="M${f(W * 0.3)} 60q2-9 11-8q6-9 16-5q10-1 11 7q9 0 9 6Z" fill="#FFF" opacity=".75"/>
<path d="M0 112C${f(W * 0.2)} 78 ${f(W * 0.36)} 84 ${f(W * 0.52)} 98C${f(W * 0.68)} 78 ${f(W * 0.86)} 76 ${W} 96V143H0Z" fill="#CFE3AE"/><path d="M0 116C${f(W * 0.22)} 96 ${f(W * 0.45)} 102 ${f(W * 0.6)} 110C${f(W * 0.76)} 98 ${f(W * 0.9)} 100 ${W} 106V143H0Z" fill="#B4D38F"/>
<path d="M0 110H${W}V115H0ZM0 128H${W}V133H0Z" fill="#EADFC4"/><path d="${fence}" fill="#FFFBEF"/><path d="${shade}" fill="#EADFC4"/>
<rect y="141" width="${W}" height="43" fill="url(#${ID}wood)"/><path d="M0 141.700H${W}" stroke="#FBEBCB" stroke-width="1.800"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x } = s, front = s.p <= 0 ? s.from - 30 : x, stop = s.to + 26;
      const sway = (i) => Math.sin(t * 0.0016 + i * 1.3) * (2.2 + 3 * s.mv);
      const ripeAt = (gx) => k.clamp((front - gx + 30) / 52);
      // Height of the vine at x: it winds around the cane.
      const vy = (gx) => CANE + 1 + 3.2 * Math.sin(gx * 0.085);
      const use = (id, gx, y, a, z) => `<use href="#${ID}${id}" transform="translate(${f(gx)} ${f(y)}) rotate(${f(a)}) scale(${z.toFixed(2)})"/>`;

      let vine = `M31 118Q28 100 34 90Q40 80 52 ${f(vy(52))}`;
      for (let gx = 58; gx <= stop; gx += 7) vine += `L${gx} ${f(vy(gx))}`;
      let leaves = "", low = "", fruit = "";
      const n = Math.floor((stop - 40) / 12.5);
      for (let i = 0; i <= n; i++) {
        const gx = 40 + i * 12.5 + 4 * r2(i, 1), up = i % 2, grown = k.ease(ripeAt(gx - 26));
        const z = (0.42 + 0.42 * grown) * (0.85 + 0.35 * r2(i, 2)), a = (up ? -62 : 58) + 50 * (r2(i, 3) - 0.5) + sway(i) * 0.8;
        if (up) leaves += use("l" + (i % 3), gx, vy(gx), a, z);
        else low += use("l" + (i % 3), gx, vy(gx), a, z);
      }
      const tomato = (gx, y, r, q, i, icon, pop = 1) => {
        const y0 = vy(gx);
        return `<g transform="rotate(${f(sway(i) * 0.55)} ${f(gx)} ${f(y0)})"><path d="M${f(gx)} ${f(y0)}Q${f(gx + 3)} ${f((y0 + y) / 2)} ${f(gx)} ${f(y - r)}" fill="none" stroke="#3E7A36" stroke-width="${r > 11 ? 2.2 : 1.5}" stroke-linecap="round"/><g transform="translate(${f(gx)} ${f(y)}) scale(${((r / 6) * pop).toFixed(3)})"><ellipse rx="6.300" ry="5.800" fill="${ripe(q)}"/><use href="#${ID}t${r > 11 ? 1 : 0}${q > 0.6 ? 1 : 0}"/>${icon || ""}</g></g>`;
      };
      const m = Math.floor((stop - 52) / 17);
      for (let i = 0; i < m; i++) {
        const gx = 60 + i * 17 + 5 * r2(i, 5);
        if (gx > stop - 6 || s.tiers.some((q) => Math.abs(q.x - gx) < 23)) continue; // room for the beef tomatoes
        const q = ripeAt(gx), r = (6.6 + 2.6 * r2(i, 6)) * (0.62 + 0.38 * k.ease(q * 1.3)), y = CANE + 17 + 25 * r2(i * 3 + 1, 7);
        fruit += tomato(gx, y, r, q, i);
        if (q < 0.5 && i % 2) fruit += use("f", gx + 6, vy(gx) - 5, 20 * i, 0.95 * (1 - q * 2)); // still in blossom there
      }
      const gap = Math.min(80, ...s.tiers.slice(1).map((q, i) => q.x - s.tiers[i].x));
      const beef = s.tiers.map((q, i) => {
        const g = q.reached ? k.clamp(0.45 + q.age / 700) : 0.42 * k.clamp((front - q.x + 60) / 60), c = q.reached ? "#FFF" : "#24431F";
        return tomato(q.x, CANE + 37, Math.min(q.last ? 20 : 18, gap * 0.42) * (q.reached ? 1 : 0.92), g, i + 7, `<g transform="translate(0 .7) scale(${q.truck ? 0.27 : 0.33})">${q.truck ? k.truck(c, 2.5) : k.percent(c, 2.9)}</g>`, q.pop);
      }).join("");

      // The ladybug, from the side. Its feet go with the way it has walked.
      const step = x * 0.55, hop = s.top && s.burst.age < 1500 ? Math.abs(Math.sin(s.burst.age / 240)) * 7 * (1 - s.burst.age / 1500) : 0;
      const legs = [-8, -1, 6].map((a, i) => `M${a}-5L${f(a + 1 + 3 * Math.sin(step + i * 2.1))} ${f(-0.6 - 1.6 * Math.max(0, Math.cos(step + i * 2.1)))}`).join("");
      const by = vy(x) - 2.5 - hop + Math.abs(Math.sin(step)) * -0.8 * Math.min(1, s.mv * 3), nod = Math.sin(t * 0.003) * 4;
      const bug = `<g transform="translate(${f(x)} ${f(by)}) rotate(${f(Math.cos(x * 0.085) * 8)}) scale(${s.v < -0.02 ? -1.22 : 1.22} 1.22)"><path d="${legs}" fill="none" stroke="#22201C" stroke-width="2" stroke-linecap="round"/><g transform="rotate(${f(nod)} 9-8)"><path d="M14-13Q16-19 20-19M12-14Q12-20 15-22" fill="none" stroke="#22201C" stroke-width="1.200" stroke-linecap="round"/><circle cx="20.500" cy="-19" r="1.300" fill="#22201C"/><circle cx="15.500" cy="-22" r="1.300" fill="#22201C"/><circle cx="12" cy="-8.500" r="6" fill="#22201C"/><circle cx="14.300" cy="-9.800" r="1.900" fill="#FFF"/><circle cx="14.900" cy="-9.600" r=".9" fill="#22201C"/></g><path d="M-14-3.500C-15-15-8-20 0-20C7-20 11-13 11-4Q-1-1.500-14-3.500Z" fill="#E0402E" stroke="#22201C" stroke-width="1.300" stroke-linejoin="round"/><path d="M-14-3.500Q-13-7-11-7Q0-4 11-7V-4Q-1-1.500-14-3.500Z" fill="#7E1512" fill-opacity=".35"/><path d="M-1-20Q3-12 1-3" fill="none" stroke="#22201C" stroke-width="1.200"/><circle cx="-7" cy="-13" r="2.500" fill="#22201C"/><circle cx="-4.500" cy="-6.500" r="2" fill="#22201C"/><circle cx="5.500" cy="-14" r="2.200" fill="#22201C"/><circle cx="6.500" cy="-7" r="1.800" fill="#22201C"/><path d="M-10.500-12Q-8.500-17-4-18" fill="none" stroke="#FFF" stroke-opacity=".7" stroke-width="1.500" stroke-linecap="round"/></g>`;

      const POT = `<ellipse cx="31" cy="143" rx="24" ry="2.600" fill="#7A4A1E" fill-opacity=".28"/><path d="M13 118H49L45 140Q44.600 142.500 42 142.500H20Q17.400 142.500 17 140Z" fill="#B9522F" stroke="${LINE}" stroke-width="1"/><path d="M40 119L37.500 142H42Q44.600 142.500 45 140L49 118Z" fill="#7E3219" fill-opacity=".35"/><path d="M17.500 122L20 138" stroke="#E59A70" stroke-width="2" stroke-linecap="round"/><rect x="10" y="111" width="42" height="8" rx="2" fill="#C9603A" stroke="${LINE}"/><path d="M13 113.500H40" stroke="#EBA27B" stroke-width="1.500" stroke-linecap="round"/>`;
      const stake = (gx) => `<path d="M${gx} 143V${CANE - 9}" stroke="#8E6A2E" stroke-width="4.400" stroke-linecap="round"/><path d="M${gx - 0.8} 141V${CANE - 8}" stroke="#D8B870" stroke-width="1.700" stroke-linecap="round"/>`;
      return `${DEFS}${s.nobg ? `<path d="M2 143H${W - 2}" stroke="#D9B47C" stroke-width="2" stroke-linecap="round"/>` : ""}${stake(W - 15)}${stake(52)}
<path d="M42 ${CANE}H${W - 6}" stroke="#A87F3E" stroke-width="4" stroke-linecap="round"/><path d="M43 ${CANE - 0.9}H${W - 7}" stroke="#E4C98A" stroke-width="1.300" stroke-linecap="round"/>
${low}<path d="${vine}" fill="none" stroke="${DARK}" stroke-width="4.600" stroke-linecap="round" stroke-linejoin="round"/><path d="${vine}" fill="none" stroke="#6CA653" stroke-width="2.700" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M${W - 18} ${CANE - 4}l6 8m0-8l-6 8M49 ${CANE - 4}l6 8" stroke="#F1E7CD" stroke-width="1.500" stroke-linecap="round"/>${fruit}${leaves}${beef}${POT}${bug}${k.confetti(s, s.to - 4, 66, ["#E0402E", "#F4D03F", "#6CA653", "#EE8A3A", "#FFFBEF"])}`;
    },
  });
})();
