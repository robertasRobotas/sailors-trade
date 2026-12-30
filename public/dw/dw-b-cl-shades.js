/*
  Cart layout of cl-shades ("Sunglasses"): a beach under a pale haze. A big pair of
  shades slides to the right, and everything it has passed is in full colour. Every
  discount is a parasol that opens as the shades get there.
*/
(function () {
  const INK = "#1F2A18", NAVY = "#1F4A63", CORAL = "#D9634A", PAPER = "#FBF5E6", GOLD = "#F6C36A";
  const ID = "dwb-cl-shades-", SEA = 97, SAND = 114;
  const CLOUD = "M-14 4C-19 4-19-3-13-3C-13-9-4-10-2-5C1-9 9-8 9-3C15-4 16 4 11 4Z";
  const CANOPY = [CORAL, "#3E86A8", "#E9A23C", "#3F8F6B"];

  window.DiscountWidgets.bar.scene("cl-shades", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&display=swap",
    look: { ink: INK, accent: "#A63A26", paper: "#FCEBBB", font: "'Fraunces',Georgia,serif", weight: 700, italic: true, size: 19, wide: 0.52 },
    layout: (W) => ({ from: W < 420 ? 54 : 66, to: W - 64 }),

    back(s) {
      const { W, H } = s;
      return `<defs><linearGradient id="${ID}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FDF0C9"/><stop offset=".6" stop-color="#FADB9A"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${ID}sky)"/><rect y="${SAND + 6}" width="${W}" height="${H}" fill="#F8E8C6"/>`;
    },

    draw(s, k) {
      const { f, clamp } = k, { W, t, x, p } = s, end = s.nobg ? 143 : 146;
      // ---------- the beach in full colour ----------
      let hills = "", low = "", glints = "", things = "", clouds = "";
      const n = Math.ceil(W / 170);
      for (let i = 0; i <= n; i++) {
        const o = i * 170 - 30 + 40 * k.rnd(i, 1);
        hills += `M${f(o)} ${SEA}L${f(o + 18)} ${SEA - 10}Q${f(o + 34)} ${SEA - 24} ${f(o + 52)} ${SEA - 12}L${f(o + 70)} ${SEA - 6}L${f(o + 96)} ${SEA}Z`;
        low += `M${f(o + 30)} ${SEA}Q${f(o + 48)} ${SEA - 13} ${f(o + 64)} ${SEA - 6}L${f(o + 82)} ${SEA}Z`;
        clouds += `<path transform="translate(${f(o + 60 + 6 * Math.sin(t * 0.0004 + i))} ${f(58 + 12 * k.rnd(i, 2))}) scale(${f(0.75 + 0.3 * k.rnd(i, 3))})" d="${CLOUD}" fill="#FFF"/>`;
        const bob = Math.sin(t * 0.002 + i * 2), bx = o + 124 + 4 * Math.sin(t * 0.0006 + i);
        things += `<g transform="translate(${f(bx)} ${f(SEA + 6 + bob * 0.5)}) rotate(${f(bob * 2.5)}) scale(1.5)"><path d="M0 0V-10L6.5-1.5Z" fill="#FFF"/><path d="M-1-1V-7.5L-5-1.5Z" fill="#F4A259"/><path d="M-6 0H7.5L5 2.6H-4Z" fill="${NAVY}"/></g>`;
      }
      for (let i = 0; i < W / 24; i++) glints += `M${f(i * 24 + 14 * k.rnd(i, 4) + 2 * Math.sin(t * 0.0015 + i))} ${f(SEA + 3 + 10 * k.rnd(i, 5))}h${f(6 + 7 * k.rnd(i, 6))}`;
      // Things on the sand, clear of the parasols and their signs.
      const spots = [];
      for (let i = 0; i < W / 62; i++) { const o = 24 + i * 62 + 20 * k.rnd(i, 7); if (o < W - 16 && s.tiers.every((q) => Math.abs(q.x - o) > 27)) spots.push(o); }
      spots.forEach((o, i) => {
        const y = 133 + 4 * k.rnd(i, 8), kind = i % 4;
        if (kind === 0) {
          const lean = Math.sin(t * 0.0016 + i) * 2.5;
          things += `<path d="M${f(o)} ${f(y + 4)}Q${f(o + 1)} ${f(y - 22)} ${f(o + 8)} ${f(y - 38)}" fill="none" stroke="#8A5A33" stroke-width="3.4" stroke-linecap="round"/><g transform="translate(${f(o + 8)} ${f(y - 38)}) rotate(${f(lean)}) scale(1.15)"><path d="M0 0Q-10-8-20-3Q-10-5 0 0ZM0 0Q-6-12-16-14Q-6-10 0 0ZM0 0Q2-12 10-16Q6-8 0 0ZM0 0Q10-8 19-4Q10-4 0 0ZM0 0Q10 0 16 7Q8 3 0 0ZM0 0Q-9 0-14 7Q-7 3 0 0Z" fill="#3F8F6B" stroke="#2F7355" stroke-width="1.2" stroke-linejoin="round"/></g>`;
        } else if (kind === 1) things += `<circle cx="${f(o)}" cy="${f(y)}" r="6" fill="#FFF"/><path d="M${f(o)} ${f(y - 6)}A6 6 0 0 1 ${f(o + 6)} ${f(y)}H${f(o)}ZM${f(o)} ${f(y + 6)}A6 6 0 0 1 ${f(o - 6)} ${f(y)}H${f(o)}Z" fill="#E2583E"/><circle cx="${f(o)}" cy="${f(y)}" r="6" fill="none" stroke="#C99A6A" stroke-width=".8"/>`;
        else if (kind === 2) things += `<path transform="translate(${f(o)} ${f(y)}) rotate(14) scale(.75)" d="M0-9L2.6-3L9-2.6L4 1.6L5.6 8L0 4.4L-5.6 8L-4 1.6L-9-2.6L-2.6-3Z" fill="#E58B62" stroke="#E58B62" stroke-width="2.4" stroke-linejoin="round"/>`;
        else things += `<path d="M${f(o - 13)} ${f(y + 5)}L${f(o + 8)} ${f(y + 5)}L${f(o + 15)} ${f(y - 5)}" fill="none" stroke="${NAVY}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M${f(o - 11)} ${f(y + 3)}H${f(o + 7)}L${f(o + 13)} ${f(y - 5)}" fill="none" stroke="${GOLD}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
      });
      const gap = Math.min(...s.tiers.map((q, i) => (i ? q.x - s.tiers[i - 1].x : 99)));
      const parasols = s.tiers.map((q, i) => {
        const open = q.reached ? k.back(clamp(q.age / 520)) : 0, w = 4 + (Math.min(q.last ? 27 : 23, gap * 0.48) - 4) * open, y = q.last ? 82 : 86, h = 13 + 3 * (1 - open) , drop = 20 * (1 - open);
        const c = q.last ? CORAL : CANOPY[(i + 1) % 4], sway = Math.sin(t * 0.0014 + i) * 1.4;
        const rim = (a, b) => `Q${f((a + b) / 2)} ${f(y + drop - 2.4)} ${f(b)} ${f(y + drop)}`, a = w * 0.36;
        return `<g transform="rotate(${f(sway)} ${f(q.x)} 142)"><g transform="translate(${f(q.x)} 0)"><path d="M0 142V${f(y - h - 3)}" stroke="#7A5A3A" stroke-width="2.2" stroke-linecap="round"/><path d="M${f(-w)} ${f(y + drop)}Q${f(-w * 0.86)} ${f(y - h)} 0 ${f(y - h)}Q${f(w * 0.86)} ${f(y - h)} ${f(w)} ${f(y + drop)}${rim(w, a)}${rim(a, -a)}${rim(-a, -w)}Z" fill="${c}" stroke="#FFF8E8" stroke-width=".9" stroke-linejoin="round"/><path d="M${f(-a)} ${f(y + drop)}Q${f(-a)} ${f(y - h * 0.6)} 0 ${f(y - h)}Q${f(a)} ${f(y - h * 0.6)} ${f(a)} ${f(y + drop)}${rim(a, -a)}Z" fill="#FBEFD8"/><circle cy="${f(y - h - 3)}" r="1.8" fill="#7A5A3A"/></g></g>`;
      }).join("");
      let foam = `M-4 ${SAND + 1}`;
      for (let q = 0; q < W; q += 42) foam += `q21 ${f(-4 - Math.sin(t * 0.0018 + q) * 1.2)} 42 0`;
      const world = `<rect y="44" width="${W}" height="${SEA - 43}" fill="url(#${ID}blue)"/><circle cx="${f(W * 0.62)}" cy="66" r="20" fill="${GOLD}" fill-opacity=".3"/><circle cx="${f(W * 0.62)}" cy="66" r="13.5" fill="${GOLD}"/>${clouds}
<path d="${hills}" fill="${CORAL}"/><path d="${low}" fill="#C24F3A"/><rect y="${SEA - 0.5}" width="${W}" height="20" fill="#5FA6CC"/><path d="${glints}" stroke="#FFF" stroke-opacity=".75" stroke-width="1.2" stroke-linecap="round"/>
<path d="${foam}V${end}H-4Z" fill="#F3DDB0"/><path d="${foam}" fill="none" stroke="#FFF" stroke-width="2.6" stroke-linecap="round"/><path d="M0 131Q${f(W * 0.25)} 125 ${f(W * 0.5)} 131T${W} 129V${end}H0Z" fill="${s.nobg ? "#EFD6A4" : "#F8E8C6"}"/>${things}${parasols}`;

      // ---------- the haze over what is still ahead ----------
      const haze = [];
      if (!s.maxed) for (let y = 44; y <= end + 1; y += 7) haze.push([x + 3 * Math.sin(y * 0.09 + t * 0.0025) + 1.6 * Math.sin(y * 0.21 - t * 0.0018), y]);
      const veil = haze.length ? `<path d="${k.line(haze)}L${W} ${end + 1}V44Z" fill="url(#${ID}haze)"/><path d="${k.line(haze.slice(2))}" fill="none" stroke="#FFF" stroke-width="2.2" stroke-linecap="round" stroke-opacity=".9"/>` : "";

      const small = Math.min(1, (gap * 0.42) / 11), signs = s.tiers.map((q) => {
        const ink = q.reached ? "#FFF" : NAVY, r = (q.last ? 1.1 : 1) * small * q.pop;
        return `<g transform="translate(${f(q.x)} 126) scale(${r.toFixed(3)})"><circle cy="1.5" r="11.6" fill="#8A6430" fill-opacity=".3"/><circle r="11" fill="${q.reached ? "#C24A32" : PAPER}" stroke="${q.reached ? "#FFF8E8" : NAVY}" stroke-width="1.7"/><g transform="scale(${q.truck ? 0.66 : 0.76})">${q.truck ? k.truck(ink, 2.2) : k.percent(ink, 2.4)}</g></g>`;
      }).join("");

      // ---------- the shades ----------
      // Ids carry the state: two carts on one page (page and drawer) must not mix them up.
      const z = W < 420 ? 0.84 : 1, R = 23.5, D = 28.5, cy = 77 + Math.sin(t * 0.0018) * 1.3, tilt = s.v * 6 + Math.sin(t * 0.0013) * 0.8, age = s.top ? s.burst.age : 1e9;
      const pop = s.burst && s.burst.age < 560 ? 1 + 0.08 * Math.sin((Math.PI * s.burst.age) / 560) : 1;
      const place = `translate(${f(x)} ${f(cy)}) rotate(${f(tilt)}) scale(${(z * pop).toFixed(3)})`, own = `${W}-${Math.round(x * 10)}`, lens = `${ID}lens${own}`, all = `${ID}world${own}`;
      const sweep = age < 900 ? -80 + 170 * (age / 900) : ((t * 0.02) % 420) - 80;
      const shades = `<clipPath id="${lens}"><circle cx="${-D}" r="${R}" transform="${place}"/><circle cx="${D}" r="${R}" transform="${place}"/></clipPath>
<g clip-path="url(#${lens})"><g transform="translate(${f(x)} ${f(cy)}) scale(1.12) translate(${f(-x)} ${f(-cy)})"><use href="#${all}"/></g><rect y="44" width="${W}" height="70" fill="url(#${ID}tint)"/></g>
<g transform="${place}"><path d="M${f(sweep)} -20l9 0l-16 42l-9 0zM${f(sweep + 14)} -20l4 0l-16 42l-4 0z" fill="#FFF" fill-opacity="${Math.abs(sweep) < 52 ? 0.38 : 0}"/><path d="M${-D - 17}-9A19 19 0 0 1 ${-D - 5}-18.5M${D - 17}-9A19 19 0 0 1 ${D - 5}-18.5" fill="none" stroke="#FFF" stroke-opacity=".85" stroke-width="2.6" stroke-linecap="round"/>
<g fill="none" stroke="#FFF8E8" stroke-width="8" stroke-opacity=".9"><circle cx="${-D}" r="${R}"/><circle cx="${D}" r="${R}"/></g><g fill="none" stroke="${NAVY}" stroke-width="5"><circle cx="${-D}" r="${R}"/><circle cx="${D}" r="${R}"/><path d="M-5.5-4Q0-10.5 5.5-4" stroke-linecap="round"/></g>
<path d="M${-D - 23}-8L${-D - 29}-11V-5ZM${D + 23}-8L${D + 29}-11V-5Z" fill="${NAVY}" stroke="${NAVY}" stroke-width="3" stroke-linejoin="round"/><circle cx="${-D - 22}" cy="-8" r="1.3" fill="${GOLD}"/><circle cx="${D + 22}" cy="-8" r="1.3" fill="${GOLD}"/><path d="M${-D - 21} 10A24 24 0 0 0 ${-D - 6} 22.5M${D - 21} 10A24 24 0 0 0 ${D - 6} 22.5" fill="none" stroke="#5E93AE" stroke-width="1.3" stroke-linecap="round"/></g>`;
      return `<defs><linearGradient id="${ID}blue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9D8EA" stop-opacity="0"/><stop offset=".45" stop-color="#A9D8EA"/><stop offset="1" stop-color="#E2F0EA"/></linearGradient><linearGradient id="${ID}haze" gradientUnits="userSpaceOnUse" x1="0" y1="44" x2="0" y2="144"><stop offset="0" stop-color="#FCF0D2" stop-opacity="0"/><stop offset=".28" stop-color="#FCF0D2" stop-opacity=".84"/><stop offset=".85" stop-color="#FBEFD6" stop-opacity=".78"/><stop offset="1" stop-color="#F8E8C6" stop-opacity=".9"/></linearGradient><linearGradient id="${ID}tint" gradientUnits="userSpaceOnUse" x1="0" y1="50" x2="0" y2="104"><stop offset="0" stop-color="${NAVY}" stop-opacity=".72"/><stop offset=".6" stop-color="#8A5A4A" stop-opacity=".34"/><stop offset="1" stop-color="#F2913A" stop-opacity=".2"/></linearGradient><g id="${all}">${world}</g></defs>
<use href="#${all}"/>${veil}${signs}${shades}${k.confetti(s, s.to, 66, [CORAL, GOLD, "#7FB7D6", NAVY, "#3F8F6B", PAPER])}`;
    },
  });
})();
