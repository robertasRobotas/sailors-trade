/*
  Cart layout of gn-grow ("Fig. 1"): a botanical plate. The whole vine is there as
  a pencil sketch, and the real one grows over it from its pot to the right. A
  flower opens at every discount.
*/
(function () {
  const INK = "#2B2A24", PAPER = "#F9F4E4", RUST = "#9E3A1E", GREEN = "#7FA04E", GOLD = "#E8B04A", ID = "dwb-gn-grow-", TABLE = 141;
  const HEAT = [[0, [74, 140, 255]], [0.35, [150, 96, 240]], [0.65, [240, 80, 138]], [0.85, [240, 80, 50]], [1, [226, 46, 34]]];
  const LEAF = "M0 0Q9-13 28-7Q13 5 0 0Z", VEINS = "M0 0Q12-6 25-7M8-3L11-8M14-5L18-9M14-5L16-1", PETAL = "M0 0C-10-6-13-24 0-33C13-24 10-6 0 0Z";
  // One flower: seven petals (coloured where they are used), then what lies on them.
  const seven = (art) => [0, 1, 2, 3, 4, 5, 6].map((j) => art.replace("<path", `<path transform="rotate(${((j * 360) / 7).toFixed(1)})"`)).join("");
  const FLOWER = `<g id="${ID}petals" stroke="${INK}" stroke-width="1.400" stroke-linejoin="round">${seven(`<path d="${PETAL}"/>`)}</g><g id="${ID}heart"><g fill="#FFF" fill-opacity=".18">${seven('<path d="M0 0C-10-6-13-24 0-33Z"/>')}</g><g stroke="${INK}" stroke-opacity=".3" stroke-width=".9">${seven('<path d="M0-14V-26"/>')}</g>${Array.from({ length: 14 }, (_, j) => `<circle cx="${(17.5 * Math.cos((j * Math.PI) / 7)).toFixed(1)}" cy="${(17.5 * Math.sin((j * Math.PI) / 7)).toFixed(1)}" r="1.700" fill="${GOLD}" stroke="${INK}" stroke-width=".7"/>`).join("")}<circle r="15" fill="${PAPER}" stroke="${INK}" stroke-width="1.500"/></g>`;
  // Where the vine runs: out of the pot, then in long waves.
  const vy = (x) => (x < 58 ? 118 - 14 * Math.sin(((x - 30) / 28) * Math.PI * 0.5) : 104) + (x < 58 ? 0 : 5 * Math.sin((x - 58) / 21));

  window.DiscountWidgets.bar.scene("gn-grow", {
    fonts: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,700&display=swap",
    look: { labelSize: 14, ink: INK, accent: RUST, paper: "#F2EED6", font: "'Cormorant Garamond',Georgia,serif", weight: 700, italic: true, size: 22, wide: 0.45 },
    layout: (W) => ({ from: 62, to: W - 42 }),

    back(s, k) {
      const { W, H } = s, { f } = k;
      const leaf = (x, y, a, z, c) => `<g transform="translate(${f(x)} ${y}) rotate(${a}) scale(${z})"><path d="${LEAF}" fill="${c}"/><path d="M0 0Q12-6 25-7" stroke="#F4F2DC" stroke-width=".8" fill="none"/></g>`;
      return `<defs><linearGradient id="${ID}wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E3EBCB"/><stop offset=".8" stop-color="#F6F0D8"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${ID}wall)"/>
<rect x="9" y="7" width="${W - 18}" height="${TABLE - 7}" fill="#FBF6E2" fill-opacity=".62"/><path d="M9 ${TABLE}V7H${W - 9}V${TABLE}M12 ${TABLE}V10H${W - 12}V${TABLE}" fill="none" stroke="${INK}" stroke-opacity=".28" stroke-width=".8"/>
${leaf(-6, 70, -20, 1.3, "#C3D2A0")}${leaf(-6, 88, 10, 1.4, "#B7C992")}${leaf(W + 5, 60, 195, 1.3, "#C3D2A0")}${leaf(W + 6, 42, 165, 1.3, "#B7C992")}${leaf(W + 6, 84, 200, 1.4, "#B7C992")}
<rect y="${TABLE}" width="${W}" height="${H - TABLE}" fill="#F0E0BE"/><path d="M0 ${TABLE + 4.5}H${W}" stroke="#C9A673" stroke-width="2.200" stroke-opacity=".55"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x } = s, tip = Math.max(50, x);
      const curve = (a, b) => { let d = `M${f(a)} ${f(vy(a))}`; for (let gx = a + 5; gx < b; gx += 5) d += `L${f(gx)} ${f(vy(gx))}`; return `${d}L${f(b)} ${f(vy(b))}`; };
      // Leaves in turn above and below, first in pencil and then in colour.
      const gap = Math.min(...s.tiers.map((q, i) => q.x - (i ? s.tiers[i - 1].x : s.from))), z0 = Math.min(1, (gap - 1) / 46);
      let sketch = "", leaves = "";
      for (let i = 0; i < (s.to - 38) / 17; i++) {
        const gx = 40 + i * 17, down = i % 2, g = k.clamp((tip - gx + 2) / 30);
        if (!down && s.tiers.some((q) => Math.abs(q.x - 10 - gx) < 13)) continue;
        const at = `translate(${f(gx)} ${f(vy(gx))})`, size = 0.72 + 0.25 * k.rnd(i, 2), a = down ? 34 : -22;
        const turn = `rotate(${f(a + Math.sin(t * 0.002 + i) * 3 + s.mv * 3 * Math.sin(t * 0.012 + i))}) scale(1 ${down ? -1 : 1})`;
        if (g < 1 && gx > 58) sketch += `<use href="#${ID}line" transform="${at} rotate(${a}) scale(${size.toFixed(2)} ${((down ? -1 : 1) * size).toFixed(2)})"/>`;
        if (g > 0.02) leaves += `<use href="#${ID}leaf${i % 3 ? "" : "2"}" transform="${at} ${turn} scale(${(size * k.back(g)).toFixed(3)})"/>`;
      }
      // The flowers. A bud waits for the vine; when it comes it opens.
      const flowers = s.tiers.map((q, i) => {
        const near = q.reached ? 1 : k.ease((tip - q.x + 30) / 30), open = q.reached ? k.back(k.clamp(q.age / 700)) : 0, y0 = vy(q.x), fy = q.last ? 71 : 73, z = 0.68 * z0 * (q.last ? 1.06 : 1);
        const c = k.mix(HEAT, s.tiers.length > 1 ? 0.12 + (0.88 * i) / (s.tiers.length - 1) : 1), c2 = k.mix(HEAT, s.tiers.length > 1 ? (0.8 * i) / (s.tiers.length - 1) : 0.7), sway = Math.sin(t * 0.0016 + i) * 1.5;
        const h = (y0 - fy) * near, ink = q.reached ? RUST : INK;
        const stalk = near > 0.2 ? `<path d="M${f(q.x - 6)} ${f(vy(q.x - 6))}Q${f(q.x)} ${f(y0 - 2)} ${f(q.x)} ${f(y0 - h)}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M${f(q.x - 6)} ${f(vy(q.x - 6))}Q${f(q.x)} ${f(y0 - 2)} ${f(q.x)} ${f(y0 - h)}" fill="none" stroke="${GREEN}" stroke-width="2.200" stroke-linecap="round"/>` : "";
        const bud = q.reached ? "" : near > 0.2 ? `<g transform="translate(${f(q.x)} ${f(y0 - h * 0.45)}) scale(${(0.5 * near).toFixed(3)})"><path d="${PETAL}" transform="rotate(-13)" fill="${c2}" stroke="${INK}" stroke-width="1.800"/><path d="${PETAL}" transform="rotate(13)" fill="${c2}" stroke="${INK}" stroke-width="1.800"/><path d="${PETAL}" fill="${c}" stroke="${INK}" stroke-width="1.800"/><path d="M0 1Q-11-3-11-15Q-4-8 0-9Q4-8 11-15Q11-3 0 1Z" fill="${GREEN}" stroke="${INK}" stroke-width="1.600"/></g>` : "";
        const lead = `<path d="M${f(q.x)} ${f(fy + 14)}V${TABLE - 1}" stroke="${INK}" stroke-opacity=".5" stroke-width=".9" stroke-dasharray="1.500 2.500"/>`;
        const face = `<g transform="scale(${(z0 * (q.truck ? 0.68 : 0.8)).toFixed(3)})">${q.truck ? k.truck(ink, 2.2) : k.percent(ink, 2.4)}</g>`;
        if (!q.reached) return `${lead}${stalk}${bud}<g transform="translate(${f(q.x)} ${fy})"><circle r="${f(15.5 * z0)}" fill="${PAPER}" fill-opacity=".94" stroke="${INK}" stroke-width="1.100" stroke-dasharray="${q.next ? "none" : "2 2.600"}"/>${q.next ? `<circle r="${f(18.5 * z0)}" fill="none" stroke="${INK}" stroke-opacity=".5" stroke-width=".8" stroke-dasharray="1.500 2.500"/>` : ""}${face}</g>`;
        return `${lead}${stalk}<g transform="translate(${f(q.x)} ${fy}) rotate(${f(sway)}) scale(${(q.pop * (0.4 + 0.6 * open)).toFixed(3)})"><g transform="scale(${z.toFixed(3)}) rotate(${f(-50 * (1 - open))})"><use href="#${ID}petals" transform="rotate(25.700) scale(1.080)" fill="${c2}"/><use href="#${ID}petals" fill="${c}"/><use href="#${ID}heart"/></g>${face}</g>`;
      }).join("");
      // The growing end: two young leaves and a tendril that feels its way.
      const ty = vy(tip), curl = Math.sin(t * 0.0018) * 4 + s.v * 8, end = s.p > 0.97 ? 1 - (s.p - 0.97) / 0.03 : 1;
      const top = end > 0.02 ? `<g transform="translate(${f(tip)} ${f(ty)}) rotate(${f(-14 + curl)}) scale(${end.toFixed(2)})"><path d="M0 0C10-3 17-10 24-9C30-8 29 0 24-1C20-2 22-7 25-5" fill="none" stroke="${INK}" stroke-width="2.800" stroke-linecap="round"/><path d="M0 0C10-3 17-10 24-9C30-8 29 0 24-1C20-2 22-7 25-5" fill="none" stroke="#9BBF6A" stroke-width="1.300" stroke-linecap="round"/><use href="#${ID}leaf2" transform="rotate(${f(-38 - curl)}) scale(.62)"/><use href="#${ID}leaf2" transform="rotate(${f(30 + curl)}) scale(.52-.52)"/></g>` : "";
      // A ladybird walks along right behind it.
      const lx = Math.max(38, tip - 15), la = (Math.atan2(vy(lx + 4) - vy(lx - 4), 8) * 180) / Math.PI, step = s.mv * Math.sin(t * 0.03) * 1.2;
      const bug = `<g transform="translate(${f(lx)} ${f(vy(lx) - 2.5)}) rotate(${f(la)}) scale(${s.v < -0.05 ? -1.25 : 1.25} 1.250)"><path d="M-3 0L${f(-4 + step)} 2.500M0 0L${f(-step)} 2.700M3 0L${f(4 + step)} 2.500" stroke="${INK}" stroke-width="1"/><path d="M3.500-5.500Q8-6 8.300-2.500Q8 .2 4 0Z" fill="${INK}"/><path d="M7-5Q7.500-7.600 9.500-7.600M8-4Q9.500-5.800 11-5.200" fill="none" stroke="${INK}" stroke-width=".7" stroke-linecap="round"/><path d="M-6 0Q-6.500-8.500 0-8.500Q5.500-8 5 0Z" fill="#E22E22" stroke="${INK}" stroke-width="1"/><circle cx="-2.800" cy="-3" r="1.200" fill="${INK}"/><circle cx=".4" cy="-5.800" r="1.200" fill="${INK}"/><circle cx="2.400" cy="-2.300" r="1.100" fill="${INK}"/><circle cx="6.500" cy="-3.300" r=".7" fill="${PAPER}"/></g>`;
      let pollen = "";
      if (s.maxed && t) for (let i = 0; i < 10; i++) {
        const q = (t / (2600 + 1800 * k.rnd(i, 1)) + k.rnd(i, 2)) % 1, on = s.tiers[i % s.tiers.length];
        pollen += `<circle cx="${f(on.x + (k.rnd(i, 3) - 0.5) * 46 + Math.sin(q * 6 + i) * 6)}" cy="${f(76 - q * 32)}" r="${f(1 + 1.4 * k.rnd(i, 4))}" fill="${GOLD}" fill-opacity="${(Math.sin(Math.PI * q) * 0.85).toFixed(2)}"/>`;
      }
      let slats = "";
      for (let i = 0; i <= Math.round((W - 80) / 62); i++) slats += `M${f(64 + (i * (W - 78)) / Math.round((W - 80) / 62))} 88V${TABLE}`;
      return `<defs>${FLOWER}<g id="${ID}leaf"><path d="${LEAF}" fill="#9BBF6A" stroke="${INK}" stroke-width="1.200" stroke-linejoin="round"/><path d="${VEINS}" stroke="${INK}" stroke-opacity=".6" stroke-width=".7" fill="none"/></g><g id="${ID}leaf2"><path d="${LEAF}" fill="#B4D17F" stroke="${INK}" stroke-width="1.200" stroke-linejoin="round"/><path d="${VEINS}" stroke="${INK}" stroke-opacity=".55" stroke-width=".7" fill="none"/></g><path id="${ID}line" d="${LEAF}M0 0Q12-6 25-7" fill="none" stroke="${INK}" stroke-opacity=".36" stroke-width="1"/></defs>
<path d="${slats}M56 96H${W - 6}M56 124H${W - 6}" stroke="#B99A66" stroke-width="4.400" stroke-linecap="round" fill="none"/><path d="${slats}M56 96H${W - 6}M56 124H${W - 6}" stroke="#EBD9AE" stroke-width="2.800" stroke-linecap="round" fill="none"/>
<path d="M0 ${TABLE}H${W}" stroke="${INK}" stroke-width="1.200"/><path d="${curve(Math.min(tip, s.to), s.to)}" fill="none" stroke="${INK}" stroke-opacity=".5" stroke-width="1.100" stroke-dasharray="3 3"/>${sketch}
<path d="${curve(30, tip)}" fill="none" stroke="${INK}" stroke-width="5.200" stroke-linecap="round" stroke-linejoin="round"/><path d="${curve(30, tip)}" fill="none" stroke="${GREEN}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${leaves}
${flowers}${top}${bug}${pollen}
<ellipse cx="30" cy="${TABLE}" rx="24" ry="2.400" fill="${INK}" fill-opacity=".16"/><path d="M13 121H47L43.500 ${TABLE}H16.500Z" fill="#B85A33" stroke="${INK}" stroke-width="1.200" stroke-linejoin="round"/><path d="M10 114H50V121.500H10Z" fill="#C8643B" stroke="${INK}" stroke-width="1.200" stroke-linejoin="round"/><path d="M18.500 125L20.500 137" stroke="#FFF" stroke-opacity=".28" stroke-width="2.600" stroke-linecap="round"/><path d="M14 117H32" stroke="#FFF" stroke-opacity=".25" stroke-width="1.600" stroke-linecap="round"/>
${k.confetti(s, x, 72, [GOLD, "#9BBF6A", "#C8643B", "#F2A0B5", RUST, "#9660F0"])}`;
    },
  });
})();
