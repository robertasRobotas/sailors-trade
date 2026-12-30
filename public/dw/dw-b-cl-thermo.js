/*
  Cart layout of cl-thermo ("Zipper"): one zipper across a pale jacket. The slider
  runs to the right and closes the teeth behind it; ahead of it the jacket is open
  and shows its yellow lining. Every discount is a snap button: waiting on the
  lining, and pressed onto the closed zipper once the slider has passed.
*/
(function () {
  const INK = "#1A1A1A", ACC = "#F7C948", PANEL = "#ECEAE1", TAPE = "#D9D6CA";
  const ID = "dwb-cl-thermo-", Y = 93;

  window.DiscountWidgets.bar.scene("cl-thermo", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&display=swap",
    look: { ink: INK, accent: "#855500", paper: "#F7F5EE", font: "'Fraunces',Georgia,serif", weight: 700, italic: true, size: 19, wide: 0.52 },
    layout: (W) => ({ from: 34, to: W - 72 }),

    // Woven cloth between a stitched collar and a hem.
    back(s) {
      const { W, H } = s;
      return `<defs><pattern id="${ID}weave" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 1H4M1 0V4" stroke="#CFCBBB" stroke-opacity=".45" stroke-width=".7"/></pattern><linearGradient id="${ID}fold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8C8672" stop-opacity=".2"/><stop offset="1" stop-color="#8C8672" stop-opacity="0"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="#F7F5EE"/><rect y="42" width="${W}" height="101" fill="${PANEL}"/><rect y="42" width="${W}" height="101" fill="url(#${ID}weave)"/><rect y="42" width="${W}" height="7" fill="url(#${ID}fold)"/>
<path d="M0 42H${W}M0 143H${W}" stroke="#C4C0B2" stroke-width="1.2"/><path d="M0 38.5H${W}M0 146.5H${W}" stroke="#B5B1A3" stroke-width="1" stroke-dasharray="4 3"/>`;
    },

    draw(s, k) {
      const { f, clamp } = k, { W, t, p } = s, end = W + 12;
      const near = Math.min(...s.tiers.map((q, i) => (i ? q.x - s.tiers[i - 1].x : 99)));
      // The slider keeps a little ahead of s.x, so a button that has just been
      // reached is free; at the very end it runs on to the stop.
      const last = k.ease((p - 0.9) / 0.1), lead = Math.min(25, near * 0.3) * k.ease(p / 0.1), x = s.x + k.lerp(lead, 33, last), mouth = x + 14;
      // Two carts on one page (page and drawer) must not share this clip.
      const openId = `${ID}open${W}-${Math.round(x * 10)}`;
      const wide = 27 * (1 - last), breath = Math.sin(t * 0.0016) * 0.8;
      const gap = (q) => (q <= mouth ? 0 : (wide + breath * (1 - last)) * (1 - Math.exp(-(q - mouth) / 30)));
      const slope = (q) => (q <= mouth ? 0 : (wide / 30) * Math.exp(-(q - mouth) / 30));

      // Edge of the tape on one side (-1 above, 1 below), `d` px out from the teeth.
      const edge = (side, d, from = -12) => {
        const pts = [[from, Y + side * d], [mouth, Y + side * d]];
        for (let q = mouth + 5; q < end; q += q < mouth + 60 ? 6 : 24) pts.push([q, Y + side * (d + gap(q))]);
        pts.push([end, Y + side * (d + gap(end))]);
        return pts;
      };
      const tape = (side) => `<path d="${k.line(edge(side, 9))}" fill="none" stroke="#6E6853" stroke-opacity=".16" stroke-width="20" transform="translate(0 2.5)"/><path d="${k.line(edge(side, 9))}" fill="none" stroke="${TAPE}" stroke-width="16"/><path d="${k.line(edge(side, 17))}" fill="none" stroke="#B9B4A3" stroke-width="1"/><path d="${k.line(edge(side, 13.5))}" fill="none" stroke="#B5B1A3" stroke-width=".9" stroke-dasharray="3 2.6"/>${s.nobg ? "" : `<path d="${k.line(edge(side, 22.5))}" fill="none" stroke="#B5B1A3" stroke-width="1" stroke-dasharray="4 3"/>`}`;

      // Quilted lining in the open part.
      const mouthShape = k.line(edge(-1, 5, mouth).concat(edge(1, 5, mouth).reverse()), true);
      let quilt = "";
      if (last < 1) for (let q = Math.floor(mouth / 16) * 16 - 64; q < end; q += 16) quilt += `M${q} ${Y + 34}l68-68M${q} ${Y - 34}l68 68`;
      const lining = last < 1 ? `<clipPath id="${openId}"><path d="${mouthShape}"/></clipPath><path d="${mouthShape}" fill="url(#${ID}lining)"/><g clip-path="url(#${openId})"><path d="${quilt}" fill="none" stroke="#C98F12" stroke-opacity=".5" stroke-width=".9" stroke-dasharray="2.6 1.8"/><path d="${k.line(edge(-1, 5, mouth))}" fill="none" stroke="#7A5200" stroke-opacity=".28" stroke-width="13"/></g>` : "";

      // Teeth: locked behind the slider, on their own tape ahead of it.
      let shut = "", open = "";
      for (let i = 0, q = 4; q < W + 4; i++, q += 5.8) {
        if (q > x - 14 && q < mouth + 3) continue;
        if (q < mouth) shut += `M${f(q)} ${Y - 7}v9M${f(q + 2.9)} ${Y - 2}v9`;
        else {
          const g = gap(q), a = Math.atan(slope(q)), dx = 4.4 * Math.sin(a), dy = 4.4 * Math.cos(a), wob = Math.sin(t * 0.002 + i * 0.5) * 0.5 * clamp((q - mouth) / 30) * (1 - last);
          open += `M${f(q - dx)} ${f(Y - 4 - g + wob + dy)}L${f(q + dx)} ${f(Y - 4 - g + wob - dy)}M${f(q + 2.9 - dx)} ${f(Y + 4 + g - wob - dy)}L${f(q + 2.9 + dx)} ${f(Y + 4 + g - wob + dy)}`;
        }
      }
      const teeth = `<path d="${shut}${open}" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><path d="${shut}" fill="none" stroke="#FFF" stroke-opacity=".32" stroke-width="1" stroke-linecap="round" transform="translate(-.8 -.6)"/>`;

      const small = near < 44 ? 0.8 : 1;
      const buttons = s.tiers.map((q) => {
        const r = (q.last ? 1.22 : 1.06) * small * q.pop, ink = q.reached ? INK : "#6B4A00";
        const face = q.reached
          ? `<circle cy="1.8" r="14.5" fill="#3A3420" fill-opacity=".28"/><circle r="14" fill="${INK}"/><circle r="12.4" fill="url(#${ID}gold)"/><circle r="10" fill="none" stroke="#9A6A00" stroke-opacity=".55" stroke-width=".9" stroke-dasharray="1.6 1.5"/>`
          : `<circle cy="1.2" r="13" fill="#7A5200" fill-opacity=".25"/><circle r="12.6" fill="#FFF9E6" stroke="#8A6410" stroke-width="1.4"/><circle r="10.2" fill="none" stroke="#C9A24A" stroke-width=".9" stroke-dasharray="2 2"/>`;
        return `<g transform="translate(${f(q.x)} ${Y}) scale(${r.toFixed(3)})">${face}<g transform="scale(${q.truck ? 0.68 : 0.78})">${q.truck ? k.truck(ink, 2.2) : k.percent(ink, 2.5)}</g></g>`;
      }).join("");

      // The slider lies on its side; the pull tab hangs down and lags behind.
      const age = s.burst ? s.burst.age : 1e9;
      const swing = Math.sin(t * 0.0022) * 4 + s.v * 30 + (age < 1500 ? Math.sin(age * 0.016) * 22 * (1 - age / 1500) : 0);
      const slider = `<ellipse cx="${f(x)}" cy="${Y + 21}" rx="20" ry="4" fill="#3A3420" fill-opacity=".18"/>
<g transform="translate(${f(x)} ${Y}) scale(1.2)"><g transform="rotate(90)"><path d="M-12-11Q-13-16-7.5-16H7.5Q13-16 12-11L8 8Q7 13 0 13Q-7 13-8 8Z" fill="url(#${ID}metal)" stroke="#FFF" stroke-width="1.3"/><path d="M0-16V-8" stroke="${PANEL}" stroke-width="2.4"/><path d="M-9-11L-6 7" stroke="#FFF" stroke-opacity=".35" stroke-width="1.5" stroke-linecap="round"/></g>
<g transform="rotate(${f(swing)})"><path d="M-3.6 1H3.6L7 25Q7.3 37 0 37Q-7.3 37-7 25Z" fill="url(#${ID}metal)" stroke="#FFF" stroke-width="1.3"/><ellipse cy="29" rx="3.4" ry="4" fill="${ACC}" stroke="#FFF" stroke-width=".8"/><path d="M-1.8 6L-3.6 22" stroke="#FFF" stroke-opacity=".4" stroke-width="1.3" stroke-linecap="round"/></g>
<rect x="-7" y="-3.2" width="14" height="6.4" rx="3.2" fill="${INK}" stroke="#FFF" stroke-width="1.3"/></g>`;

      return `<defs><linearGradient id="${ID}lining" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E9B32C"/><stop offset=".35" stop-color="${ACC}"/><stop offset="1" stop-color="#FBD766"/></linearGradient><linearGradient id="${ID}gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE9A3"/><stop offset=".5" stop-color="${ACC}"/><stop offset="1" stop-color="#E0A41C"/></linearGradient><linearGradient id="${ID}metal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3B3B3B"/><stop offset=".6" stop-color="${INK}"/></linearGradient></defs>
${lining}${tape(-1)}${tape(1)}${teeth}<rect x="6" y="${Y - 10}" width="11" height="20" rx="3" fill="${INK}"/><rect x="${W - 14}" y="${f(Y - 10 - gap(W - 9))}" width="8" height="10" rx="2.5" fill="${INK}"/><rect x="${W - 14}" y="${f(Y + gap(W - 9))}" width="8" height="10" rx="2.5" fill="${INK}"/>
${buttons}${slider}${k.confetti(s, s.to, 70, [INK, ACC, "#FFF3C9", "#D9634A", ACC, "#8A8571"])}`;
    },
  });
})();
