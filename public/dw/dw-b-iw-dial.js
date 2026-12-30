/*
  Cart layout of iw-dial ("Heat dial"): the round gauge rolled out into one long heat
  scale. Its bars grow from yellow to red and light up one by one, and the cream
  needle rides along the rail below them. Every discount is a lamp on top.
*/
(function () {
  const INK = "#23243A", ACC = "#EE7A2E", BLUE = "#2346C8", CREAM = "#F3E6C8", LIGHT = "#FFD964";
  const ID = "dwb-iw-dial-", FOOT = 121, RAIL = 131;
  const HEAT = ["#FFD964", "#F6B92B", "#F3A23A", "#EE7A2E", "#E85E2E", "#DE4A2C", "#D8382A"];
  const FACE = `<g fill="none" stroke="${BLUE}" stroke-width="3.6"><ellipse cx="-6.5" cy="-6" rx="3.9" ry="4.3"/><ellipse cx="6.5" cy="6.2" rx="3.9" ry="4.3"/><path d="M8-10.5Q1 0-8 10.5" stroke-linecap="round"/></g>`;
  const FLAME = "M0-12C2-8 6-6 5.5-1C5 3 2.5 4.5 0 4.5C-3 4.5-5.6 2.5-5.6-1C-5.6-4-3-5.4-2.2-8.4C-1-6.6-.4-7 0-12Z";
  // Top of the scale at q: low and flat at first, then steeper.
  const top = (q) => FOOT - 17 - 18 * Math.pow(Math.max(0, Math.min(1, q)), 1.3);

  window.DiscountWidgets.bar.scene("iw-dial", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700&display=swap",
    look: { ink: "#FBF4E4", nobgInk: INK, accent: LIGHT, nobgAccent: "#C2431B", paper: BLUE, font: "'Fraunces',Georgia,serif", weight: 700, size: 18.5 },
    layout: (W) => ({ from: 30, to: W - 46 }),

    back(s, k) {
      const { W, H } = s;
      return `<defs><radialGradient id="${ID}cl"><stop offset="0" stop-color="#FFF" stop-opacity=".15"/><stop offset="1" stop-color="#FFF" stop-opacity="0"/></radialGradient><filter id="${ID}grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 .05 0 0 0 0 .08 0 0 0 0 .3 0 0 0 -1.4 .9"/></filter></defs>
<rect width="${W}" height="${H}" fill="${BLUE}"/><ellipse cx="${k.f(W * 0.16)}" cy="60" rx="170" ry="70" fill="url(#${ID}cl)"/><ellipse cx="${k.f(W * 0.86)}" cy="120" rx="150" ry="70" fill="url(#${ID}cl)"/><rect width="${W}" height="${H}" filter="url(#${ID}grain)" opacity=".4"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x, p } = s, span = s.to - s.from, tight = s.tiers.length > 4 && W < 420;
      const hue = (q) => HEAT[Math.round(k.clamp(q) * 6)];
      const right = s.to + 26, n = Math.round((right - s.from) / 10), step = (right - s.from) / n;
      let cold = "", bars = "", shine = "", minor = "";
      for (let i = 0; i < n; i++) {
        const gx = s.from + i * step, mid = gx + step / 2, q = (mid - s.from) / span, w = step - 3.4;
        const on = s.maxed ? 1 : k.clamp((x - gx) / step), y0 = top(q);
        // Lit bars breathe; more near the needle and when it moves.
        const near = Math.exp(-(((mid - x) / 46) ** 2)), y = y0 - on * (0.7 + 1.6 * near + 3.4 * s.mv * near + (s.maxed ? 1.4 : 0)) * (0.5 + 0.5 * Math.sin(t * 0.005 + i * 0.9));
        cold += `M${f(gx + 1.7 + 2.5)} ${f(y0)}h${f(w - 5)}q2.5 0 2.5 2.5V${FOOT}h${f(-w)}V${f(y0 + 2.5)}q0-2.5 2.5-2.5z`;
        if (on > 0.02) {
          bars += `<rect x="${f(gx + 1.7)}" y="${f(y)}" width="${f(w * on)}" height="${f(FOOT - y)}" rx="${f(Math.min(2.5, (w * on) / 2))}" fill="${hue(q)}"/>`;
          if (on > 0.9) shine += `M${f(gx + 3.6)} ${f(y + 3.4)}V${FOOT - 4}`;
        }
        minor += `M${f(mid)} ${RAIL - 6}v${i % 5 === 2 ? 3.4 : 1.6}`;
      }
      const lamps = s.tiers.map((q, i) => {
        const on = q.reached, u = (q.x - s.from) / span, y = top(u) - 19, z = (tight ? 0.84 : 1) * (q.last ? 1.14 : 1) * q.pop, c = on ? "#FFF" : s.nobg ? "#4E63B5" : CREAM, body = hue(Math.max(0.42, u));
        const lick = 1 + 0.07 * Math.sin(t * 0.011 + i) + 0.05 * Math.sin(t * 0.027 + i * 2);
        return `<path d="M${f(q.x)} ${f(y + 8)}V${on ? f(top(u) + 1) : FOOT}" stroke="${on ? LIGHT : s.nobg ? "#8C9BD8" : "#8EA3EC"}" stroke-width="2.6" stroke-linecap="round"${on ? "" : ' stroke-dasharray="4 4"'}/><g transform="translate(${f(q.x)} ${f(y)}) scale(${z.toFixed(3)})">${on ? `<circle r="24" fill="url(#${ID}glow)"/><path d="${FLAME}" transform="translate(0 -4) scale(${(2.35 * (2 - lick)).toFixed(3)} ${(1.75 * lick).toFixed(3)})" fill="${LIGHT}"/>` : ""}<circle r="13" fill="${on ? body : s.nobg ? "#EEF1FF" : "#1B38A6"}" stroke="${on ? LIGHT : s.nobg ? "#8C9BD8" : "#8EA3EC"}" stroke-width="2"/>${on ? '<path d="M-8.4-4.2A9.4 9.4 0 0 1-3-9" fill="none" stroke="#FFF" stroke-opacity=".7" stroke-width="1.8" stroke-linecap="round"/>' : ""}<g transform="scale(${q.truck ? 0.74 : 0.82})">${q.truck ? k.truck(c, 2.3) : k.percent(c, 2.6)}</g></g>`;
      }).join("");
      const tip = top(p) - (s.maxed ? 36 : 31), lean = s.v * -7 + Math.sin(t * 0.002) * 0.5 + (s.maxed ? Math.sin(t * 0.02) * 1.4 : 0), l = RAIL - tip;
      let sparks = "";
      if (s.mv > 0.06 || s.maxed) for (let i = 0; i < 8; i++) {
        const c = (t * 0.0011 + i / 8) % 1, a = (k.rnd(i, 4) - 0.5) * 2.2;
        sparks += `<circle cx="${f(x + Math.sin(a) * 34 * c)}" cy="${f(top(p) - 4 - 30 * c * Math.cos(a) + 16 * c * c)}" r="${f(2 * (1 - c) + 0.5)}" fill="${i % 2 ? LIGHT : ACC}" fill-opacity="${((1 - c) * (s.maxed ? 0.8 : Math.min(1, s.mv * 2))).toFixed(2)}"/>`;
      }
      const edge = s.nobg ? BLUE : "#14297F", blade = `M-4.6 0L-2 ${f(-l)}Q0 ${f(-l - 3)} 2 ${f(-l)}L4.6 0Z`;
      return `<defs><radialGradient id="${ID}glow"><stop offset="0" stop-color="#FFB03C" stop-opacity=".7"/><stop offset="1" stop-color="#FFB03C" stop-opacity="0"/></radialGradient></defs>
<path d="${cold}" fill="${s.nobg ? "#D8DEF6" : CREAM}" fill-opacity="${s.nobg ? 1 : 0.2}"/>
<ellipse cx="${f(x)}" cy="${f((top(p) + FOOT) / 2)}" rx="38" ry="34" fill="url(#${ID}glow)" fill-opacity="${(0.6 + 0.12 * Math.sin(t * 0.004) + 0.25 * s.mv).toFixed(2)}"/>
${bars}<path d="${shine}" stroke="#FFF" stroke-opacity=".38" stroke-width="1.5" stroke-linecap="round"/>
<path d="${minor}" stroke="${s.nobg ? "#8C9BD8" : CREAM}" stroke-opacity=".7" stroke-width="1.5" stroke-linecap="round"/><path d="M${f(s.from + 2)} ${RAIL}H${f(right - 2)}" stroke="${s.nobg ? "#C4CDF0" : "#1A369F"}" stroke-width="6" stroke-linecap="round"/><path d="M${f(s.from + 2)} ${RAIL}H${f(x)}" stroke="${ACC}" stroke-width="3" stroke-linecap="round"/>
<g transform="translate(${f(x)} ${RAIL}) rotate(${f(lean)})"><path d="${blade}" fill="#0E1F66" fill-opacity=".3" transform="translate(2.6 1)"/><path d="${blade}" fill="${CREAM}" stroke="${edge}" stroke-width="1.3"/><path d="M0.6-8L0.4 ${f(-l + 2)}L1.8 ${f(-l + 1)}L4-8Z" fill="#CDB991"/></g>
${sparks}${lamps}<g transform="translate(${f(x)} ${RAIL})"><circle r="12" cx="1.2" cy="1" fill="#0E1F66" fill-opacity=".3"/><circle r="12" fill="${CREAM}" stroke="${edge}" stroke-width="1.4"/><path d="M10.6 5.4A12 12 0 0 1-8.2 8.7A14 14 0 0 0 10.6 5.4Z" fill="#CDB991"/><g transform="rotate(${f(s.v * 22)}) scale(.62)">${FACE}</g></g>
${k.confetti(s, x, 62, [ACC, "#FFC93C", CREAM, "#7FC8F8", "#F0508A"])}`;
    },
  });
})();
