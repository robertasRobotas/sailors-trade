/*
  Cart layout of iw-vinyl ("Vinyl record"): the record rolls to the right along
  its own sound wave, which gets its colour as it is played. Every discount is a
  note that stands above the wave.
*/
(function () {
  const BLK = "#141414", ACC = "#E8541F", CREAM = "#F3EAD6", INK = "#23243A";
  const ID = "dwb-iw-vinyl-", LINE = 139, R = 31, STEP = 7;
  const NOTE = "M0-9V4M0-9Q6-8 6-3";

  // Still parts of the record; only the label and the marks on the rim turn.
  const DISC = `<circle r="${R}" fill="${BLK}"/>${[28, 25, 22, 19, 16].map((r, i) => `<circle r="${r}" fill="none" stroke="${i % 2 ? "#4A453F" : "#36322E"}" stroke-width="${i === 2 ? 1.8 : 0.9}"/>`).join("")}`;
  const SHINE = (() => {
    const pt = (a, r) => `${(Math.cos((a * Math.PI) / 180) * r).toFixed(1)} ${(Math.sin((a * Math.PI) / 180) * r).toFixed(1)}`;
    const wedge = (a, b) => `M${pt(a, 14)}L${pt(a, R - 1)}A${R - 1} ${R - 1} 0 0 1 ${pt(b, R - 1)}L${pt(b, 14)}Z`;
    return `<path d="${wedge(-68, -36)}${wedge(112, 144)}" fill="#FFF" fill-opacity=".16"/><path d="${wedge(-58, -48)}${wedge(122, 132)}" fill="#FFF" fill-opacity=".14"/>`;
  })();

  window.DiscountWidgets.bar.scene("iw-vinyl", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700&display=swap",
    look: { ink: INK, accent: "#8A2A06", nobgAccent: "#B53A0C", paper: "#EFB765", font: "'Fraunces',Georgia,serif", weight: 700, size: 18.5 },
    layout: (W) => ({ from: 42, to: W - 46 }),

    back(s, k) {
      const { W, H } = s, cx = k.f(W * 0.5);
      return `<defs><filter id="${ID}grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 .95 0 0 0 0 .8 0 0 0 -1.4 .86"/></filter></defs><rect width="${W}" height="${H}" fill="#EFB765"/>${[[0.62, 150, "#F3C67F"], [0.46, 112, "#F6D499"], [0.3, 76, "#F9E2B6"]].map(([w, h, c]) => `<ellipse cx="${cx}" cy="${LINE}" rx="${k.f(W * w)}" ry="${h}" fill="${c}"/>`).join("")}<rect x="-2" y="${LINE + 1}" width="${W + 4}" height="${H - LINE + 1}" fill="#F3C67F"/><rect width="${W}" height="${H}" filter="url(#${ID}grain)" opacity=".2"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x } = s;
      // The wave: quiet and loud parts, always the same for the same place. Around
      // the record it dances.
      let played = "", rest = "";
      const n = Math.floor((W - 16) / STEP);
      for (let i = 0; i <= n; i++) {
        const bx = 8 + i * STEP, loud = 0.35 + 0.65 * Math.abs(Math.sin(i * 0.21 + 0.6)), near = Math.max(0, 1 - Math.abs(bx - x) / 75);
        const on = s.maxed || (s.p > 0 && bx <= x), dance = on ? Math.sin(t * 0.0045 + i * 1.7) * (2 + 7 * near * (0.35 + s.mv)) : 0;
        const h = Math.max(4, (7 + 36 * loud * (0.35 + 0.65 * k.rnd(i, 2))) * (on ? 1 : 0.72) + dance), bar = `M${bx} ${LINE - 4}v${f(-h)}`;
        if (on) played += bar; else rest += bar;
      }
      const notes = s.tiers.map((q, i) => {
        const r = q.last ? 15 : 13, y = 61 + (q.last ? 1 : 0), hop = q.reached ? Math.sin(t * 0.003 + i * 1.4) * 1.5 : 0;
        const head = q.reached ? ACC : s.nobg ? "#FFF" : "#FBEBCB", line = q.reached ? BLK : "#8A6234", c = q.reached ? "#FFF" : "#6B4520";
        return `<g transform="translate(${f(q.x)} 0)"><path d="M${-r} ${f(y + hop + 3)}V${LINE - 2}" stroke="${line}" stroke-width="2.8" stroke-linecap="round"/><path d="M${-r} ${LINE - 2}q1-13 11-18q7-4 5-13q6 11-3 19q-9 5-13 12z" fill="${line}"/><g transform="translate(0 ${f(y + hop)}) rotate(-20) scale(${q.pop.toFixed(3)})">${q.reached ? `<ellipse rx="${r + 6}" ry="${r + 4}" fill="${ACC}" fill-opacity=".2"/>` : ""}<ellipse rx="${r + 2.5}" ry="${r - 1.5}" fill="${head}" stroke="${line}" stroke-width="2"/><g transform="rotate(20) scale(${q.truck ? 0.78 : 0.92})">${q.truck ? k.truck(c, 2.3) : k.percent(c, 2.7)}</g></g></g>`;
      }).join("");
      // Small notes fly up while it plays.
      let tune = "";
      const loudness = Math.max(s.mv, s.burst ? k.clamp(1 - s.burst.age / 2600) : 0);
      if (loudness > 0.06) for (let i = 0; i < 4; i++) {
        const q = (t * 0.0006 + i / 4) % 1, nx = x - 30 - 34 * q - 8 * k.rnd(i, 5), ny = 112 - 50 * q;
        tune += `<g transform="translate(${f(nx)} ${f(ny)}) rotate(${f(Math.sin(t * 0.004 + i) * 14)}) scale(${(0.8 + 0.5 * k.rnd(i, 6)).toFixed(2)})" opacity="${(Math.sin(q * Math.PI) * Math.min(1, loudness * 2)).toFixed(2)}"><path d="${NOTE}" fill="none" stroke="${BLK}" stroke-width="1.7" stroke-linecap="round"/><ellipse cx="-3" cy="4.5" rx="3.6" ry="2.7" fill="${BLK}" transform="rotate(-18 -3 4.5)"/></g>`;
      }
      // It rolls without slipping: the angle is the distance over the radius.
      const spin = (((x - s.from) / R) * 180) / Math.PI, beat = s.burst && s.burst.age < 520 ? 1 + 0.07 * Math.sin((Math.PI * s.burst.age) / 520) : 1;
      return `${s.nobg ? "" : `<path d="${rest}" stroke="#FFF6E0" stroke-opacity=".55" stroke-width="4.2" stroke-linecap="round" transform="translate(1.2 1)"/>`}<path d="${rest}" stroke="${s.nobg ? "#E5CDA4" : "#D79F4C"}" stroke-width="4.2" stroke-linecap="round"/><path d="${played}" stroke="${ACC}" stroke-width="4.2" stroke-linecap="round"/>
<path d="M0 ${LINE}H${W}" stroke="#B9782E" stroke-width="2"/><path d="M0 ${LINE}H${s.maxed ? W : f(x)}" stroke="${BLK}" stroke-width="3"/>${notes}${tune}
<ellipse cx="${f(x + 2)}" cy="${LINE + 1}" rx="20" ry="2.4" fill="#3A2210" fill-opacity=".4"/>
<g transform="translate(${f(x)} ${LINE - 1}) scale(${beat.toFixed(3)}) translate(0 ${-R})">${DISC}<g transform="rotate(${f(spin)})"><path d="M0-${R - 2}A${R - 2} ${R - 2} 0 0 1 12-${f(Math.sqrt((R - 2) ** 2 - 144))}" fill="none" stroke="${CREAM}" stroke-opacity=".5" stroke-width="1.5" stroke-linecap="round"/><circle r="13" fill="${ACC}"/><circle r="11.4" fill="none" stroke="${CREAM}" stroke-opacity=".5" stroke-width=".8"/><g transform="scale(.8)">${k.percent(CREAM, 2.8)}</g></g>${SHINE}<circle r="1.5" fill="${BLK}"/></g>
${k.confetti(s, s.to - 6, 74, [ACC, "#FFC93C", INK, "#7FC8F8", "#F0508A"])}`;
    },
  });
})();
