/*
  Cart layout of gn-coaster ("Rollercoaster"): the three-car train rides to the
  right over the white coaster and leaves the track red. Every discount is a
  pennant on top of a hill.
*/
(function () {
  const RED = "#E8503A", GOLD = "#F7D774", CREAM = "#FDF6E3", SAND = "#F6EBC8", TEAL = "#2C6F6C", DARK = "#22343A";
  const CLOUD = "M-14 4C-19 4-19-3-13-3C-13-9-4-10-2-5C1-9 9-8 9-3C15-4 16 4 11 4Z";
  const GROUND = 138, STEP = 13;
  const n1 = (v) => v.toFixed(1);

  // The track for these marks and this width: a hill under every pennant, a dip
  // (and on a long way an extra hill) between them. Kept until the marks move.
  let made = {};
  function track(s) {
    const key = `${s.W}|${s.tiers.map((t) => t.x.toFixed(1))}`;
    if (made.key === key) return made;
    const at = [[-60, 125], [s.from - 4, 125]], last = s.tiers.length - 1;
    s.tiers.forEach((t, i) => {
      const [x0, y0] = at[at.length - 1], gap = t.x - x0, y = i === last ? 90 : [93, 98, 89][i % 3];
      const parts = Math.max(1, Math.round(gap / 150));
      for (let j = 0; j < parts; j++) {
        const a = x0 + (gap * j) / parts, b = x0 + (gap * (j + 1)) / parts, top = j === parts - 1 ? y : 102 - 5 * (j % 2);
        const before = at[at.length - 1][1];
        if (i || j) at.push([(a + b) / 2, Math.min(127, Math.max(before, top) + Math.min(34, (b - a) * 0.34))]);
        at.push([b, top]);
      }
    });
    at.push([s.W + 6, 120], [s.W + 80, 120]);
    const y = (x) => {
      let i = 1;
      while (i < at.length - 1 && at[i][0] < x) i++;
      const [a, b] = [at[i - 1], at[i]], q = Math.max(0, Math.min(1, (x - a[0]) / (b[0] - a[0])));
      return a[1] + ((b[1] - a[1]) * (1 - Math.cos(Math.PI * q))) / 2;
    };
    const rail = (a, b) => {
      let d = `M${n1(a)} ${n1(y(a))}`;
      for (let x = Math.ceil((a + 1) / 5) * 5; x < b; x += 5) d += `L${x} ${n1(y(x))}`;
      return `${d}L${n1(b)} ${n1(y(b))}`;
    };
    // The white wooden frame: posts, beams and crosses.
    let posts = "", cross = "", ties = "";
    for (let x = 5; x < s.W + STEP; x += STEP) {
      const top = y(x) + 2, next = Math.max(top, y(x + STEP) + 2);
      posts += `M${x} ${n1(top)}V${GROUND + 1}`;
      for (let b = GROUND - 13; b > next; b -= 13) cross += `M${x} ${b}h${STEP}M${x} ${b}l${STEP} 13M${x + STEP} ${b}l${-STEP} 13`;
    }
    for (let x = 3; x < s.W; x += 6) ties += `M${x} ${n1(y(x) - 2.6)}v5.2`;
    made = { key, y, rail, posts, cross, ties, all: rail(-6, s.W + 6), slope: (x) => (Math.atan2(y(x + 5) - y(x - 5), 10) * 180) / Math.PI };
    return made;
  }

  // One car, wheels on 0,0, about 24 wide. Colours: body, stripe, hair, shirt.
  const CARS = [[RED, GOLD, "#3A2A22", "#62B8B3"], [GOLD, RED, "#7A3B1E", "#3F8F8B"], ["#F4A46A", CREAM, DARK, RED]];
  function car(i, up, k) {
    const { f } = k, [body, stripe, hair, shirt] = CARS[i], a = 4.5 * up;
    const nose = i ? "" : `<path d="M10-14.5C17-13 18.500-8 17.500-3.500H10Z" fill="#D23F2B"/><circle cx="14.600" cy="-8.400" r="2" fill="#FFF3C4"/>`;
    return `<path d="M-2.4-17L${f(-6.5 + a * 0.3)} ${f(-23 - a)}M3.4-17L${f(7.5 + a * 0.3)} ${f(-23 - a)}" fill="none" stroke="#F3C9A5" stroke-width="2.3" stroke-linecap="round"/><path d="M-4-12V-17Q.5-20 5-17V-12Z" fill="${shirt}"/>
<circle cx=".5" cy="-21.500" r="4.200" fill="#F3C9A5"/><path d="M-4-21.500Q-4-27 .8-26.600Q5.400-26 4.600-22.600Q2-24.400-1-24Q-2.600-23.600-4-21.500Z" fill="${hair}"/><circle cx="2.900" cy="-21.200" r=".7" fill="${DARK}"/><path d="M1.400-19.300Q2.600-18.400 3.600-19.400" fill="none" stroke="#8E3B2C" stroke-width=".8" stroke-linecap="round"/>
<path d="M-11.500-16.500Q-9-16.500-8.500-13.600H10.500V-5Q10.500-2.600 8-2.600H-9Q-11.500-2.600-11.500-5Z" fill="${body}"/>${nose}<path d="M-11.500-9.600H10.500V-6.800H-11.500Z" fill="${stripe}"/><path d="M-11.500-5.800H10.500V-5Q10.500-2.600 8-2.600H-9Q-11.500-2.600-11.500-5Z" fill="${DARK}" fill-opacity=".16"/><path d="M-7-12H9" stroke="#FFF" stroke-opacity=".5" stroke-width="1.200" stroke-linecap="round"/>
<circle cx="-6.500" cy="-2" r="2.700" fill="${DARK}"/><circle cx="6" cy="-2" r="2.700" fill="${DARK}"/><circle cx="-6.500" cy="-2" r="1" fill="${SAND}"/><circle cx="6" cy="-2" r="1" fill="${SAND}"/>`;
  }

  window.DiscountWidgets.bar.scene("gn-coaster", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&display=swap",
    look: { ink: "#1F2A18", accent: "#A52A17", paper: "#CDECE7", font: "'Fraunces',Georgia,serif", weight: 700, italic: true, size: 19, wide: 0.52 },
    layout: (W) => ({ from: W < 420 ? 70 : 82, to: W - 42 }),

    back(s, k) {
      const { W, H } = s, { f } = k, wx = W * 0.63;
      let wheel = "";
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + 0.2, x = wx + 34 * Math.cos(a), y = 96 + 34 * Math.sin(a);
        wheel += `<path d="M${f(wx)} 96L${f(x)} ${f(y)}" stroke="${SAND}" stroke-width="1.200"/><path d="M${f(x - 4)} ${f(y)}h8l-1.500 6h-5z" fill="${i % 2 ? "#F4A46A" : SAND}"/>`;
      }
      const tent = (x, z) => `<g transform="translate(${f(x)} ${GROUND}) scale(${z})"><path d="M-17 0V-14L0-30L17-14V0Z" fill="${SAND}"/><path d="M-17-14L0-30L-8-14V0H-17ZM17-14L0-30L8-14V0H17Z" fill="#F4A46A" fill-opacity=".7"/><path d="M0-30V-37L7-34.500L0-32" fill="${RED}" stroke="${RED}" stroke-width=".8"/></g>`;
      return `<defs><linearGradient id="dwb-gn-coaster-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D3EFEA"/><stop offset=".22" stop-color="#C2E8E2"/><stop offset=".75" stop-color="#7CC8C2"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#dwb-gn-coaster-sky)"/>
<g opacity=".6"><path d="M${f(wx - 16)} 140L${f(wx)} 96L${f(wx + 16)} 140" fill="none" stroke="${SAND}" stroke-width="2.200"/><circle cx="${f(wx)}" cy="96" r="34" fill="none" stroke="${SAND}" stroke-width="1.800"/>${wheel}<circle cx="${f(wx)}" cy="96" r="3.500" fill="${SAND}"/>${tent(W * 0.4, 1)}${tent(W * 0.86, 1.1)}${tent(W * 0.47, 0.75)}</g>
<path d="M-10 142C-4 122 16 122 24 132C34 124 48 128 52 142ZM${f(W * 0.3)} 142q6-18 22-9q12-8 20 9ZM${W - 70} 142C${W - 64} 124 ${W - 46} 122 ${W - 38} 132C${W - 28} 122 ${W - 6} 124 ${W + 4} 142Z" fill="${SAND}" fill-opacity=".85"/>
<rect y="142" width="${W}" height="42" fill="${SAND}"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x } = s, T = track(s), white = s.nobg ? "#8CCBC6" : CREAM;
      let clouds = "";
      for (let i = 0; i < Math.ceil(W / 150); i++) {
        const span = W + 60, cx = (i * 158 + 70 + 50 * k.rnd(i, 1) + t * 0.002) % span - 30;
        clouds += `<path transform="translate(${f(cx)} ${f(54 + 16 * k.rnd(i, 3))}) scale(${(0.7 + 0.4 * k.rnd(i, 4)).toFixed(2)})" d="${CLOUD}" fill="${s.nobg ? "#CFE9E6" : SAND}"/>`;
      }
      const flags = s.tiers.map((q, i) => {
        const y = T.y(q.x), L = q.last ? 28 : 25, h = q.last ? 10 : 9, wave = Math.sin(t * 0.004 + i * 1.7) * 1.5, top = y - 43;
        const c = q.reached ? RED : q.next ? GOLD : CREAM, ink = q.reached ? "#FFF" : q.next ? "#3A2A12" : TEAL;
        return `<path d="M${f(q.x)} ${f(y)}V${f(top)}" stroke="${s.nobg ? "#5E9A96" : CREAM}" stroke-width="2.200" stroke-linecap="round"/><circle cx="${f(q.x)}" cy="${f(top - 1)}" r="2.400" fill="${q.reached ? GOLD : RED}"/>
<g transform="translate(${f(q.x + 1)} ${f(top + h + 2)}) scale(${q.pop.toFixed(3)})"><path d="M0 ${-h}Q${f(L * 0.45)} ${f(-h + 1 + wave)} ${L} ${f(-3 + wave)}Q${L + 2.5} ${f(wave)} ${L} ${f(3 + wave)}Q${f(L * 0.45)} ${f(h - 1 + wave)} 0 ${h}Z" fill="${c}" stroke="${TEAL}" stroke-opacity=".6" stroke-width=".9" stroke-linejoin="round"/><g transform="translate(9.500 ${f(wave * 0.4)}) scale(${q.truck ? 0.56 : 0.64})">${q.truck ? k.truck(ink, 2.5) : k.percent(ink, 2.7)}</g></g>`;
      }).join("");
      // The cars hang on each other along the track, so step back car by car.
      const spots = [x];
      for (let i = 1; i < 3; i++) {
        let cx = spots[i - 1];
        for (let j = 0; j < 5; j++) cx -= 5 * Math.cos((T.slope(cx) * Math.PI) / 180);
        spots.push(cx);
      }
      const size = s.top && s.burst.age < 560 ? 1 + 0.12 * Math.sin((Math.PI * s.burst.age) / 560) : 1;
      const train = spots.map((cx, i) => {
        const a = T.slope(cx), up = k.clamp(0.25 + a / 60 + s.mv * 0.5 + (s.maxed ? 0.5 : 0)) + 0.18 * Math.sin(t * 0.007 + i * 1.9);
        return `<g transform="translate(${f(cx)} ${f(T.y(cx) - 1.5 - s.mv * Math.abs(Math.sin(t * 0.03 + i)))}) rotate(${f(a)}) scale(${size.toFixed(3)})">${i < 2 ? `<path d="M-11-4H-16" stroke="${DARK}" stroke-width="1.800"/>` : ""}${car(i, up, k)}</g>`;
      }).reverse().join("");
      // Speed lines behind the last car while it moves.
      let wind = "";
      if (s.v > 0.1) for (let i = 0; i < 3; i++) {
        const q = (t * 0.003 + i / 3) % 1, wx = spots[2] - 18 - 16 * q;
        wind += `<path d="M${f(wx)} ${f(T.y(wx) - 7 - i * 6)}h${f(-9 * (1 - q) - 2)}" stroke="${s.nobg ? "#8CCBC6" : "#FFF"}" stroke-width="1.800" stroke-linecap="round" opacity="${(Math.min(1, s.v * 2) * (1 - q)).toFixed(2)}"/>`;
      }
      return `${clouds}
<path d="${T.cross}" fill="none" stroke="${white}" stroke-opacity=".75" stroke-width=".8"/><path d="${T.posts}" fill="none" stroke="${white}" stroke-width="1.500"/>
<path d="M0 ${GROUND}Q${f(W * 0.3)} ${GROUND - 3} ${f(W * 0.55)} ${GROUND - 1}T${W} ${GROUND - 1}V${s.nobg ? 143 : 145}Q${f(W * 0.6)} ${s.nobg ? 142 : 147} ${f(W * 0.35)} ${s.nobg ? 143 : 144}T0 ${s.nobg ? 142 : 146}Z" fill="#3F8F8B"/>
${flags}<path d="${T.all}" fill="none" stroke="${TEAL}" stroke-opacity=".7" stroke-width="6.400" stroke-linejoin="round"/><path d="${T.all}" fill="none" stroke="${CREAM}" stroke-width="4" stroke-linejoin="round"/>
<path d="${T.rail(-6, x)}" fill="none" stroke="${RED}" stroke-width="4" stroke-linejoin="round"/><path d="${T.ties}" stroke="${TEAL}" stroke-opacity=".35" stroke-width="1"/>
${wind}${train}
${k.confetti(s, x, 70, [RED, GOLD, "#62B8B3", "#3F8F8B", "#F4A46A", CREAM])}`;
    },
  });
})();
