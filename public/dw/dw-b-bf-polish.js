/*
  Cart layout of bf-polish ("Paint the nail"): a salon display with a row of nail
  tips. The brush paints one after another red, from the base to the tip; every
  discount is a bigger nail that gets a gold gem. When things leave the cart the
  polish draws back without the brush.
*/
(function () {
  const RED = "#D93A32", DARK = "#1F1A1C", ID = "dwb-bf-polish-", BASE = 132;
  const STAR = "M0-7Q1-1 7 0Q1 1 0 7Q-1 1-7 0Q-1-1 0-7Z";
  // One nail: 28 wide, 57 high, its base on 0,0.
  const NAIL = "M-11 0Q-14-2-14-10C-14.500-31-10.500-48-3.500-55Q0-58 3.500-55C10.500-48 14.500-31 14-10Q14-2 11 0Q0 4-11 0Z";
  const r2 = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };
  const grad = (id, list, x = 0) => `<linearGradient id="${ID}${id}" x1="0" y1="0" x2="${x}" y2="${x ? 0 : 1}">${list.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`;
  const SHADE = `<path d="M3.500-55C10.500-48 14.500-31 14-10Q14-2 11 0Q8 1.500 5 1.800C10-14 11-36 3.500-55Z"`;
  const SHINE = `<path d="M-9-13C-9.500-27-7-38-3-45M-8.700-7V-8" fill="none" stroke="#FFF" stroke-width="3" stroke-linecap="round"`;
  const DEFS = `<defs><clipPath id="${ID}clip"><path d="${NAIL}"/></clipPath>${grad("red", [[0, "#EC5A4E"], [0.45, RED], [1, "#B5231F"]])}${grad("bare", [[0, "#FBD9CF"], [0.5, "#F9CDC4"], [1, "#F1B3AE"]])}${grad("gold", [[0, "#FFE9A8"], [0.5, "#E9B94E"], [1, "#BE8427"]])}${grad("velvet", [[0, "#F598B8"], [1, "#D65F8B"]])}${grad("glass", [[0, "#F0675C"], [0.3, RED], [1, "#A01B1B"]], 1)}
<g id="${ID}n0"><path d="${NAIL}" fill="url(#${ID}bare)"/><path d="M-9.500 1C-8-13 8-13 9.500 1Q0 4-9.500 1Z" fill="#FFF3EE" fill-opacity=".75"/><path d="M-11.800-39Q0-47 11.800-39C10-46.500 7-51.500 3.500-55Q0-58-3.500-55C-7-51.500-10-46.500-11.800-39Z" fill="#FFFDFB"/>${SHADE} fill="#D98F86" fill-opacity=".22"/>${SHINE} stroke-opacity=".9"/><path d="${NAIL}" fill="none" stroke="#B9607A" stroke-opacity=".8" stroke-width="1.100"/></g>
<g id="${ID}n1"><path d="${NAIL}" fill="url(#${ID}red)"/>${SHADE} fill="#6E0E12" fill-opacity=".26"/>${SHINE} stroke-opacity=".78"/><path d="${NAIL}" fill="none" stroke="#8E1518" stroke-opacity=".7" stroke-width="1"/></g></defs>`;
  const BRUSH = `<path d="M-10-2Q-5 3 0 1Q6 4 10-2L6-23H-6Z" fill="${DARK}"/><path d="M-10-2Q-5 3 0 1Q6 4 10-2L8.400-9Q0-4-8.400-9Z" fill="${RED}"/><path d="M-3.500-11L-2.600-21M2.600-10L2-21" fill="none" stroke="#5A5056" stroke-width=".9" stroke-linecap="round"/><rect x="-6.500" y="-31" width="13" height="8" fill="#C9C4C6"/><path d="M-3.500-31V-23" stroke="#FFF" stroke-width="2"/><rect x="-2.500" y="-42" width="5" height="11" fill="${DARK}"/><path d="M-10-42H10V-88Q10-96 0-96Q-10-96-10-88Z" fill="#FFF" stroke="#C98BA2" stroke-width="1.200"/><path d="M5.500-45V-90" stroke="#F3C9D7" stroke-width="4" stroke-linecap="round"/><path d="M-10-47H10" stroke="#E9B94E" stroke-width="3.500"/>`;
  // The open bottle, 30 wide, standing on y 0.
  const BOTTLE = `<path d="M-6-40H6V-31H-6Z" fill="#FFE3EC" stroke="#B4536E" stroke-width="1"/><ellipse cy="-40" rx="6" ry="2" fill="#7E1414" stroke="#B4536E"/><path d="M-6-32H6Q15-31 15-23V-4Q15 0 11 0H-11Q-15 0-15-4V-23Q-15-31-6-32Z" fill="url(#${ID}glass)" stroke="#8E1518" stroke-width="1"/><path d="M-10.500-23V-7" stroke="#FFF" stroke-opacity=".75" stroke-width="3" stroke-linecap="round"/><path d="M-5-29.500H5" stroke="#FFF" stroke-opacity=".45" stroke-width="1.500" stroke-linecap="round"/><path d="${STAR}" transform="translate(3-14)" fill="#FFE9A8"/>`;

  window.DiscountWidgets.bar.scene("bf-polish", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&display=swap",
    look: { ink: "#1F2A18", accent: "#8F0E1B", paper: "#FFE9F0", font: "'Fraunces',Georgia,serif", weight: 700, italic: true, size: 19, wide: 0.52 },
    // The bottle stands at the left where there is room.
    layout: (W, n) => ({ from: (W - 90) / n > 78 ? 50 : 14, to: W - 34 }),

    back(s, k) {
      const { W, H } = s, f = k.f;
      const blob = (cx, cy, rx, ry, seed) => {
        const at = Array.from({ length: 12 }, (_, i) => { const a = (i / 6) * Math.PI, w = 1 + (r2(i, seed) - 0.5) * 0.22; return [cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w]; });
        const mid = (a, b) => `${f((a[0] + b[0]) / 2)} ${f((a[1] + b[1]) / 2)}`;
        return `M${mid(at[11], at[0])}${at.map((q, i) => `Q${f(q[0])} ${f(q[1])} ${mid(q, at[(i + 1) % 12])}`).join("")}Z`;
      };
      return `<rect width="${W}" height="${H}" fill="#F8B0CA"/><path d="${blob(W * 0.94, 24, 110, 56, 63)}${blob(W * 0.02, 60, 70, 50, 64)}" fill="#F291B4" fill-opacity=".42"/><path d="${blob(W * 0.46, 70, W * 0.36, 58, 61)}" fill="#FBC6D8"/>
<path d="M0 131C${f(W * 0.2)} 124 ${f(W * 0.36)} 136 ${f(W * 0.54)} 132C${f(W * 0.72)} 128 ${f(W * 0.86)} 126 ${W} 132V${H}H0Z" fill="#F07FA8"/><path d="M0 137C${f(W * 0.2)} 131 ${f(W * 0.36)} 142 ${f(W * 0.54)} 138C${f(W * 0.72)} 135 ${f(W * 0.86)} 133 ${W} 138V${H}H0Z" fill="#FFE9F0"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x, p } = s, jar = s.from > 40;
      const gap = Math.min(90, ...s.tiers.slice(1).map((q, i) => q.x - s.tiers[i].x)), big = Math.min(1.24, (gap - 3) / 28);

      // The row: a big nail at every discount, small ones in between.
      const nails = [];
      let left = s.from - (jar ? 0 : 6);
      s.tiers.forEach((q) => {
        const right = q.x - 14 * big - 3, n = Math.max(0, Math.floor((right - left) / 29.5)), room = (right - left) / n;
        for (let j = 0; j < n; j++) nails.push({ c: left + room * (j + 0.5) });
        nails.push({ c: q.x, q });
        left = q.x + 14 * big + 3;
      });
      // Nail i is painted while the amount goes from the nail before it to its middle.
      nails.forEach((o, i) => {
        const a = i ? nails[i - 1].c : s.from;
        o.go = k.clamp((x - a) / (o.c - a));
        o.paint = p <= 0 ? 0 : k.clamp((o.go - 0.2) / 0.76);
        o.z = o.q ? big : 0.94;
        o.zy = o.z * (o.q ? 0.95 : 0.96 + 0.07 * Math.sin(i * 1.15));
      });
      const now = Math.max(0, nails.findIndex((o) => o.go < 1)), at = p >= 1 ? nails[nails.length - 1] : nails[now], last = at.q && at.q.last;
      const topY = (o) => BASE - 57 * o.zy, painting = k.clamp(1 + s.v * 7) * (1 - k.ease((p - 0.99) / 0.01));
      const side = 6 * at.z * Math.sin(at.paint * 15.7) * Math.min(1, (1 - at.paint) * 5); // the brush goes to and fro

      const party = s.top && s.burst.age < 1700 ? s.burst.age : -1;
      let row = "", gems = "";
      nails.forEach((o, i) => {
        const hop = party >= 0 ? 7 * Math.max(0, Math.sin((party - i * (620 / nails.length)) * 0.0075)) * (party > i * (620 / nails.length) ? 1 : 0) * (1 - party / 1700) : 0;
        const place = `translate(${f(o.c)} ${f(BASE - hop)}) rotate(${f(Math.sin(i * 0.9) * 2)}) scale(${o.z.toFixed(3)} ${o.zy.toFixed(3)})`;
        let body = `<use href="#${ID}n${o.paint >= 1 ? 1 : 0}"/>`;
        if (o.paint > 0 && o.paint < 1) {
          // The wet edge is highest under the brush; without it, it is level.
          const y = -60 * o.paint, dx = side / o.z;
          let edge = "";
          for (let u = -15; u <= 15; u += 2.5) edge += `${edge ? "L" : "M"}${u} ${f(y + painting * (0.045 * (u - dx) ** 2 - 1) * Math.min(1, o.paint * 4) + 0.9 * Math.sin(u * 1.9 + i))}`;
          body += `<g clip-path="url(#${ID}clip)"><path d="${edge}V6H-15Z" fill="url(#${ID}glass)"/><path d="${edge}" fill="none" stroke="#8E1518" stroke-width="1.700"/><path d="M-5 0V${f(y * 0.8)}M2 0V${f(y * 0.9)}M8 0V${f(y * 0.7)}" stroke="#8E1518" stroke-opacity=".28" stroke-width="1.300"/></g>${SHINE} stroke-opacity=".5"/>`;
        }
        row += `<g transform="${place}">${body}</g>`;
        if (!o.q) return;
        const q = o.q, on = q.reached, c = on ? "#8E1420" : "#A63E5E", y = BASE - hop - 25 * o.zy, z = Math.min(1, o.z / 1.16);
        const icon = `<g transform="scale(${q.truck ? 0.62 : 0.74})">${q.truck ? k.truck(c, 2.4) : k.percent(c, 2.6)}</g>`;
        if (!on) { gems += `<g transform="translate(${f(o.c)} ${f(y)}) scale(${z.toFixed(2)})"><circle r="11.500" fill="#FFFDFB" stroke="#DB7F9A" stroke-width="1.500" stroke-dasharray="2.300 3" stroke-linecap="round"/>${icon}</g>`; return; }
        let pearls = "";
        for (let j = 0; j < 10; j++) pearls += `<circle cx="${f(13.4 * Math.cos(j * 0.6283))}" cy="${f(13.4 * Math.sin(j * 0.6283))}" r="1.900"/>`;
        const wink = Math.max(0, Math.sin(t * 0.0021 + i * 2.1)) ** 6, set = 0.6 + 0.4 * k.back(k.clamp(q.age / 480));
        gems += `<g transform="translate(${f(o.c)} ${f(y)}) scale(${(z * q.pop * set).toFixed(3)})"><circle cy="1.400" r="14.500" fill="#5A0A0E" fill-opacity=".3"/><g fill="#FFF6E6" stroke="#C98F2E" stroke-width=".7">${pearls}</g><circle r="11.800" fill="url(#${ID}gold)" stroke="#A8701C" stroke-width=".8"/><circle r="9.700" fill="#FFF6DF"/>${icon}<path d="${STAR}" fill="#FFF" transform="translate(10-11) scale(${(1.1 * wink).toFixed(2)})"/></g>`;
      });

      let stars = "";
      for (let i = 0; i < Math.round(W / 92); i++) {
        const z = (0.4 + 0.5 * r2(i, 9)) * (0.7 + 0.3 * Math.sin(t * 0.003 + i * 1.9)) * (s.maxed ? 1.4 : 1);
        stars += `<path d="${STAR}" fill="${i % 3 === 1 ? (s.nobg ? "#F291B4" : "#FFF") : DARK}" transform="translate(${f(26 + i * 92 + 34 * r2(i, 7))} ${f(49 + 9 * r2(i, 8))}) rotate(${f(Math.sin(t * 0.001 + i) * 12)}) scale(${z.toFixed(2)})"/>`;
      }

      // The brush. It starts in the bottle, then goes from each finished tip to the
      // base of the next nail. It leans more the higher it is, to stay under the
      // heading and over the next nail. On the last nail it leans to the left.
      let brush = "";
      if (painting > 0.01) {
        const before = now ? nails[now - 1] : null, move = k.ease(at.go / 0.2);
        const a = before ? [before.c, topY(before) + 2] : jar ? [22, BASE - 26] : [at.c, BASE - 8];
        const goal = [at.c + side, k.lerp(BASE - 5, topY(at) + 3, at.paint)], away = 1 - painting;
        const bx = k.lerp(a[0], goal[0], move), by = k.lerp(a[1], goal[1], move) - (before ? 0 : jar ? 24 * Math.sin(Math.PI * move) : 0) + Math.sin(t * 0.002) * 0.6;
        const lean = Math.max(17, (Math.acos(k.clamp((by - 53) / 58)) * 180) / Math.PI), turn = last ? 1 - 2 * k.ease((at.go - 0.1) / 0.16) : 1;
        brush = `<g transform="translate(${f(bx + 14 * away * turn)} ${f(by - 5 * away)}) rotate(${f(lean * turn + s.mv * 3 * Math.sin(at.paint * 15.7))}) scale(.6)" opacity="${painting.toFixed(2)}">${BRUSH}</g>`;
      }

      const l = jar ? 44 : 5, r = W - 6;
      const rail = `<ellipse cx="${W / 2}" cy="142.500" rx="${W / 2 - 8}" ry="1.800" fill="#8E2A50" fill-opacity=".2"/><rect x="${l}" y="${BASE - 4}" width="${r - l}" height="12" rx="6" fill="#C24D7A"/>`;
      const lip = `<rect x="${l}" y="${BASE - 1}" width="${r - l}" height="8" rx="4" fill="url(#${ID}velvet)"/><rect x="${l - 1}" y="${BASE + 5}" width="${r - l + 2}" height="4.500" rx="2.200" fill="url(#${ID}gold)" stroke="#B87D22" stroke-width=".6"/><path d="M${l + 5} ${BASE + 1}H${r - 5}" stroke="#FFF" stroke-opacity=".4" stroke-width="1.200" stroke-linecap="round"/>`;
      const jarArt = jar ? `<g transform="translate(22 ${BASE + 9})">${BOTTLE}</g>` : "";
      return `${DEFS}${stars}${rail}${row}${lip}${gems}${jarArt}${brush}${k.confetti(s, s.to - 8, 74, [RED, "#F7A8C4", "#FFF", DARK, "#E9B94E"])}`;
    },
  });
})();
