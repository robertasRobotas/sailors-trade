/*
  Cart layout of ps-balloons ("Balloon house"): the house floats to the right under
  its balloons, over a lawn with a picket fence. More balloons fill on the way and
  some stay tied to the fence. Every discount is a mailbox; its flag goes up when
  the house gets there.
*/
(function () {
  const NAVY = "#2F4858", ACC = "#D1495B", GOLD = "#F2B134", WOOD = "#8A6A4C", GROUND = 137;
  const COLORS = ["#E4572E", GOLD, "#2A9D8F", "#76B041", "#B565A7", "#EE7B54", "#3D9BE9"];
  const STAR = "M0-7Q1-1 7 0Q1 1 0 7Q-1 1-7 0Q-1-1 0-7Z";
  const CLOUD = "M-30 0Q-22-7-10-5Q-2-12 10-6Q24-8 30 0Q16 3 0 2Q-16 4-30 0Z";
  // The house of the floating widget: 0,0 is the middle of the floor, the roof ends at y -41.
  const HOUSE = `<path d="M7-27V-39H14V-27Z" fill="#B5533C"/><path d="M6-39H15V-42H6Z" fill="#8E3F2E"/><path d="M-17-22H17V0H-17Z" fill="#F7D488" stroke="${NAVY}"/><path d="M9-22H17V0H9Z" fill="#E9BC62"/><path d="M-17-3H17V0H-17Z" fill="#C99A45"/><path d="M-22-21L0-41L22-21Z" fill="${NAVY}"/><path d="M0-41L22-21H11Z" fill="#243847"/><path d="M-22-21H22" stroke="#1E2F3B" stroke-width="1.6" stroke-linecap="round"/><path d="M-15-25L-1-37.5M-9-25L0-33" stroke="#5E7D90" stroke-width=".9" stroke-linecap="round"/><circle cy="-29" r="3.2" fill="#F7D488"/><path d="M-3.2-29H3.2M0-32.2V-25.8" stroke="${NAVY}" stroke-width=".8"/><path d="M-4 0V-13Q0-16 4-13V0Z" fill="${ACC}"/><circle cx="2.2" cy="-6.5" r=".8" fill="${GOLD}"/><path d="M-14.5-17H-7V-8.5H-14.5ZM7-17H14.5V-8.5H7Z" fill="#8CC5D6" stroke="#FFF" stroke-width="1.2"/><path d="M-10.8-17V-8.5M10.8-17V-8.5" stroke="#FFF" stroke-width=".9"/><path d="M-15.5-7.5H-6M6-7.5H15.5" stroke="#76B041" stroke-width="2.2" stroke-linecap="round"/><circle cx="-13" cy="-8.5" r="1.1" fill="#E4572E"/><circle cx="-9" cy="-8.7" r="1.1" fill="${GOLD}"/><circle cx="9" cy="-8.7" r="1.1" fill="#B565A7"/><circle cx="13" cy="-8.5" r="1.1" fill="#E4572E"/><path d="M-7 0H7L8.5 2.6H-8.5Z" fill="#B59B6C"/>`;
  const n = (v) => +v.toFixed(1);
  const balloon = (c, r) => `<ellipse rx="${r}" ry="${n(r * 1.12)}" fill="${c}"/><path d="M${n(-r * 0.18)} ${n(r * 1.08)}H${n(r * 0.18)}L0 ${n(r * 1.36)}Z" fill="${c}"/><path d="M${n(-r * 0.55)}-${n(r * 0.3)}Q${n(-r * 0.5)}-${n(r * 0.68)}-${n(r * 0.12)}-${n(r * 0.76)}" fill="none" stroke="#FFF" stroke-opacity=".6" stroke-width="${n(r * 0.17)}" stroke-linecap="round"/>`;
  const BALLOONS = COLORS.map((c) => balloon(c, 10)), SMALL = COLORS.map((c) => `<path d="M0 6.8L-1 5A5 5.5 0 1 1 1 5Z" fill="${c}"/><path d="M-2.7-1.5Q-2.5-3.4-.6-3.8" fill="none" stroke="#FFF" stroke-opacity=".6"/>`);

  window.DiscountWidgets.bar.scene("ps-balloons", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&display=swap",
    look: { ink: "#1F2A18", accent: "#96203A", paper: "#D8E6B8", font: "'Fraunces',Georgia,serif", weight: 700, italic: true, size: 19, wide: 0.52 },
    layout: (W) => ({ from: 42, to: W - 46 }),

    back(s, k) {
      const { W, H } = s, f = k.f;
      return `<defs><linearGradient id="dwb-ps-balloons-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9D3E2"/><stop offset=".72" stop-color="#E6F1E4"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#dwb-ps-balloons-sky)"/>
<path d="M0 120Q${f(W * 0.12)} 92 ${f(W * 0.27)} 112Q${f(W * 0.45)} 88 ${f(W * 0.62)} 110Q${f(W * 0.8)} 90 ${W} 106V150H0Z" fill="#BFDCC0"/><rect y="138" width="${W}" height="46" fill="#D3E3AE"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x, p } = s;
      let sky = "";
      for (let i = 0; i < Math.ceil(W / 130); i++) {
        const span = W + 90, cx = ((i * 137 + 50 * k.rnd(i, 1) - p * 46 - t * 0.002) % span + span) % span - 45;
        sky += `<path transform="translate(${f(cx)} ${f(58 + 34 * k.rnd(i, 3))}) scale(${(0.55 + 0.35 * k.rnd(i, 4)).toFixed(2)})" d="${CLOUD}" fill="${s.nobg ? "#CFE3EE" : "#FFF"}" fill-opacity=".85"/>`;
      }
      // Trees behind the fence.
      let trees = "", crowns = "", dark = "";
      for (let i = 0; i < W / 74; i++) {
        const tx = i * 74 + 14 + 34 * k.rnd(i, 6), r = 8 + 4 * k.rnd(i, 7), y = 116 - r * 0.6;
        trees += `M${f(tx)} 134V${f(y)}`;
        crowns += `M${f(tx - r)} ${f(y)}a${f(r)} ${f(r * 1.15)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r * 1.15)} 0 1 0 ${f(-2 * r)} 0`;
        dark += `M${f(tx + r * 0.2)} ${f(y + r * 0.35)}a${f(r * 0.62)} ${f(r * 0.6)} 0 1 0 ${f(r * 1.24)} 0a${f(r * 0.62)} ${f(r * 0.6)} 0 1 0 ${f(-r * 1.24)} 0`;
      }
      let pickets = "";
      for (let fx = 5; fx < W; fx += 9) pickets += `M${fx - 2} 138v-16l2-3.5 2 3.5v16z`;
      // Balloons the house leaves on the fence, away from the mailboxes.
      let ties = "", threads = "";
      for (let i = 0, bx = 14; bx < W - 14; i++, bx += W > 600 ? 24 : 18) {
        const g = p <= 0 || s.tiers.some((q) => Math.abs(q.x - bx) < 19) ? 0 : s.maxed ? 1 : k.back(k.clamp((x - 12 - bx) / 26));
        if (g < 0.03) continue;
        const h = 21 + 9 * k.rnd(i, 9), sw = Math.sin(t * 0.0015 + i * 1.7) * 2.2;
        threads += `M${bx} 121Q${bx - 1} ${f(121 - h * 0.5 * g)} ${f(bx + sw)} ${f(121 - h * g + 6)}`;
        ties += `<g transform="translate(${f(bx + sw)} ${f(121 - h * g)}) scale(${g.toFixed(2)})">${SMALL[(i * 3) % 7]}</g>`;
      }
      const tight = Math.min(1, ...s.tiers.map((q, i) => (i ? (q.x - s.tiers[i - 1].x) / 43 : 1))); // smaller where six share a phone
      const boxes = s.tiers.map((q) => {
        const up = q.reached ? k.back(k.clamp(q.age / 420)) : 0, c = q.reached ? ACC : "#FFFDF4", ink = q.reached ? "#FFF" : NAVY, big = (q.last ? 1.14 : 1) * tight;
        return `<g transform="translate(${f(q.x)} ${GROUND + 2}) scale(${big})"><ellipse cy="0" rx="9" ry="2.2" fill="#3F5F3C" fill-opacity=".3"/><path d="M-2 0V-14H2V0Z" fill="${WOOD}"/><path d="M0-14H2V0H0Z" fill="#6B4E37"/><g transform="translate(0 -14) scale(${q.pop.toFixed(3)})">
<g transform="rotate(${f(90 - 90 * up)} 13.5 -6)"><path d="M13.5-5V-25" stroke="${WOOD}" stroke-width="2" stroke-linecap="round"/><path d="M13.5-26H23L20.5-22.5L23-19H13.5Z" fill="${GOLD}" stroke="#B57F1D" stroke-width=".8" stroke-linejoin="round"/></g>
<path d="M-15 0V-13A9 9 0 0 1-6-22H7A9 9 0 0 1 16-13V0Z" fill="${c}" stroke="${q.reached ? "#8E2536" : NAVY}" stroke-width="1.3" stroke-linejoin="round"/><path d="M-12.5-13.5A7 7 0 0 1-6-19.5H4" fill="none" stroke="#FFF" stroke-opacity="${q.reached ? 0.5 : 0}" stroke-width="1.6" stroke-linecap="round"/><path d="M-16 0H17" stroke="${NAVY}" stroke-width="2.2" stroke-linecap="round"/><circle cx="13.5" cy="-6" r="1.7" fill="${WOOD}"/><g transform="translate(-.5 -10) scale(${q.truck ? 0.72 : 0.8})">${q.truck ? k.truck(ink, 2.2) : k.percent(ink, 2.4)}</g></g></g>`;
      }).join("");

      // It lifts off with a few balloons, gets more on the way and lands just before the last mailbox.
      const air = k.ease(p / 0.08), hx = x - 44 * k.ease((p - 0.82) / 0.18), down = k.ease((p - 0.95) / 0.05);
      const hop = s.top && s.burst.age < 1500 ? Math.abs(Math.sin(s.burst.age * 0.0062)) * 7 * (1 - s.burst.age / 1500) : 0;
      const hy = GROUND - 2 - (13 + 2 * Math.sin(p * 9)) * air * (1 - down * 0.85) + Math.sin(t * 0.002) * 1.6 * air - hop;
      const lean = s.v * 7 + Math.sin(t * 0.0012 + 0.8) * 2 * air, sway = Math.sin(t * 0.0012) * 1.6 - s.v * 4, count = 27;
      // Balloons and house go behind the mailboxes, so the discounts are never hidden.
      let strings = "", balls = "";
      for (let i = 0; i < count; i++) {
        const g = i < 5 ? 1 : k.ease((p * 1.1 * (count - 4) - (i - 5)) / 1.6);
        if (g <= 0.01) continue;
        const r = 29 * Math.sqrt((i + 0.4) / count), a = i * 2.39996 + 0.6;
        const bx = Math.cos(a) * r * 1.14 + Math.sin(t * 0.0017 + i * 1.3) * 1.1 + sway, by = -67 + Math.sin(a) * r * 0.66 + Math.cos(t * 0.0014 + i) * 0.7 + (1 - g) * 14, z = (0.72 + 0.3 * k.rnd(i, 5)) * g;
        strings += `M10-41Q${f(10 + (bx - 10) * 0.6)} ${f((by - 41) / 2 + 5)} ${f(bx)} ${f(by + 12 * z)}`;
        balls += `<g transform="translate(${f(bx)} ${f(by)}) scale(${z.toFixed(2)})">${BALLOONS[(i * 3 + (i >> 2)) % 7]}</g>`;
      }
      const stars = !s.maxed ? "" : [[-52, 62, 0.8], [-44, 92, 0.5], [44, 56, 0.7], [-60, 80, 0.4], [30, 48, 0.5]].map(([dx, y, z], i) => `<path d="${STAR}" fill="${i % 2 ? "#E4572E" : GOLD}" transform="translate(${f(hx + dx)} ${y}) scale(${(z * (0.8 + 0.25 * Math.sin(t * 0.003 + i * 1.9))).toFixed(2)})"/>`).join("");
      return `${sky}<path d="${trees}" stroke="#6B4E37" stroke-width="2.4"/><path d="${crowns}" fill="#76A86B"/><path d="${dark}" fill="#5E8F5A"/>
<path d="M0 132Q${f(W * 0.25)} 127 ${f(W * 0.5)} 131T${W} 129V142H0Z" fill="#8DB580"/>
<path d="M0 125H${W}M0 133H${W}" stroke="${s.nobg ? "#D3DDD6" : "#E8EFE6"}" stroke-width="2"/><path d="${pickets}" fill="#FFF" stroke="#A9BDB0" stroke-width=".7"/><path d="${threads}" fill="none" stroke="#5B5146" stroke-width=".7"/>${ties}
<path d="M0 ${GROUND}Q${f(W * 0.3)} ${GROUND - 3} ${f(W * 0.6)} ${GROUND}T${W} ${GROUND - 1}V${s.nobg ? 143 : 145}Q${f(W * 0.6)} ${s.nobg ? 141 : 148} ${f(W * 0.3)} ${s.nobg ? 143 : 144}T0 ${s.nobg ? 142 : 146}Z" fill="#6E9A63"/>
<ellipse cx="${f(hx)}" cy="${GROUND + 2}" rx="${f(20 - 5 * air * (1 - down))}" ry="2.6" fill="#3F5F3C" fill-opacity=".35"/>${stars}
<g transform="translate(${f(hx)} ${f(hy)}) rotate(${f(lean)}) scale(.82)"><path d="${strings}" fill="none" stroke="#5B5146" stroke-opacity=".75" stroke-width=".7"/>${balls}<g transform="scale(1.02)">${HOUSE}</g></g>${boxes}
${k.confetti(s, s.to - 14, 74, COLORS)}`;
    },
  });
})();
