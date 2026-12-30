/*
  Cart layout of iw-cow ("Cow abduction"): the saucer flies to the right over a
  night field with the cow in its beam, past a hay bale for every discount. The
  last one is the barn; there the cow goes on board.
*/
(function () {
  const RED = "#D8382A", CREAM = "#F3E6C8", GLOW = "#FFD964", INK = "#26262C", HAY = "#F2C14E";
  const ID = "dwb-iw-cow-", GROUND = 137;

  // Head to the right, 0,0 is the middle of the body, hooves at y 18.
  const BODY = `<path d="M-24-8Q-24-14-16-14H12Q18-14 20-10L24-16Q30-20 34-16L38-12Q40-4 34-2L26-2Q22 4 18 8L12 10H-12L-18 8Q-24 4-24-2Z" fill="${CREAM}" stroke="${INK}" stroke-width="1.1" stroke-linejoin="round"/><path d="M-14-13.4Q-5-10-8 0Q-14 3-18-6Q-18-11-14-13.4ZM12-13Q17-13 18-8Q15-3 11-6Q8-10 12-13Z" fill="${INK}"/><path d="M34-13.5L38-12Q40-4 34-2Q31-6 34-13.5Z" fill="#F0A8B8"/><circle cx="36.3" cy="-7" r=".9" fill="${INK}"/><circle cx="30.5" cy="-11.5" r="1.5" fill="${INK}"/><path d="M25-15L20-18L23-11Z" fill="${INK}"/><path d="M28-18L29-23M33-16.5L36-21" stroke="${CREAM}" stroke-width="2.2" stroke-linecap="round"/><path d="M-9 9.5Q-6 14-3 9.5Z" fill="#F0A8B8"/><path d="M20-3Q22 1 25-1.5" fill="none" stroke="${RED}" stroke-width="2.2"/><circle cx="23" cy="1.8" r="2.2" fill="${GLOW}"/>`;
  // Only the head, for the ride home: at the same place as in BODY.
  const HEAD = `<path d="M16 4V-4L24-16Q30-20 34-16L38-12Q40-4 34-2L28-1V4Z" fill="${CREAM}" stroke="${INK}" stroke-width="1.1" stroke-linejoin="round"/><path d="M34-13.5L38-12Q40-4 34-2Q31-6 34-13.5Z" fill="#F0A8B8"/><circle cx="30.5" cy="-11.5" r="1.6" fill="${INK}"/><path d="M25-15L20-18L23-11Z" fill="${INK}"/><path d="M28-18L29-23M33-16.5L36-21" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`;
  // Dome, hull and shade of the saucer; 0,0 is the middle of the hull.
  const HULL = `<ellipse rx="46" ry="11" fill="#B7BDD6"/><path d="M-46 0A46 11 0 0 0 46 0Q24 6 0 6T-46 0Z" fill="#7C84A8"/><path d="M-38-3.5Q-20-8.5 0-8.7" fill="none" stroke="#EEF0FA" stroke-width="1.8" stroke-linecap="round"/><ellipse cy="9" rx="15" ry="3.4" fill="${GLOW}"/>`;

  window.DiscountWidgets.bar.scene("iw-cow", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700&display=swap",
    look: { ink: "#FBF4E4", nobgInk: "#23243A", accent: GLOW, nobgAccent: "#C22F1E", paper: "#1E2350", font: "'Fraunces',Georgia,serif", weight: 700, size: 18.5 },
    layout: (W) => ({ from: 46, to: W - 50 }),

    back(s, k) {
      const { W, H } = s, f = k.f, mx = W * 0.62;
      let trees = "";
      for (let i = 0; i < W / 17; i++) { const tx = i * 17 + 8 * k.rnd(i, 1), r = 4 + 4 * k.rnd(i, 2); trees += `<ellipse cx="${f(tx)}" cy="${f(125 - r)}" rx="${f(r + 3)}" ry="${f(r + 2)}"/>`; }
      return `<defs><linearGradient id="${ID}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A1E48"/><stop offset=".75" stop-color="#3A3F7E"/></linearGradient><filter id="${ID}grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="11"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 -1.4 .86"/></filter></defs>
<rect width="${W}" height="${H}" fill="url(#${ID}sky)"/><circle cx="${f(mx)}" cy="68" r="19" fill="#FFF" fill-opacity=".06"/><circle cx="${f(mx)}" cy="68" r="12" fill="${CREAM}"/><circle cx="${f(mx - 4)}" cy="65" r="2.6" fill="#D9C9A4"/><circle cx="${f(mx + 4)}" cy="71" r="1.8" fill="#D9C9A4"/>
<path d="M0 120Q${f(W * 0.2)} 98 ${f(W * 0.44)} 116T${W} 110V${H}H0Z" fill="#2A3560"/><g fill="#26403F">${trees}</g><path d="M0 124Q${f(W * 0.3)} 118 ${f(W * 0.6)} 124T${W} 122V${H}H0Z" fill="#34523A"/><path d="M0 134Q${f(W * 0.4)} 131 ${W} 134V${H}H0Z" fill="#3F5E34"/><rect width="${W}" height="${H}" filter="url(#${ID}grain)" opacity=".1"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x, p } = s, onto = s.maxed ? W + 4 : s.p > 0 ? x : -9;
      let stars = "";
      for (let i = 0; i < W / 22; i++) stars += `<circle cx="${f(W * k.rnd(i, 1))}" cy="${f(46 + 52 * k.rnd(i, 2))}" r="${f(0.7 + 0.8 * k.rnd(i, 3))}" opacity="${(0.35 + 0.65 * Math.abs(Math.sin(t * 0.0012 + i))).toFixed(2)}"/>`;
      // The fence stands in the dark until the saucer has flown over it.
      const dim = s.nobg ? "#B9B49A" : "#22392B", lit = s.nobg ? "#8A6A3E" : "#C9AE7C";
      const rails = (a, b) => { let d = `M${f(a)} 123H${f(b)}M${f(a)} 129.5H${f(b)}`; for (let px = Math.ceil((a - 10) / 29) * 29 + 10; px <= b; px += 29) d += `M${px} 118V${GROUND + 1}`; return d; };
      let tufts = "";
      for (let i = 0; i < W / 24; i++) { const gx = i * 24 + 16 * k.rnd(i, 6); tufts += `M${f(gx)} ${GROUND + 3}l-3-6M${f(gx + 2)} ${GROUND + 3}v-7M${f(gx + 4)} ${GROUND + 3}l3-6`; }

      const marks = s.tiers.map((q) => {
        const on = q.reached, icon = (c, z) => `<g transform="scale(${z})">${q.truck ? k.truck(c, 2.5) : k.percent(c, 2.8)}</g>`;
        if (q.last) {
          const wall = on ? RED : s.nobg ? "#B98A84" : "#7A3036", trim = on ? "#FFF6DF" : s.nobg ? "#FFF" : "#C9A9A0";
          return `<g transform="translate(${f(q.x)} ${GROUND + 1}) scale(${(1 + (q.pop - 1) * 0.4).toFixed(3)})">${on ? `<ellipse cy="1" rx="36" ry="4" fill="${GLOW}" fill-opacity=".4"/>` : ""}<path d="M-24 0V-25L-15-36L0-43L15-36L24-25V0Z" fill="${wall}"/><path d="M-19 0V-22M-14 0V-29M14 0V-29M19 0V-22" stroke="${INK}" stroke-opacity=".22"/><path d="M-27-23L-16-37.5L0-45L16-37.5L27-23" fill="none" stroke="${on ? "#4A2028" : INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cy="-18" r="13.4" fill="${on ? GLOW : s.nobg ? "#FFF" : "#3B2238"}" stroke="${trim}" stroke-width="2"/><g transform="translate(0 -18)">${icon(on || s.nobg ? INK : CREAM, q.truck ? 0.82 : 0.92)}</g></g>`;
        }
        const c = on ? HAY : s.nobg ? "#E9E3CC" : "#4B5A3C", edge = on ? "#B97F22" : s.nobg ? "#9A9276" : "#8DA072", ic = on ? INK : s.nobg ? "#6B6448" : "#E4E8CC";
        return `<g transform="translate(${f(q.x)} ${GROUND - 13})">${on ? `<ellipse cy="14" rx="23" ry="3.6" fill="${GLOW}" fill-opacity=".45"/>` : ""}<g transform="translate(0 14) scale(${q.pop.toFixed(3)}) translate(0 -14)"><path d="M0-15H7A9 15 0 0 1 7 15H0Z" fill="${edge}"/><circle r="15" fill="${c}" stroke="${edge}" stroke-width="1.8"/><path d="M-11.5 3A12 12 0 0 1 3-11.5M11.5-3A12 12 0 0 1-3 11.5" fill="none" stroke="${edge}" stroke-width="1.3" stroke-linecap="round"/><path d="M-15 6l-3 2M-13 10l-4 4M13 11l4 3" stroke="${edge}" stroke-width="1.3" stroke-linecap="round"/>${icon(ic, q.truck ? 0.72 : 0.86)}</g></g>`;
      }).join("");

      // Taking off lifts the cow; at the last mark it is drawn into the saucer.
      const lift = k.ease(p / 0.09), aboard = s.maxed ? k.ease((s.top ? s.burst.age : 1e9) / 900) : 0;
      const sx = x + Math.sin(t * 0.0013) * 2, sy = 66 + Math.sin(t * 0.0021) * 1.6 - 2 * aboard;
      const hw = 27 + 3 * lift, shine = 1 - aboard, cy = k.lerp(k.lerp(GROUND - 13, 95 + Math.sin(t * 0.0018) * 1.8, lift), 62, aboard), cz = 0.76 * (1 - 0.8 * aboard);
      const kick = (i) => Math.sin(t * 0.004 + i * 1.7) * 7 * lift + Math.sin(t * 0.014 + i * 2) * 13 * s.mv;
      const leg = (lx, i) => `<path d="M${lx} 7V17" transform="rotate(${f(kick(i))} ${lx} 7)" stroke="${CREAM}" stroke-width="4.4"/><path d="M${lx} 16.5V18" transform="rotate(${f(kick(i))} ${lx} 7)" stroke="${INK}" stroke-width="4.4"/>`;
      const cow = aboard >= 1 ? "" : `<g transform="translate(${f(sx - 3)} ${f(cy)}) rotate(${f(Math.sin(t * 0.0023) * 5 * lift - s.v * 9)}) scale(${cz.toFixed(3)})"><path d="M-23-7Q-30-${f(4 + 5 * lift)}-30 ${f(6 - 9 * lift + Math.sin(t * 0.005) * 2)}" fill="none" stroke="${CREAM}" stroke-width="2.4" stroke-linecap="round"/>${leg(-15.5, 0)}${leg(-9, 1)}${leg(9, 2)}${leg(15, 3)}${BODY}</g>`;
      let rings = "", lights = "";
      for (let i = 0; i < 3 && shine > 0; i++) { const q = (1 - ((t * 0.00035 + i / 3) % 1)), w = k.lerp(12, hw, q); rings += `<ellipse cx="${f(sx)}" cy="${f(k.lerp(sy + 9, GROUND, q))}" rx="${f(w - 2)}" ry="${f(w * 0.1)}" opacity="${(0.75 * shine * Math.min(1, (1 - q) * 5)).toFixed(2)}"/>`; }
      for (let i = -2; i <= 2; i++) lights += `<circle cx="${i * 15}" cy="${f(3.5 - Math.abs(i) * 1.1)}" r="2.8" fill="${(Math.floor(t / 260) + i + 2) % 5 === 0 ? "#FFF3B0" : RED}"/>`;
      const flash = s.top && s.burst.age < 700 ? 1 - s.burst.age / 700 : 0;
      const passenger = aboard > 0.75 ? `<g transform="translate(${f(-17.5 + Math.sin(t * 0.0016) * 1.5)} ${f(-7.5 + 14 * (1 - k.ease((aboard - 0.75) * 4)))}) scale(.64)">${HEAD}</g>` : "";
      return `<defs><linearGradient id="${ID}beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE99A" stop-opacity=".95"/><stop offset="1" stop-color="${GLOW}" stop-opacity=".62"/></linearGradient></defs>
<g fill="${s.nobg ? "#C99A2B" : CREAM}">${stars}</g>${s.nobg ? `<path d="M0 136Q${f(W * 0.4)} 132 ${W} 136V143H0Z" fill="#5E8550"/>` : ""}
<path d="${rails(-4, W + 4)}" stroke="${dim}" stroke-width="2.4" fill="none"/>${onto > 0 ? `<path d="${rails(0, onto)}" stroke="${lit}" stroke-width="2.4" fill="none"/>` : ""}
${shine > 0.01 ? `<g opacity="${shine.toFixed(2)}"><path d="M${f(sx - 11)} ${f(sy + 6)}H${f(sx + 11)}L${f(x + hw)} ${GROUND}Q${f(x)} ${GROUND + 6} ${f(x - hw)} ${GROUND}Z" fill="url(#${ID}beam)"/></g><g fill="none" stroke="#FFF8DC" stroke-width="1.1">${rings}</g>` : ""}
${marks}<path d="${tufts}" stroke="${s.nobg ? "#3F6B38" : "#6E9157"}" stroke-width="1.5" stroke-linecap="round"/>
${cow}${flash ? `<circle cx="${f(sx)}" cy="${f(sy)}" r="${f(20 + 34 * (1 - flash))}" fill="#FFF6CC" fill-opacity="${(flash * 0.75).toFixed(2)}"/>` : ""}
<g transform="translate(${f(sx)} ${f(sy)}) rotate(${f(s.v * 7 + Math.sin(t * 0.0013) * 1.5)}) scale(.84)"><path d="M-17-5Q-17-25 0-25T17-5Z" fill="#7FC8A0"/>${passenger}<path d="M-17-5Q-17-25 0-25T17-5Z" fill="#BFF0D2" fill-opacity=".28"/><path d="M-11-10Q-10-18-4-20.5" fill="none" stroke="#E9FFF2" stroke-width="2" stroke-linecap="round"/>${HULL}${lights}</g>
${k.confetti(s, s.to - 8, 76, [RED, GLOW, "#7FC8A0", "#F0508A", CREAM])}`;
    },
  });
})();
