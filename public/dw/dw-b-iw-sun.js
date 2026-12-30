/*
  Cart layout of iw-sun ("Pastel sun"): the sun with its percent face rolls up an
  arc to the right and grows. The hills and flowers behind it are in full colour,
  the land ahead is still pale. Every discount is a cloud that the sun lights up.
*/
(function () {
  const INK = "#23243A", ACC = "#2346C8", GOLD = "#F6B92B", LIGHT = "#FFD964", CREAM = "#F3E6C8", RED = "#D8382A";
  const ID = "dwb-iw-sun-", GROUND = 139;
  const STAR = "M50 12L56.5 27.9L72.7 14.7L67.4 34.9L87.3 33L72.8 46.7L89.6 55.7L70.9 59.6L79.5 75.5L62.4 69.3L60.7 86.5L50 73L38.2 90.3L37.6 69.3L19 76.8L29.1 59.6L10.4 55.7L27.2 46.7L14.5 33.8L32.6 34.9L29.5 18L43.5 27.9Z";
  const FACE = `<g fill="none" stroke="${CREAM}" stroke-width="3.1"><ellipse cx="-6.5" cy="-6" rx="3.9" ry="4.3"/><ellipse cx="6.5" cy="6.2" rx="3.9" ry="4.3"/><path d="M8-10.5Q1 0-8 10.5" stroke-linecap="round"/></g>`;
  const CLOUD = "M-17 11C-28 11-29-2-19-3C-20-13-8-17-3-10C2-18 15-15 15-5C26-6 29 11 17 11Z";
  const BLOOMS = [LIGHT, "#FFF7E4", "#F0A8B8", "#8FB6F2"];

  // Height of the sun: up in a long arc, just past the top at the end.
  const lane = (q) => 100 - 25 * Math.sin(q * 2);

  // A strip of hills across W, written around `ox`.
  function hills(W, y, a, len, shift, ox) {
    let d = `M${(-6 - ox).toFixed(1)} ${GROUND + 3}V${y}`;
    for (let x = -6; x <= W + 12; x += 12) d += `L${(x - ox).toFixed(1)} ${(y - a * Math.sin((x + shift) / len) - a * 0.4 * Math.sin((x + shift) / len * 2.3 + 1)).toFixed(1)}`;
    return `${d}V${GROUND + 3}Z`;
  }

  window.DiscountWidgets.bar.scene("iw-sun", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700&display=swap",
    look: { ink: INK, accent: ACC, paper: "#FBE6D6", font: "'Fraunces',Georgia,serif", weight: 700, size: 18.5 },
    layout: (W) => ({ from: 42, to: W - 52 }),

    back(s) {
      const { W, H } = s;
      return `<defs><linearGradient id="${ID}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F9D3C4"/><stop offset=".62" stop-color="#FDF1DC"/></linearGradient><filter id="${ID}grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 -1.4 .9"/></filter></defs>
<rect width="${W}" height="${H}" fill="url(#${ID}sky)"/><rect y="${GROUND}" width="${W}" height="60" fill="#F9D0C1"/><rect width="${W}" height="${H}" filter="url(#${ID}grain)" opacity=".4"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x, p } = s;
      const y = lane(p) + Math.sin(t * 0.0018) * 1.2, size = (0.7 + 0.22 * k.ease(p)) * (s.top && s.burst.age < 560 ? 1 + 0.12 * Math.sin((Math.PI * s.burst.age) / 560) : 1);
      // Colour comes with the sun: a second, bright copy of the land fades out just ahead of
      // it. The copy moves and not the gradient, so two bars on a page can share the ids.
      const lit = (id, c) => `<linearGradient id="${ID}${id}" gradientUnits="userSpaceOnUse" x1="-6" x2="62" y1="0" y2="0"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>`;
      const front = x + 70 * k.ease((p - 0.85) / 0.15), far = (ox) => hills(W, 117, 9, 52, 30, ox), near = (ox) => hills(W, 127, 6, 74, 160, ox);
      let arc = "";
      for (let i = 0; i <= 40; i++) arc += `${i ? "L" : "M"}${f(s.from + (i / 40) * (s.to - s.from))} ${f(lane(i / 40))}`;
      let rays = "";
      const turn = (x - s.from) * 0.9 + t * 0.006, R = 40 * size;
      if (s.maxed) for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2 + t * 0.0002, r = R + 5 + 1.6 * Math.sin(t * 0.004 + i * 2), l = i % 2 ? 4 : 7;
        rays += `M${f(x + Math.cos(a) * r)} ${f(y + Math.sin(a) * r)}l${f(Math.cos(a) * l)} ${f(Math.sin(a) * l)}`;
      }
      let stems = "", blooms = "";
      for (let i = 0; i < W / 15; i++) {
        const gx = 8 + i * 15 + 8 * k.rnd(i, 1), g = k.ease((x - gx + 22) / 44) * (p > 0 ? 1 : 0), h = 4 + (5 + 7 * k.rnd(i, 2)) * g, sway = Math.sin(t * 0.0016 + i) * g * 1.4;
        stems += `M${f(gx)} ${GROUND + 1}q0 ${f(-h * 0.6)} ${f(sway)} ${f(-h)}`;
        if (g > 0.3) {
          const r = 3.2 * k.back(k.clamp((g - 0.3) / 0.7));
          blooms += `<g transform="translate(${f(gx + sway)} ${f(GROUND - h)}) scale(${(r / 3.2).toFixed(2)})"><path d="M0-3.6V3.6M-3.6 0H3.6M-2.5-2.5L2.5 2.5M2.5-2.5L-2.5 2.5" stroke="${BLOOMS[i % 4]}" stroke-width="2.3" stroke-linecap="round"/><circle r="1.4" fill="${i % 4 ? GOLD : RED}"/></g>`;
        }
      }
      const small = s.tiers.length > 4 && W < 420 ? 0.72 : 0.96;
      const clouds = s.tiers.map((q, i) => {
        const on = q.reached, z = small * (q.last ? 1.12 : 1) * q.pop, bob = Math.sin(t * 0.0015 + i * 2) * 1.2, c = on ? ACC : "#5B5F84";
        return `<g transform="translate(${f(q.x)} ${f(113 + bob)}) scale(${z.toFixed(3)})"><path d="${CLOUD}" transform="translate(0 2.6)" fill="${on ? "#C98A1E" : INK}" fill-opacity="${on ? 0.5 : 0.16}"/><path d="${CLOUD}" fill="${on ? "#FFFCF2" : "#D5D3E3"}" stroke="${on ? GOLD : "#A9A8C4"}" stroke-width="${on ? 2 : 1.2}"/><path d="M-20 7C-12 10 12 10 20 6C20 11 17 11 17 11H-17Q-20 11-20 7Z" fill="${on ? LIGHT : "#A9A8C4"}" fill-opacity=".55"/><g transform="translate(-1 -1) scale(${q.truck ? 0.86 : 0.9})">${q.truck ? k.truck(c, 2.1) : k.percent(c, 2.4)}</g></g>`;
      }).join("");
      return `<defs>${lit("far", "#F4A08F")}${lit("near", RED)}<radialGradient id="${ID}glow"><stop offset=".35" stop-color="${LIGHT}" stop-opacity=".75"/><stop offset="1" stop-color="${LIGHT}" stop-opacity="0"/></radialGradient></defs>
<path d="${far(0)}" fill="#E3CAD0"/><path d="${far(front)}" fill="url(#${ID}far)" transform="translate(${f(front)} 0)"/>
<path d="${arc}" fill="none" stroke="${s.nobg ? "#E79A8C" : RED}" stroke-opacity=".5" stroke-width="2.4" stroke-dasharray=".1 8" stroke-linecap="round"/>
${s.maxed ? "" : `<circle cx="${f(s.to)}" cy="${f(lane(1))}" r="35" fill="none" stroke="${ACC}" stroke-width="1.8" stroke-dasharray="5 4.5" stroke-opacity="${(0.42 + 0.2 * Math.sin(t * 0.004)).toFixed(2)}"/>`}
<circle cx="${f(x)}" cy="${f(y)}" r="${f(R * 1.7)}" fill="url(#${ID}glow)"/><path d="${rays}" stroke="${GOLD}" stroke-width="3" stroke-linecap="round"/>
<g transform="translate(${f(x)} ${f(y)}) scale(${size.toFixed(3)})"><g transform="rotate(${f(turn % 360)}) translate(-50 -50)"><path d="${STAR}" fill="${GOLD}" stroke="${LIGHT}" stroke-width="2" stroke-linejoin="round"/></g><circle r="19" fill="${CREAM}"/><circle r="16.2" fill="${ACC}"/><path d="M-11.5-6.5A13.4 13.4 0 0 1-3-12.8" fill="none" stroke="#FFF" stroke-opacity=".5" stroke-width="1.8" stroke-linecap="round"/><g transform="rotate(${f(s.v * 14)}) scale(.96)">${FACE}</g></g>
<path d="${near(0)}" fill="#CFA3AE"/><path d="${near(front)}" fill="url(#${ID}near)" transform="translate(${f(front)} 0)"/>
<path d="M-6 ${GROUND + 1}Q${f(W * 0.3)} ${GROUND - 4} ${f(W * 0.6)} ${GROUND}T${W + 6} ${GROUND - 1}V${s.nobg ? 143 : 148}H-6Z" fill="#F9D0C1"/>
<path d="${stems}" fill="none" stroke="#8FAE6B" stroke-width="1.8" stroke-linecap="round"/>${blooms}${clouds}
${k.confetti(s, x, 66, [GOLD, ACC, RED, "#F0A8B8", CREAM, "#7FC8F8"])}`;
    },
  });
})();
