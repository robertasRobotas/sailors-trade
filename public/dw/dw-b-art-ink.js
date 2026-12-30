/*
  Cart layout of art-ink ("Ink stamp"): a rubber stamp starts on its ink pad and
  hops to the right over yellow paper, leaving worn little prints that get hotter.
  At a discount it comes down hard and leaves a seal.
*/
(function () {
  const INK = "#111111", CARD = "#EFC93D", CREAM = "#FFF6D8", ID = "dwb-art-ink-", Y = 119;
  const HEAT = [[0, [74, 140, 255]], [0.35, [150, 96, 240]], [0.65, [240, 80, 138]], [0.85, [240, 80, 50]], [1, [226, 46, 34]]];
  // The scalloped seal of the closed widget, radius about 17.
  const SEAL = (() => {
    let d = "";
    for (let i = 0; i < 96; i++) { const a = (i / 96) * Math.PI * 2, r = 16.4 + 1.1 * Math.cos(a * 16); d += `${i ? "L" : "M"}${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`; }
    return d + "Z";
  })();
  // Small prints between the discounts, about 14 wide.
  const PRINTS = [
    `<path d="M0-7L1.9-2.3L7-2L3.1 1.2L4.4 6.2L0 3.4L-4.4 6.2L-3.1 1.2L-7-2L-1.9-2.3Z"/>`,
    `<path d="M-6-5.5L1 0L-6 5.5V2L-3.4 0L-6-2ZM0-5.5L7 0L0 5.5V2L2.6 0L0-2Z"/>`,
    `<path d="M0 6C-9 0-7-6-3-6C-1-6 0-4.5 0-3.5C0-4.5 1-6 3-6C7-6 9 0 0 6Z"/>`,
    `<path d="M-1.3-7H1.3V-2.3L4.9-5.8L6.3-3.9L2.3-1H7V1.6H2.3L6 5L4.3 6.6L1.3 3V7.3H-1.3V3L-4.3 6.6L-6 5L-2.3 1.6H-7V-1H-2.3L-6.3-3.9L-4.9-5.8L-1.3-2.3Z"/>`];
  const dot = (x, y, r) => `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(2 * r).toFixed(1)} 0a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(-2 * r).toFixed(1)} 0`;

  window.DiscountWidgets.bar.scene("art-ink", {
    fonts: "https://fonts.googleapis.com/css2?family=Rubik+Dirt&display=swap",
    look: { ink: INK, accent: "#931A10", nobgAccent: "#B3241A", paper: CARD, font: "'Rubik Dirt',Impact,sans-serif", weight: 400, size: 18, wide: 0.59 },
    layout: (W) => ({ from: 40, to: W - 44 }),

    // Rough paper with fibres, and a faint old postmark.
    back(s, k) {
      const { W, H } = s;
      let fibre = "", specks = "";
      for (let i = 0; i < W / 9; i++) {
        const x = k.rnd(i, 1) * W, y = k.rnd(i, 2) * H;
        fibre += `M${k.f(x)} ${k.f(y)}q${k.f(4 * k.rnd(i, 3))} ${k.f(4 * k.rnd(i, 4) - 2)} ${k.f(5 + 6 * k.rnd(i, 5))} ${k.f(5 * k.rnd(i, 6) - 2)}`;
        specks += dot(k.rnd(i, 7) * W, k.rnd(i, 8) * H, 0.5 + 0.5 * k.rnd(i, 9));
      }
      const px = W * 0.56;
      return `<rect width="${W}" height="${H}" fill="${CARD}"/><path d="${fibre}" fill="none" stroke="#C99E17" stroke-opacity=".5" stroke-width=".8"/><path d="${specks}" fill="#B88E10" fill-opacity=".5"/>
<g fill="none" stroke="#B88E10" stroke-opacity=".38" stroke-width="1.8" transform="translate(${k.f(px)} 76) rotate(-9)"><circle r="25"/><circle r="17.5"/><path d="M28-14q9-5 18 0t18 0t18 0t18 0M28-5q9-5 18 0t18 0t18 0t18 0M28 4q9-5 18 0t18 0t18 0t18 0M28 13q9-5 18 0t18 0t18 0t18 0"/></g>`;
    },

    draw(s, k) {
      const { f, clamp } = k, { W, t, x, p, from, to } = s, paper = s.nobg ? "#FFFFFF" : CARD;
      const heat = (q) => k.mix(HEAT, clamp((q - from) / (to - from)));
      const gap = Math.min(...s.tiers.map((q, i) => (i ? q.x - s.tiers[i - 1].x : 99))), small = clamp((gap - 6) / 40);
      const size = (q) => (q.last ? 1.14 : 0.98) * (0.72 + 0.28 * small);

      // Prints: dashed crosses show where the next ones go.
      let ahead = "", prints = "", worn = "", spray = "";
      const step = 21, n = Math.floor((to - from) / step);
      for (let i = 1; i <= n; i++) {
        const q = from + i * step, r = (j) => k.rnd(i, j), y = Y + (r(1) - 0.5) * 5;
        if (q < from + 30 || s.tiers.some((o) => Math.abs(o.x - q) < 17 * size(o) + 9)) continue;
        if (q > x) { ahead += `M${f(q - 3)} ${f(y)}h6M${f(q)} ${f(y - 3)}v6`; continue; }
        const fresh = k.out3(clamp((x - q) / 9));
        prints += `<g transform="translate(${f(q)} ${f(y)}) rotate(${f((r(2) - 0.5) * 34)}) scale(${f(0.75 + 0.35 * fresh)})" fill="${heat(q)}">${PRINTS[i % 4]}</g>`;
        for (let j = 0; j < 4; j++) worn += dot(q + (r(j + 10) - 0.5) * 11, y + (r(j + 20) - 0.5) * 11, 0.4 + 0.6 * r(j + 30));
        if (r(5) > 0.35) spray += dot(q + (r(6) - 0.5) * 20, y + (r(7) > 0.5 ? 1 : -1) * (9 + 7 * r(8)), 0.5 + 1 * r(9));
      }

      const seals = s.tiers.map((q, i) => {
        const z = size(q), turn = q.last ? -7 : i % 2 ? 8 : -11, icon = (c, w) => `<g transform="scale(${q.truck ? 0.78 : 0.9})">${q.truck ? k.truck(c, w) : k.percent(c, w * 1.15)}</g>`;
        if (!q.reached) return `<g transform="translate(${f(q.x)} ${Y}) scale(${z.toFixed(3)}) rotate(${turn})"><use href="#${ID}seal" fill="${paper}" fill-opacity=".6" stroke="${INK}" stroke-opacity=".62" stroke-width="1.5" stroke-dasharray="3.2 2.6"/><g opacity=".72">${icon(INK, 2)}</g></g>`;
        const c = heat(q.x);
        let holes = "", drops = "", rays = "";
        for (let j = 0; j < 13; j++) { const a = k.rnd(i, j + 40) * 6.28, r = 9.5 + 8 * k.rnd(i, j + 60); holes += dot(Math.cos(a) * r, Math.sin(a) * r, 0.35 + 0.75 * k.rnd(i, j + 80)); }
        // Ink jumps off the edge and stays.
        const out = k.out3(clamp(q.age / 420));
        for (let j = 0; j < 12; j++) { const a = (j / 12) * 6.28 + k.rnd(i, j + 90) * 0.4, r = 16 + (4 + 6 * k.rnd(i, j + 110)) * out; drops += dot(Math.cos(a) * r, Math.sin(a) * r * 0.9, 0.5 + 1.2 * k.rnd(i, j + 130) ** 2); }
        // The lashes of the thermometer's bulb, once everything is stamped.
        if (q.last) for (let j = 0; j < 14; j++) { const a = 2.65 + (j / 13) * 4.25, L = 4 + 2.4 * k.rnd(j, 12) + Math.sin(t * 0.006 + j); rays += `M${f(Math.cos(a) * 20)} ${f(Math.sin(a) * 20)}l${f(Math.cos(a) * L)} ${f(Math.sin(a) * L * 0.8)}`; }
        return `<g transform="translate(${f(q.x)} ${Y}) scale(${(z * (1 + (q.pop - 1) * 0.5)).toFixed(3)}) rotate(${turn})"><path d="${drops}" fill="${c}"/>${rays ? `<path d="${rays}" stroke="${INK}" stroke-width="1.9" stroke-linecap="round"/>` : ""}<use href="#${ID}seal" fill="${INK}" transform="translate(1 1.2)"/><use href="#${ID}seal" fill="${c}"/><circle r="12.9" fill="none" stroke="${CREAM}" stroke-width="1.1"/>${icon(CREAM, 2.1)}<path d="${holes}" fill="${paper}" fill-opacity=".85"/></g>`;
      }).join("");

      // The stamp waits a little above the paper. On its way it comes down on every
      // print; at a discount it hits, then lifts so the seal can be seen.
      const age = s.burst ? s.burst.age : 1e9, go = Math.min(1, s.mv * 3), hit = age < 110 ? 1 : 1 - k.ease((age - 110) / 260);
      const swing = Math.abs(Math.sin((Math.PI * (x - from)) / step)), start = 1 - k.ease(p / 0.03);
      const rest = 97 + Math.sin(t * 0.002) * 1.2, foot = Math.max(k.lerp(k.lerp(rest, Y - 3 - 17 * swing, go), Y - 2, hit), start * 121);
      const near = clamp((foot - 92) / 26), wet = heat(x), tilt = s.v * 7 * (0.4 + swing) * (1 - hit);
      const shadow = `<ellipse cx="${f(x + 2)}" cy="${Y + 1}" rx="${f(17 + 3 * near)}" ry="4" fill="#3A2A00" fill-opacity="${(0.1 + 0.22 * near).toFixed(2)}"/>`;
      const stamp = `<g transform="translate(${f(x)} ${f(foot)}) rotate(${f(tilt)}) scale(1 ${f(1 - 0.06 * hit)})" stroke="${INK}" stroke-linejoin="round">
<path d="M-19-4H19V0Q19 1.5 17 1.5H-17Q-19 1.5-19 0Z" fill="${wet}" stroke-width="1.8"/><path d="M-20.5-15Q-20.5-18-17.5-18H17.5Q20.5-18 20.5-15V-4.5H-20.5Z" fill="#D7974F" stroke-width="2.2"/><path d="M9-16.8H17.5Q19.4-16.8 19.4-15V-5.6H9Z" fill="#8A5524" fill-opacity=".45" stroke="none"/><path d="M-17-14.2H4M-15-9.6Q-6-11.6 2-9.2" fill="none" stroke="#8A5524" stroke-width="1.2" stroke-linecap="round"/>
<path d="M-6-18C-6-25-4-27-4-32H4C4-27 6-25 6-18Z" fill="#B3221A" stroke-width="2.2"/><path d="M-12-40C-12-48-6-51.5 0-51.5S12-48 12-40C12-34 7-31 0-31S-12-34-12-40Z" fill="#E22E22" stroke-width="2.2"/><path d="M4-49.9C9-48.5 10.7-44.5 10.7-40C10.7-35.5 7-32.6 2-32.2C7-36 8-44 4-49.9Z" fill="#7A120C" fill-opacity=".5" stroke="none"/><path d="M-8-41Q-7.5-46.5-2.5-48" fill="none" stroke="#FFF" stroke-opacity=".85" stroke-width="2.2" stroke-linecap="round"/><path d="M-6.5-19.5H6.5" stroke="${CARD}" stroke-width="2"/>
<path d="M11-14.5l4 -2M11-10.5l7-3.5M12-7l6-3" fill="none" stroke-opacity=".55" stroke-width="1" stroke-linecap="round"/></g>`;
      const tin = s.tiers[0].x - from < 48 ? 0.8 : 1;
      const pad = `<g transform="translate(${from} ${f(137.5 * (1 - tin))}) scale(${f(tin)})" stroke="${INK}" stroke-linejoin="round"><ellipse cy="138" rx="30" ry="3" fill="#3A2A00" fill-opacity=".25" stroke="none"/><path d="M-26 121.5Q-26 118-22 118H22Q26 118 26 121.5V133Q26 137.5 21 137.5H-21Q-26 137.5-26 133Z" fill="#2C2C2C" stroke-width="2"/><path d="M-21 118.5H21L23 124.5Q0 128.5-23 124.5Z" fill="#4A8CFF" stroke-width="1.6"/><path d="M-15 121.6H-2" stroke="#FFF" stroke-opacity=".7" stroke-width="1.7" stroke-linecap="round"/><path d="M-20 131.5H12" stroke="#FFF" stroke-opacity=".28" stroke-width="1.5" stroke-linecap="round"/></g>`;
      return `<defs><path id="${ID}seal" d="${SEAL}"/></defs><path d="${ahead}" stroke="${INK}" stroke-opacity=".32" stroke-width="1.5" stroke-linecap="round"/>${prints}<path d="${worn}" fill="${paper}"/><path d="${spray}" fill="${INK}"/>${pad}${shadow}${seals}${stamp}
${k.confetti(s, to, 70, [INK, "#FFFFFF", "#E22E22", "#2F6BFF", "#F0508A"])}`;
    },
  });
})();
