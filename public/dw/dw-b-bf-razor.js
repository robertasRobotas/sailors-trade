/*
  Cart layout of bf-razor ("Razor and foam"): the cut-throat razor shaves a long strip
  of foam from left to right and leaves a clean green line. Every discount is a badge
  on the strip. Taking things out of the cart brings the foam back.
  The widget's two pictures are redrawn as shapes, engraved lines included.
*/
(function () {
  const INK = "#141414", GREEN = "#1B4512", ID = "dwb-bf-razor-", LINE = 131;
  const r2 = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };

  // The razor: the blade's corner is at 0,0, the handle goes up to the left.
  const [BLADE, HANDLE] = (() => {
    let hatch = "", grain = "";
    for (let i = 0; i < 11; i++) hatch += `M${-82 + i * 7} ${-49 + i * 2.6}l${3 + (i % 3)} ${10 + (i % 4) * 2.4}`;
    for (let i = 0; i < 6; i++) grain += `M${-248 + i * 17} ${-156 + i * 10.5}q26 9 50 ${31 + (i % 2) * 4}`;
    return [`<path d="M-122-83L-108-76Q-101-73-97-77Q-91-80-89-74L-94-66Q-104-55-100-48L-112-62L-127-72Z" fill="url(#${ID}steel)" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<path d="M-90-66Q-84-67-78-64L-6-32Q3-29 2-20L-4-4Q-7 2-15 0Q-60-12-94-34Q-104-40-101-49Z" fill="url(#${ID}steel)" stroke="${INK}" stroke-width="3.400" stroke-linejoin="round"/><path d="M-86-58Q-82-60-77-57L-10-28Q-4-25-6-18L-9-10" fill="none" stroke="#FFF" stroke-width="3" stroke-linecap="round" opacity=".85"/><path d="${hatch}" stroke="#3E4247" stroke-width="1.300" stroke-linecap="round" opacity=".6"/><path d="M-95-39Q-58-15-13-4" fill="none" stroke="#FFF" stroke-width="3.500" stroke-linecap="round"/>`,
      `<path d="M-280-190C-268-203-246-199-232-190C-196-168-150-128-128-100C-117-86-125-70-141-73C-160-76-232-118-263-137C-285-150-293-175-280-190Z" fill="url(#${ID}wood)" stroke="#0A0A0A" stroke-width="3"/><path d="${grain}" fill="none" stroke="#5A5A5A" stroke-width="1.800" stroke-linecap="round" opacity=".5"/><path d="M-272-187C-262-195-248-191-236-184C-202-162-160-126-137-99" fill="none" stroke="#A9A9A9" stroke-width="4.500" stroke-linecap="round" opacity=".85"/>
<g stroke="#5A4313" stroke-width="1.500"><circle cx="-264" cy="-172" r="7" fill="#D9B35A"/><circle cx="-138" cy="-87" r="6" fill="#D9B35A"/></g><circle cx="-266" cy="-174" r="2.400" fill="#FFF4CC"/><circle cx="-140" cy="-89" r="2" fill="#FFF4CC"/>`];
  })();

  window.DiscountWidgets.bar.scene("bf-razor", {
    fonts: "https://fonts.googleapis.com/css2?family=Noto+Serif:wght@700&display=swap",
    look: { ink: INK, accent: GREEN, paper: "#F3F6F1", font: "'Noto Serif',Georgia,serif", weight: 700, size: 17.5, wide: 0.57 },
    layout: (W) => ({ from: 64, to: W - 46 }),
    idleMs: 40,

    back(s, k) {
      const { W, H } = s;
      // A tiled barber's wall and a marble shelf.
      let tiles = "";
      for (let y = 0; y < 5; y++) { tiles += `M0 ${y * 25 + 9}H${W}`; for (let x = (y % 2) * 25; x < W; x += 50) tiles += `M${x} ${y * 25 - 16}v25`; }
      return `<defs><linearGradient id="${ID}wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DCE8D8"/><stop offset="1" stop-color="#EAF1E7"/></linearGradient><linearGradient id="${ID}shelf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF"/><stop offset="1" stop-color="#EFF3EC"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${ID}wall)"/><path d="${tiles}" stroke="#F8FBF6" stroke-width="1.600" fill="none"/>
<rect y="117" width="${W}" height="67" fill="url(#${ID}shelf)"/><path d="M0 117H${W}" stroke="#B9C9B3" stroke-width="1.400"/><path d="M${k.f(W * 0.1)} 184q22-14 60-12t70-16M${k.f(W * 0.62)} 184q30-20 74-15t60-14" fill="none" stroke="#D3DCD0" stroke-width="1.200"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x, p } = s, mv = s.mv, end = W - 14, sin = Math.sin;
      const done = k.ease((p - 0.985) / 0.015), edge = x + (end - s.to + 10) * k.ease((p - 0.955) / 0.045);
      const ball = (cx, cy, r) => `M${f(cx - r)} ${f(cy)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0Z`;

      // Foam still ahead: a bank of bubbles from big ones behind to small ones in front.
      // Every bubble shrinks away as the blade gets to it. `dots` is the engraving.
      let bank = "", curl = "", dots = "";
      const bubble = (gx, y, r, i) => {
        const z = k.clamp((gx - edge - 3) / 9) * k.clamp((end - gx + 4) / 16);
        if (z <= 0.05) return;
        const q = r * z * (1 + 0.025 * sin(t * 0.0018 + i));
        bank += ball(gx, y + (r - q) * 0.7, q);
        if (q < 5) return;
        curl += `M${f(gx - q * 0.62)} ${f(y - q * 0.1)}A${f(q * 0.66)} ${f(q * 0.66)} 0 0 0 ${f(gx + q * 0.45)} ${f(y + q * 0.48)}`;
        for (let j = 0; j < 4; j++) dots += `M${f(gx + q * (0.05 + 0.17 * j))} ${f(y + q * (0.72 - 0.15 * j))}h.1`;
      };
      const count = Math.ceil((end - 26) / 13);
      for (let i = 0; i < count; i++) bubble(28 + i * 13, 117 - 5 * sin(i * 0.9) - 3 * r2(i, 1), 9 + 5.5 * r2(i, 2), i);
      for (let i = 0; i < count * 1.3; i++) bubble(24 + i * 10, 127 - 2.500 * r2(i, 3), 6.500 + 3 * r2(i, 4), i + 50);
      // The foam it pushes along piles up in front of the blade.
      const heap = (1 - done) * k.clamp(p * 20) * k.clamp((end - x) / 46), wob = 1 + (0.22 + 0.06 * sin(t * 0.021)) * mv;
      let pile = "";
      if (heap > 0.03) for (const [a, b, r] of [[30, 6, 7], [21, 11, 9], [10, 17, 9.5], [9, 6, 8.5], [18, 3, 8], [1, 26, 6]]) {
        const q = r * heap * wob;
        pile += ball(x + 4 + a * wob, LINE + 1 - b * heap * wob - q * 0.4, q);
        curl += `M${f(x + 4 + a * wob - q * 0.6)} ${f(LINE + 1 - b * heap * wob - q * 0.4)}a${f(q * 0.64)} ${f(q * 0.64)} 0 0 0 ${f(q)} ${f(q * 0.5)}`;
      }
      let drops = "";
      if (mv > 0.1 && !done) for (let i = 0; i < 9; i++) {
        const q = (t * 0.0016 + r2(i, 7)) % 1;
        drops += ball(x + 14 + (8 + 46 * r2(i, 8)) * q, 112 - (34 + 40 * r2(i, 9)) * q + 52 * q * q, (1.6 + 2.4 * r2(i, 10)) * (1 - q * 0.6) * Math.min(1, mv * 2));
      }
      for (let i = 0; i < W / 46; i++) { // bubbles that rise while it rests
        const q = (t * (0.00013 + 0.0001 * r2(i, 2)) + r2(i, 3)) % 1, bx = 40 + i * 46 + 30 * r2(i, 4) + 4 * sin(q * 8 + i);
        if (bx > edge + 20 && bx < end) drops += ball(bx, 100 - 42 * q, (1.2 + 2.3 * r2(i, 5)) * sin(Math.PI * q));
      }
      const age = s.top && s.burst ? s.burst.age : 1e9;
      if (age < 1100) for (let i = 0; i < 16; i++) { // the last of the foam flies off
        const q = age / 1100, a = Math.PI * (1.05 + 0.9 * r2(i, 11)), r = (22 + 52 * r2(i, 12)) * k.out3(q);
        drops += ball(s.to + Math.cos(a) * r, 120 + sin(a) * r + 34 * q * q, (1.8 + 3 * r2(i, 13)) * (1 - q));
      }

      const gap = Math.min(80, ...s.tiers.slice(1).map((q, i) => q.x - s.tiers[i].x)), size = Math.min(15.5, gap * 0.41);
      const badges = s.tiers.map((q, i) => {
        const wink = q.reached ? Math.max(0, sin(t * 0.0019 + i * 2)) ** 8 : 0;
        return `<ellipse cx="${f(q.x)}" cy="${LINE + 7}" rx="${f(size * 0.8)}" ry="2.600" fill="${INK}" fill-opacity=".16"/>${k.mark(q, q.x, LINE - size + 4, { r: size * (q.last ? 1.08 : 1), fill: "#FFF", on: GREEN, width: 1.9 })}<path d="M0-5Q.8-.8 5 0Q.8.8 0 5Q-.8.8-5 0Q-.8-.8 0-5Z" fill="#FFF" stroke="${GREEN}" stroke-width=".5" transform="translate(${f(q.x + size * 0.72)} ${f(LINE - size * 1.7 + 4)}) scale(${wink.toFixed(2)})"/>`;
      }).join("");

      // It scrapes in short strokes and lifts off at the end. Near the left edge its
      // handle is folded back up; it unfolds on the way.
      const scrape = mv * sin(t * 0.017), fold = 95 * k.ease((128 - x) / 64);
      const angle = 1 + scrape * 2 + 0.7 * sin(t * 0.0016) - 3 * done, rx = x + 1 - 34 * done, ry = LINE - 1 - Math.abs(scrape) - 9 * done;
      const g = (t % 3800) / 620, glint = g < 1 && t ? `<path d="M${f(-78 + 68 * g)} ${f(-50 + 27 * g)}l-11 26" stroke="#FFF" stroke-width="7" stroke-linecap="round" opacity="${f(sin(Math.PI * g))}"/>` : "";
      return `<defs><linearGradient id="${ID}steel" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#8C9298"/><stop offset=".35" stop-color="#6F757B"/><stop offset=".65" stop-color="#D5DADD"/><stop offset="1" stop-color="#F7F9FA"/></linearGradient><linearGradient id="${ID}wood" x1=".6" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#4A4A4A"/><stop offset=".45" stop-color="#1C1C1C"/><stop offset="1" stop-color="#050505"/></linearGradient><linearGradient id="${ID}line" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3C7A2B"/><stop offset=".45" stop-color="${GREEN}"/><stop offset="1" stop-color="#0F2C09"/></linearGradient></defs>
<rect x="16" y="${LINE - 4}" width="${W - 28}" height="10" rx="5" fill="#D5DED1"/><rect x="16" y="${LINE - 4}" width="${f(Math.min(W - 28, Math.max(10, edge - 12)))}" height="10" rx="5" fill="url(#${ID}line)"/>${edge > 60 ? `<path d="M23 ${LINE - 1.3}H${f(Math.min(W - 19, edge - 9))}" stroke="#A9D39A" stroke-opacity=".6" stroke-width="1.400" stroke-linecap="round"/>` : ""}
<path d="${bank}" fill="#FFF" stroke="#7C827C" stroke-width="2.200"/><path d="${bank}" fill="#FFF"/><path d="${dots}" stroke="#8D938D" stroke-width="1.100" stroke-linecap="round"/><path d="${pile}" fill="#FFF" stroke="#7C827C" stroke-width="2.200"/><path d="${pile}" fill="#FFF"/><path d="${curl}" fill="none" stroke="#B4BAB4" stroke-width="1" stroke-linecap="round"/>
<g transform="translate(${f(rx)} ${f(ry)}) rotate(${f(angle)}) scale(.35)">${BLADE}<g transform="rotate(${f(fold)}-138-87)">${HANDLE}</g>${glint}</g>
${badges}<path d="${drops}" fill="#FFF" stroke="#8A918A" stroke-width="1"/>${k.confetti(s, s.to - 4, 78, [GREEN, "#6FA35E", "#D9B35A", "#FFF", INK])}`;
    },
  });
})();
