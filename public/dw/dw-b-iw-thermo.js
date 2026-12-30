/*
  Cart layout of iw-thermo ("Pastel thermometer"): the thermometer lies down and its
  red liquid runs to the right. It is winter ahead of the liquid and warm behind it:
  every discount is a snowflake on a tick that turns into a small sun.
*/
(function () {
  const INK = "#23243A", RED = "#D8382A", BLUE = "#2346C8", CREAM = "#F3E6C8", LIGHT = "#FFD964", ICE = "#B9CCFA";
  const ID = "dwb-iw-thermo-", CY = 113, BULB = 36;
  const FACE = `<g fill="none" stroke="${CREAM}" stroke-width="3.1"><ellipse cx="-6.5" cy="-6" rx="3.9" ry="4.3"/><ellipse cx="6.5" cy="6.2" rx="3.9" ry="4.3"/><path d="M8-10.5Q1 0-8 10.5" stroke-linecap="round"/></g>`;
  const FLAKE = [0, 60, 120, 180, 240, 300].map((a) => `<path d="M0-12V-19.5M-3-19.4L0-16.4L3-19.4" transform="rotate(${a})"/>`).join("");
  const RAYS = [0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path d="M0-16.5V-20.5" transform="rotate(${a})"/>`).join("");
  const TINY = "M0-3V3M-2.6-1.5L2.6 1.5M2.6-1.5L-2.6 1.5";

  window.DiscountWidgets.bar.scene("iw-thermo", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700&display=swap",
    look: { ink: "#FBF4E4", nobgInk: INK, accent: LIGHT, nobgAccent: "#CF3023", paper: BLUE, font: "'Fraunces',Georgia,serif", weight: 700, size: 18.5 },
    layout: (W) => ({ from: 70, to: W - 46 }),

    back(s, k) {
      const { W, H } = s;
      let hills = "", caps = "";
      for (let i = 0; i < W / 74 + 1; i++) {
        const x = i * 74 + 20 * k.rnd(i, 1), h = 34 + 26 * k.rnd(i, 2), w = 48 + 14 * k.rnd(i, 3), y = 142;
        hills += `M${k.f(x - w)} ${y}L${k.f(x)} ${k.f(y - h)}L${k.f(x + w)} ${y}Z`;
        const c = 0.32;
        caps += `M${k.f(x)} ${k.f(y - h)}L${k.f(x + w * c)} ${k.f(y - h * (1 - c))}L${k.f(x + w * c * 0.35)} ${k.f(y - h * 0.74)}L${k.f(x - w * c * 0.2)} ${k.f(y - h * 0.64)}L${k.f(x - w * c)} ${k.f(y - h * (1 - c))}Z`;
      }
      return `<defs><radialGradient id="${ID}cl"><stop offset="0" stop-color="#FFF" stop-opacity=".13"/><stop offset="1" stop-color="#FFF" stop-opacity="0"/></radialGradient><filter id="${ID}grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 .05 0 0 0 0 .08 0 0 0 0 .3 0 0 0 -1.4 .9"/></filter></defs>
<rect width="${W}" height="${H}" fill="${BLUE}"/><ellipse cx="${k.f(W * 0.8)}" cy="70" rx="170" ry="70" fill="url(#${ID}cl)"/><path d="${hills}" fill="#1D3BAE"/><path d="${caps}" fill="#6E89E6" fill-opacity=".55"/><rect y="141" width="${W}" height="43" fill="#1C39A8"/><rect width="${W}" height="${H}" filter="url(#${ID}grain)" opacity=".4"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x, p } = s, end = W - 15;
      const line = s.nobg ? "#8A7F68" : "none", hot = s.maxed ? 1 : 0;
      // Snow ahead of the liquid, warm air behind it.
      let snow = "", heat = "";
      for (let i = 0; i < W / 13; i++) {
        const gx = 8 + ((i * 13 + 9 * Math.sin(t * 0.0007 + i)) % W), q = (t * (0.000045 + 0.00004 * k.rnd(i, 2)) + k.rnd(i, 3)) % 1, on = k.clamp((gx - x - 16) / 36) * k.clamp(q * 6) * k.clamp((1 - q) * 6);
        if (on > 0.05) snow += `<path d="${TINY}" transform="translate(${f(gx)} ${f(46 + 88 * q)}) rotate(${f(i * 40 + t * 0.01)}) scale(${(0.7 + 0.6 * k.rnd(i, 4)).toFixed(2)})" stroke-opacity="${(on * 0.9).toFixed(2)}"/>`;
      }
      for (let gx = 84, i = 0; gx < x - 8; gx += 17, i++) {
        if (s.tiers.some((q) => Math.abs(q.x - gx) < 21)) continue;
        const q = (t * 0.00028 + k.rnd(i, 5)) % 1, y = 94 - 26 * q, a = 1.5 * Math.sin(t * 0.002 + i);
        heat += `<path d="M${f(gx)} ${f(y)}q${f(4.5 + a)}-4.5 0-9t0-9" stroke-opacity="${(0.85 * Math.sin(Math.PI * q)).toFixed(2)}"/>`;
      }
      let small = "";
      for (let i = 0, gx = s.from; gx <= s.to + 0.5; gx = s.from + (++i * (s.to - s.from)) / Math.round((s.to - s.from) / 13)) small += `M${f(gx)} 132V${i % 5 ? 135.5 : 138}`;
      const ticks = s.tiers.map((q) => {
        const on = q.reached, c = on ? "#A3301F" : s.nobg ? "#3B57B5" : BLUE, z = (s.tiers.length > 4 && W < 420 ? 0.84 : 1) * (q.last ? 1.08 : 1) * q.pop;
        return `<path d="M${f(q.x)} 98V84" stroke="${on ? (s.nobg ? "#E0A100" : LIGHT) : s.nobg ? "#7F93D6" : CREAM}" stroke-width="4" stroke-linecap="round"/>
<g transform="translate(${f(q.x)} 68) scale(${z.toFixed(3)})"><g transform="rotate(${f(on ? t * 0.012 : Math.sin(t * 0.0012 + q.x) * 6)})" fill="none" stroke="${on ? "#F6B92B" : s.nobg ? "#7F93D6" : ICE}" stroke-width="${on ? 3.4 : 2}" stroke-linecap="round">${on ? RAYS : FLAKE}</g><circle r="13" fill="${on ? LIGHT : "#EAF0FF"}" stroke="${on ? "#F6B92B" : s.nobg ? "#7F93D6" : ICE}" stroke-width="2"/><path d="M-8.6-4.4A9.6 9.6 0 0 1-3-9.2" fill="none" stroke="#FFF" stroke-width="1.8" stroke-linecap="round"/><g transform="scale(${q.truck ? 0.74 : 0.82})">${q.truck ? k.truck(c, 2.2) : k.percent(c, 2.5)}</g></g>`;
      }).join("");
      const next = s.tiers.find((q) => q.next);
      // The liquid: a round front that swells a little, with bubbles running along.
      const front = x + 1.2 * Math.sin(t * 0.003) + 3, wave = 1.1 + 1.4 * s.mv;
      let bubbles = "";
      const len = x - BULB - 26;
      for (let i = 0; i < Math.min(18, len / 20); i++) {
        const q = (k.rnd(i, 6) + t * 0.00004 * (1 + k.rnd(i, 7))) % 1;
        bubbles += `<circle cx="${f(BULB + 24 + q * len)}" cy="${f(CY + 4.4 * Math.sin(i * 2.3 + t * 0.002))}" r="${f(1 + 1.3 * k.rnd(i, 8))}"/>`;
      }
      const beat = 1 + 0.025 * Math.sin(t * 0.004) + 0.05 * s.mv * Math.sin(t * 0.02), shake = hot * Math.sin(t * 0.05) * (s.burst ? 1.2 : 0.25);
      let steam = "";
      if (hot) for (let i = 0; i < 5; i++) {
        const q = (t * 0.0005 + i / 5) % 1;
        steam += `<circle cx="${f(end - 4 + 7 * Math.sin(q * 5 + i))}" cy="${f(94 - 34 * q)}" r="${f(2 + 4 * q)}" fill="${s.nobg ? "#C9D2EE" : "#FFF"}" fill-opacity="${(0.55 * (1 - q)).toFixed(2)}"/>`;
      }
      const tube = `M${BULB} 97H${end - 15}A16 16 0 0 1 ${end - 15} 129H${BULB}Z`;
      return `<defs><radialGradient id="${ID}glow"><stop offset="0" stop-color="#FF9A4A" stop-opacity=".95"/><stop offset="1" stop-color="#FF9A4A" stop-opacity="0"/></radialGradient></defs>
<g fill="none" stroke="${s.nobg ? "#9DB1EE" : "#DDE7FF"}" stroke-width="1.3" stroke-linecap="round">${snow}</g><g fill="none" stroke="${s.nobg ? "#EE7A2E" : "#FFB36B"}" stroke-width="2.4" stroke-linecap="round">${heat}</g>
<ellipse cx="${f(W / 2)}" cy="140" rx="${f(W / 2 - 16)}" ry="3.4" fill="#0E1F66" fill-opacity="${s.nobg ? 0.12 : 0.4}"/><path d="${small}" stroke="${s.nobg ? "#8A93BC" : CREAM}" stroke-width="1.8" stroke-linecap="round" stroke-opacity=".75"/>
${ticks}${steam}<g transform="translate(0 ${f(shake)})">
<g fill="${CREAM}" stroke="${line}" stroke-width="1.6"><path d="${tube}"/><circle cx="${BULB}" cy="${CY}" r="27"/></g><path d="M${BULB} 98H${BULB + 40}V128H${BULB}Z" fill="${CREAM}"/>
<path d="M${BULB} 128.4H${end - 15}A15 15 0 0 0 ${end - 3} 121Q${end - 16} 124 ${BULB + 24} 123.6Z" fill="#CDB991" fill-opacity=".75"/><path d="M${BULB} 104H${end - 15}A9 9 0 0 1 ${end - 15} 122H${BULB}Z" fill="#DCCBA4"/>
${next ? `<path d="M${f(Math.min(front + 14, next.x))} ${CY}H${f(next.x)}" stroke="${RED}" stroke-opacity=".55" stroke-width="3" stroke-linecap="round" stroke-dasharray=".1 8" stroke-dashoffset="${f(-(t * 0.008) % 8)}"/><path d="M${f(next.x)} 94V132" stroke="${BLUE}" stroke-width="2.4" stroke-dasharray="5 4" stroke-opacity="${(0.65 + 0.3 * Math.sin(t * 0.004)).toFixed(2)}"/>` : ""}
<circle cx="${f(front - 4)}" cy="${CY}" r="25" fill="url(#${ID}glow)" fill-opacity="${(0.55 + 0.15 * Math.sin(t * 0.005) + 0.3 * s.mv).toFixed(2)}"/>
<path d="M${BULB} 104H${f(front - 9)}C${f(front + wave)} 104 ${f(front + wave)} 122 ${f(front - 9)} 122H${BULB}Z" fill="${RED}"/><path d="M${BULB} 118.4H${f(front - 8)}Q${f(front - 5)} 118.4 ${f(front - 3.6)} 117Q${f(front - 6)} 122 ${f(front - 10)} 122H${BULB}Z" fill="#8E1C14" fill-opacity=".45"/><path d="M${BULB + 26} 107.6H${f(Math.max(BULB + 27, front - 12))}" stroke="#FF9C86" stroke-width="2.2" stroke-linecap="round" stroke-opacity=".85"/><g fill="#FFC0A8" fill-opacity=".8">${bubbles}</g>
<g transform="translate(${BULB} ${CY}) scale(${beat.toFixed(3)})"><circle r="21" fill="${RED}"/><path d="M19.6 7.6A21 21 0 0 1-15 14.7A24 24 0 0 0 19.6 7.6Z" fill="#8E1C14" fill-opacity=".5"/><path d="M-15.5-7.5A17 17 0 0 1-5-16.4" fill="none" stroke="#FFB3A2" stroke-width="2.6" stroke-linecap="round"/>${FACE}</g></g>
${k.confetti(s, s.to, 72, [RED, "#FFC93C", CREAM, "#7FC8F8", "#F0508A"])}`;
    },
  });
})();
