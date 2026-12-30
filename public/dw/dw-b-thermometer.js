/*
  Cart layout of thermometer ("liquid glass"): the thermometer lies on its side. The
  liquid runs out of the bulb to the right and heats up from blue to red. Every
  discount is a glass ring around the tube.
  Options: { theme: "default" | "light" | "dark" }, one drawing for all three.
*/
(function () {
  const HEAT = [[0, [47, 107, 255]], [0.35, [122, 75, 255]], [0.65, [240, 56, 154]], [0.85, [255, 74, 61]], [1, [240, 36, 36]]];
  const ID = "dwb-thermometer-", CY = 100, BULB = 35, BX = 48, HALF = 18;
  const DARK_TEXT = { ink: "#1F1B2E", accent: "#1D4299" };
  const THEMES = {
    default: { paper: "#F1ECF9", glass: "#FFF", glassO: 0.62, edge: "#FFF", line: "#B9AECB", tick: "#A79DBA", shadow: 0.16 },
    light: { paper: "#FFF", glass: "#ECE9F3", glassO: 0.9, edge: "#FFF", line: "#C6BFD3", tick: "#B4ACC4", shadow: 0.12 },
    dark: { paper: "#181521", glass: "#FFF", glassO: 0.1, edge: "#6D6680", line: "#8A829E", tick: "#6D6680", shadow: 0.5, ink: "#F5F3FA", accent: "#A9BEFF" },
  };
  const themeOf = (o) => THEMES[o && o.theme] || THEMES.default;
  // Lighter (amount above 0) or darker, as on the floating widget.
  const shade = (hex, amt) => "#" + [1, 3, 5].map((i) => { const c = parseInt(hex.slice(i, i + 2), 16); return Math.round(amt > 0 ? c + (255 - c) * amt : c * (1 + amt)).toString(16).padStart(2, "0"); }).join("");

  window.DiscountWidgets.bar.scene("thermometer", {
    fonts: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@700&display=swap",
    look: (options) => {
      const T = themeOf(options);
      return { ink: T.ink || DARK_TEXT.ink, accent: T.accent || DARK_TEXT.accent, nobgInk: DARK_TEXT.ink, nobgAccent: DARK_TEXT.accent, paper: T.paper, font: "'Space Grotesk',Inter,sans-serif", weight: 700, size: 18, wide: 0.57 };
    },
    layout: (W) => ({ from: 88, to: W - 48 }),

    back(s) {
      const { W, H } = s, theme = s.options.theme, T = themeOf(s.options), id = `${ID}${theme}-`;
      const blob = (name, c, o) => `<radialGradient id="${id}${name}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
      const o = theme === "dark" ? 0.3 : theme === "light" ? 0.07 : 0.26;
      return `<defs>${blob("a", "#2F6BFF", o)}${blob("b", "#F0389A", o * 0.8)}${blob("c", "#FF7A4A", o)}</defs><rect width="${W}" height="${H}" fill="${T.paper}"/><ellipse cx="${W * 0.06}" cy="120" rx="${W * 0.36}" ry="120" fill="url(#${id}a)"/><ellipse cx="${W * 0.55}" cy="190" rx="${W * 0.34}" ry="110" fill="url(#${id}b)"/><ellipse cx="${W * 0.98}" cy="70" rx="${W * 0.34}" ry="120" fill="url(#${id}c)"/>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="14" fill="none" stroke="${theme === "dark" ? "#FFF" : "#8F84A8"}" stroke-opacity="${theme === "dark" ? 0.16 : 0.28}"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x, p } = s;
      // Without a background the store page is light, so the light glass is the one that shows.
      const T = s.nobg ? THEMES.light : themeOf(s.options), dark = T === THEMES.dark, end = W - 14;
      const hot = k.mix(HEAT, p), light = shade(hot, 0.4), deep = shade(hot, -0.38), id = `${ID}${W}-${Math.round(p * 2000)}`;
      const age = s.burst ? s.burst.age : 1e9, beat = 1 + (age < 560 ? 0.07 * Math.sin((Math.PI * age) / 560) : 0) + 0.008 * Math.sin(t * 0.003);

      // The liquid: a round front that sways, and swells up when it moves. At the last discount it fills the tube.
      const inner = HALF - 4, front = x + (end - 7 - s.to) * k.ease((p - 0.95) / 0.05), wob = Math.sin(t * 0.0035) * 1.8 + s.v * 5, nose = Math.min(9 + wob, end - 4 - front + 6);
      const liquid = `M${BX} ${CY - inner}H${f(front - 6)}C${f(front + nose * 0.4)} ${CY - inner} ${f(front + nose)} ${f(CY - inner * 0.55 + Math.sin(t * 0.005) * 2)} ${f(front + nose * 0.7)} ${CY}S${f(front + nose * 0.5)} ${CY + inner} ${f(front - 6)} ${CY + inner}H${BX}Z`;
      let bubbles = "";
      const run = front - BX;
      for (let i = 0; i < Math.round(W / 34); i++) {
        const q = (k.rnd(i, 1) + t * 0.00004 * (1 + k.rnd(i, 2))) % 1, bx = BX + 26 + q * (W - BX - 40), r = 1.2 + 2.2 * k.rnd(i, 3);
        if (bx < front - 8 && run > 30) bubbles += `<circle cx="${f(bx)}" cy="${f(CY - 8 + 17 * k.rnd(i, 4) + Math.sin(t * 0.002 + i) * 1.8)}" r="${f(r)}" fill="#FFF" fill-opacity="${(0.22 + 0.3 * k.rnd(i, 5)).toFixed(2)}"/>`;
      }
      for (let i = 0; i < 5; i++) { // from the bottom of the bulb up
        const q = (t * 0.00022 * (1 + k.rnd(i, 6)) + k.rnd(i, 7)) % 1;
        bubbles += `<circle cx="${f(BX - 17 + 34 * k.rnd(i, 8) + Math.sin(q * 7 + i) * 2)}" cy="${f(CY + 21 - 40 * q)}" r="${f(1.3 + 1.7 * k.rnd(i, 9))}" fill="#FFF" fill-opacity="${(0.5 * Math.sin(q * Math.PI)).toFixed(2)}"/>`;
      }

      // The scale above the tube: a long line at every discount, short ones between.
      let minor = "", done = "", major = "";
      const lines = (a, b) => { const n = Math.max(2, Math.round((b - a) / 11)); for (let i = 1; i < n; i++) { const lx = a + ((b - a) * i) / n, d = `M${f(lx)} ${CY - HALF - 5}v${i * 2 === n ? -8 : -5}`; if (lx <= x) done += d; else minor += d; } };
      s.tiers.forEach((q, i) => { lines(i ? s.tiers[i - 1].x : s.from, q.x); major += `<path d="M${f(q.x)} ${CY - HALF - 3}v-14" stroke="${q.reached ? (dark ? light : hot) : T.tick}" stroke-width="2.6" stroke-linecap="round"/>`; });

      const tight = Math.min(1, ...s.tiers.map((q, i) => (i ? (q.x - s.tiers[i - 1].x) / 36 : 1))); // smaller where six share a phone
      const rings = s.tiers.map((q) => {
        const z = (q.last ? 1.1 : 1) * tight * q.pop, c = k.mix(HEAT, (q.x - s.from) / (s.to - s.from)), ink = q.reached ? shade(c, -0.38) : dark ? "#D5CFE2" : "#5A5269";
        const wave = q.age >= 0 && q.age < 900 ? `<circle r="${f(18 + 13 * k.out3(q.age / 900))}" fill="none" stroke="${light}" stroke-width="${f(4 * (1 - q.age / 900))}"/>` : "";
        return `<g transform="translate(${f(q.x)} ${CY}) scale(${z.toFixed(3)})">${wave}<circle cy="2" r="17.5" fill="#1F1B2E" fill-opacity=".14"/><circle r="17" fill="${q.reached || !dark ? "#FFF" : "#2B2638"}" stroke="${q.reached ? c : T.line}" stroke-width="${q.reached ? 3 : 1.8}" ${q.reached ? "" : 'stroke-dasharray="3.4 3.2" stroke-linecap="round"'}/><path d="M-11-6A12.5 12.5 0 0 1-3-12.2" fill="none" stroke="${q.reached || !dark ? "#FFF" : "#6D6680"}" stroke-width="2" stroke-linecap="round"/><g transform="scale(${q.truck ? 0.86 : 0.95})">${q.truck ? k.truck(ink, 2.1) : k.percent(ink, 2.3)}</g></g>`;
      }).join("");

      const now = s.current && s.current.discount === 0 ? k.truck("#FFF", 2) : k.percent("#FFF", 2.2);
      const aura = s.maxed ? `<circle cx="${BX}" cy="${CY}" r="${f(BULB + 5 + 1.5 * Math.sin(t * 0.004))}" fill="none" stroke="${light}" stroke-opacity=".5" stroke-width="3"/>` : "";
      return `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${BX}" x2="${f(Math.max(BX + 60, front))}"><stop offset="0" stop-color="${hot}"/><stop offset=".6" stop-color="${hot}"/><stop offset="1" stop-color="${light}"/></linearGradient><radialGradient id="${id}b" cx=".34" cy=".3" r=".8"><stop offset="0" stop-color="${light}"/><stop offset=".55" stop-color="${hot}"/><stop offset="1" stop-color="${deep}"/></radialGradient></defs>
<ellipse cx="${W / 2 + 14}" cy="${CY + HALF + 9}" rx="${f(W / 2 - 40)}" ry="4" fill="#1F1B2E" fill-opacity="${T.shadow * 0.5}"/><ellipse cx="${BX}" cy="${CY + BULB + 6}" rx="26" ry="3.4" fill="#1F1B2E" fill-opacity="${T.shadow}"/>
<path d="${minor}" stroke="${T.tick}" stroke-width="1.6" stroke-linecap="round"/><path d="${done}" stroke="${dark ? light : hot}" stroke-opacity=".75" stroke-width="1.6" stroke-linecap="round"/>${major}
<rect x="${BX}" y="${CY - HALF}" width="${end - BX}" height="${2 * HALF}" rx="${HALF}" fill="${T.glass}" fill-opacity="${T.glassO}" stroke="${T.line}" stroke-width="1.4"/><circle cx="${BX}" cy="${CY}" r="${BULB}" fill="${dark ? "#3A344A" : "#FFF"}" stroke="${T.line}" stroke-width="1.4"/>
<path d="M${BX + 30} ${CY + HALF - 3.5}H${end - 16}" stroke="${dark ? "#FFF" : "#8F84A8"}" stroke-opacity="${dark ? 0.12 : 0.22}" stroke-width="4" stroke-linecap="round"/>
<path d="${liquid}" fill="url(#${id})"/><path d="M${BX + 28} ${CY + inner - 3}H${f(Math.max(BX + 28, front - 9))}" stroke="${deep}" stroke-opacity=".4" stroke-width="5" stroke-linecap="round"/>
<path d="M${BX + 32} ${CY - inner + 5}H${f(Math.max(BX + 32, front - 12))}" stroke="#FFF" stroke-opacity=".5" stroke-width="3.6" stroke-linecap="round"/><path d="M${BX + 32} ${CY - HALF + 3}H${end - 18}" stroke="#FFF" stroke-opacity="${dark ? 0.25 : 0.95}" stroke-width="2" stroke-linecap="round"/>
<path d="M${end - 9} ${CY - 9}Q${end - 4} ${CY} ${end - 9} ${CY + 9}" fill="none" stroke="#FFF" stroke-opacity="${dark ? 0.3 : 0.9}" stroke-width="2.4" stroke-linecap="round"/>
${aura}<g transform="translate(${BX} ${CY}) scale(${beat.toFixed(3)}) translate(${-BX} ${-CY})"><circle cx="${BX}" cy="${CY}" r="${BULB - 4.5}" fill="url(#${id}b)"/></g>${bubbles}
<ellipse cx="${BX - 11}" cy="${CY - 17}" rx="11" ry="6" fill="#FFF" fill-opacity=".5" transform="rotate(-34 ${BX - 11} ${CY - 17})"/><path d="M${BX + 6} ${CY + 25}Q${BX + 21} ${CY + 20} ${BX + 25} ${CY + 6}" fill="none" stroke="#FFF" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/><g transform="translate(${BX} ${CY + 1}) scale(${(1.35 * beat).toFixed(3)})">${now}</g>
${rings}${k.confetti(s, s.to - 10, 70, ["#2F6BFF", "#7A4BFF", "#F0389A", "#FF4A3D", "#FFC93C"])}`;
    },
  });
})();
