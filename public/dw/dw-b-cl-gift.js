/*
  Cart layout of cl-gift ("The unrolling ribbon"): a roll of red satin ribbon rolls
  to the right over the table and gets smaller as the ribbon lies behind it. Every
  discount is a gift box that opens and shows its card; only free shipping is a van.
  The box and the ribbon are the widget's pictures redrawn as shapes.
*/
(function () {
  const RED = "#A3182D", CREAM = "#FFF8EF", ID = "dwb-cl-gift-", FLOOR = 138, STAND = 130;
  const stops = (list) => list.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a === undefined ? "" : ` stop-opacity="${a}"`}/>`).join("");
  const down = (id, list, x = 0) => `<linearGradient id="${ID}${id}" x1="0" y1="0" x2="${x}" y2="${x ? 0 : 1}">${stops(list)}</linearGradient>`;
  const round = (id, at, list) => `<radialGradient id="${ID}${id}" ${at}>${stops(list)}</radialGradient>`;

  const DEFS = `<defs>${down("satin", [[0, "#8E1226"], [0.22, "#C22F47"], [0.5, "#A3182D"], [0.8, "#B52339"], [1, "#7C0C1E"]])}${down("fold", [[0, "#7A0B1D"], [0.45, "#C93A50"], [1, "#8A1024"]], 1)}${down("roll", [[0, "#6A0A1C"], [0.3, "#A81F37"], [0.5, "#D0566B"], [0.7, "#A21B33"], [1, "#560715"]], 1)}${down("left", [[0, "#FBF1E4"], [1, "#EAD8C3"]], 1)}${down("right", [[0, "#F3E5D3"], [1, "#D9C3AB"]], 1)}${down("top", [[0, "#FFFCF6"], [1, "#F4E7D6"]])}${down("band", [[0, "#7D0C1E"], [0.4, "#BE2840"], [1, "#7A0B1D"]], 1)}${down("card", [[0, "#C32A42"], [1, "#960F24"]])}${round("bow", 'cx=".45" cy=".3" r=".8"', [[0, "#D23A4E"], [0.45, "#A5162B"], [1, "#5C0714"]])}${round("rim", 'cx=".4" cy=".35" r=".75"', [[0, "#FFFBF5"], [1, "#BBAA9B"]])}${down("gleam", [[0, "#FFD9DC", 0], [0.5, "#FFD9DC", 0.42], [1, "#FFD9DC", 0]], 1)}${down("van", [[0, "#FFFAF3"], [0.55, "#F5EADD"], [1, "#DECDBA"]])}${down("glass", [[0, "#A89B94"], [0.45, "#5F504A"], [1, "#382B27"]], 1)}</defs>`;

  // A bow around 90,11, from the widget's van.
  const BOW = `<path d="M88 13C78 15 68 20 62 30L70 30L72 37C78 27 86 20 92 16ZM93 13C103 15 113 20 119 30L111 30L109 37C103 27 95 20 89 16Z" fill="url(#${ID}bow)"/><path d="M89 11C80-6 66-18 56-14C48-9 50 6 57 12C67 18 80 16 89 12ZM92 11C101-6 115-18 125-14C133-9 131 6 124 12C114 18 101 16 92 12Z" fill="url(#${ID}bow)" stroke="#5A0813" stroke-width=".8"/><path d="M84 8C76 0 68-3 60 0C60 6 70 10 84 10ZM97 8C105 0 113-3 121 0C121 6 111 10 97 10Z" fill="#5A0713" opacity=".7"/><rect x="84" y="4" width="13" height="14" rx="5" fill="url(#${ID}bow)" stroke="#5A0813" stroke-width=".8"/>`;

  // The box, 100 wide; 0,0 is under its nearest corner's floor line, y goes up to -53.
  const INSIDE = `<path d="M-50-43.700L4.500-53.400L50-44.900L-7.400-32.400Z" fill="#7D634D"/><path d="M-50-43.700L4.500-53.400V-41L-30-36.500Z" fill="#5E4735" fill-opacity=".6"/>`;
  const BODY = `<path d="M-50-43.700L-7.400-32.400V0L-50-10.800Z" fill="url(#${ID}left)"/><path d="M-7.400-32.400L50-44.900V-12.500L-7.400 0Z" fill="url(#${ID}right)"/><path d="M17-37.700L29-40.300V-7.900L17-5.300Z" fill="url(#${ID}band)"/><path d="M-50-43.700L-7.400-32.400L50-44.900" fill="none" stroke="#FFFDF8" stroke-width="1.6" stroke-linejoin="round"/>`;
  const LID = `<path d="M-53-51L-8-39.500V-28.500L-53-40Z" fill="url(#${ID}left)"/><path d="M-8-39.500L53-52.500V-41.500L-8-28.500Z" fill="url(#${ID}right)"/><path d="M-53-51L4.500-61L53-52.500L-8-39.500Z" fill="url(#${ID}top)"/><path d="M17-44.800L29-47.400V-36.400L17-33.800Z" fill="url(#${ID}band)"/><path d="M17-44.800L29-47.400L-18-57.100L-29.400-55.100ZM-35-46.400L-26-44.100L33.600-55.900L23.900-57.600Z" fill="#B3213A"/><path d="M-35-46.400L-26-44.100V-33.100L-35-35.400Z" fill="${RED}"/><g transform="translate(-48-60) scale(.52)">${BOW}</g>`;

  // The widget's van, tied up like a present: 200 wide, wheels on y 125.
  function van(f, up, turn) {
    const wheel = (x) => `<g transform="translate(${x} 106)"><circle r="19" fill="#4A3831"/><circle r="15.500" fill="#2B211E"/><g transform="rotate(${f(turn)})"><circle r="9.500" fill="url(#${ID}rim)"/><path d="M0-8.500V8.500M-7.400-4.200L7.400 4.200M-7.400 4.200L7.400-4.200" stroke="#8E7D70" stroke-width="1.8"/><circle r="2.800" fill="${RED}"/></g></g>`;
    return `<path d="M10 42H33M-4 62H33M12 82H33" fill="none" stroke="${RED}" stroke-width="5.500" stroke-linecap="round" opacity="${f(up)}"/><path d="M46 98H192V105Q192 108 188 108H50Q46 108 46 104Z" fill="#5A463C"/><path d="M138 34H162Q171 34 175 42L188 68Q194 74 194 83V96Q194 102 188 102H138Z" fill="url(#${ID}right)" stroke="#B59E88"/><path d="M149 43H161Q166 43 168.500 48L179 69H149Z" fill="url(#${ID}glass)"/><path d="M153 46H159L166 66H153Z" fill="#FFF" opacity=".2"/><path d="M145 40V100" stroke="#B59E88" stroke-width="1.200"/><path d="M150 77H158" stroke="#9C8674" stroke-width="2.400" stroke-linecap="round"/><path d="M188 80Q194 80 194 87H188Z" fill="#F3B95F"/><rect x="42" y="12" width="98" height="90" rx="6" fill="url(#${ID}van)" stroke="#C4AF9A"/><path d="M47 13.500H135" stroke="#FFF" stroke-width="2.500" stroke-linecap="round"/><path d="M42 94H140V96Q140 102 134 102H48Q42 102 42 96Z" fill="#B79F89" opacity=".4"/><rect x="83" y="12" width="15" height="90" fill="url(#${ID}band)"/>${BOW}${wheel(72)}${wheel(163)}`;
  }

  window.DiscountWidgets.bar.scene("cl-gift", {
    fonts: "https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,500&display=swap",
    look: { ink: "#3A1A16", accent: RED, paper: "#FBEFE1", font: "'Newsreader',Georgia,serif", weight: 500, size: 20.5, wide: 0.47 },
    // Many boxes on a phone need all the room there is.
    layout: (W, n) => ((W - 108) / n < 50 ? { from: 40, to: W - 34 } : { from: 58, to: W - 50 }),
    idleMs: 60,

    back(s) {
      const { W, H } = s;
      let lines = "";
      for (let x = 13; x < W; x += 26) lines += `M${x} 0V122`;
      return `<defs>${down("wall", [[0, "#FBEADB"], [1, "#F3D2C2"]])}${down("table", [[0, "#F7E4CF"], [0.3, "#FDF3E6"], [1, "#FBEFE1"]])}${round("lamp", "", [[0, "#FFF9EE", 0.9], [1, "#FFF9EE", 0]])}</defs>
<rect width="${W}" height="${H}" fill="url(#${ID}wall)"/><path d="${lines}" stroke="#FFF6EC" stroke-width="9" stroke-opacity=".42"/><ellipse cx="${W / 2}" cy="60" rx="${W * 0.45}" ry="80" fill="url(#${ID}lamp)"/>
<rect y="121" width="${W}" height="63" fill="url(#${ID}table)"/><path d="M0 121H${W}" stroke="#DDB99F" stroke-width="1.200"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, p } = s, gap = Math.min(110, ...s.tiers.slice(1).map((q, i) => q.x - s.tiers[i].x));
      // At the very end the last of the ribbon rolls out past the last box.
      const past = gap < 50 ? 16 : 26, x = s.x + past * k.ease((p - 0.965) / 0.035), r0 = gap < 50 ? 18 : 25, r1 = 6;
      const r = Math.sqrt(r0 * r0 - (r0 * r0 - r1 * r1) * k.clamp((x - s.from) / (s.to + past - s.from)));
      const shadow = (cx, cy, rx, ry, o) => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="#4A2214" fill-opacity="${o}"/>`;

      const goods = s.tiers.map((q, i) => {
        const at = q.reached ? k.clamp(q.age / 1100) : 0;
        if (q.truck) {
          const w = Math.min(86, gap * 0.98), z = w / 200, up = k.ease(at * 1.4);
          const lift = up * (9 + 1.6 * Math.sin(t * 0.0032 + i));
          return `${shadow(q.x + 6, STAND, w * 0.4 * (1 - up * 0.18), 3.4, f(0.26 - 0.1 * up))}<g transform="translate(${f(q.x - w * 0.54 + up * 3)} ${f(STAND - 125 * z - lift)}) rotate(${f(-3.5 * up)} ${f(w / 2)} 40) scale(${(z * q.pop ** 0.5).toFixed(3)})">${van(f, up, up * 200 + t * 0.12 * up)}</g>`;
        }
        const w = Math.min(68, gap < 50 ? gap : gap * 0.86), z = w / 100, lid = k.ease(at / 0.6), out = k.back(k.clamp((at - 0.25) / 0.6));
        const jump = (q.pop - 1) * 16, bob = Math.sin(t * 0.0022 + i * 1.7) * 1.2 * lid;
        const icon = (c) => (q.truck ? k.truck(c, 2.2) : k.percent(c, 2.4));
        const card = out > 0.02 ? `<g transform="translate(-4 ${f(-22 - 43 * out + bob)}) rotate(${f(-5 + bob * 1.4)})"><rect x="-22" y="-21" width="44" height="50" rx="4" fill="url(#${ID}card)"/><rect x="-19" y="-18" width="38" height="50" rx="2.500" fill="none" stroke="#FFECDC" stroke-opacity=".55"/><g transform="translate(0-1) scale(1.75)">${icon(CREAM)}</g></g>` : "";
        const tag = `<g transform="translate(-9-17) scale(${(1.62 * (1 - 0.95 * lid)).toFixed(3)})"><circle r="10.500" fill="${CREAM}" stroke="${RED}" stroke-width="1.400"/><circle r="8.700" fill="none" stroke="${RED}" stroke-opacity=".35" stroke-width=".7"/><g transform="scale(.74)">${icon(RED)}</g></g>`;
        return `${shadow(q.x + 2, STAND - 3, w * 0.56, w * 0.085, 0.24)}<g transform="translate(${f(q.x)} ${f(STAND - jump)}) scale(${z.toFixed(3)})">${INSIDE}${card}${BODY}${lid < 1 ? tag : ""}<g transform="translate(${f(lid * 13)} ${f(lid * -34 + bob * 0.6)}) rotate(${f(lid * 33)} 40-45)">${LID}</g></g>`;
      }).join("");

      // Ribbon: a loose end folded over at the left, then flat to the roll.
      const sway = Math.sin(t * 0.0014) * 0.8, flat = FLOOR - 11.500, end = x + 2.500;
      const rim = Math.min(66, end - 5); // the fold must not show in front of the roll
      let sheen = "";
      for (let i = 0; i < W / 58; i++) {
        const a = 74 + i * 58 + 20 * k.rnd(i, 1), b = Math.min(end - 3, a + 20 + 26 * k.rnd(i, 2));
        if (b > a + 3) sheen += `M${f(a)} ${f(flat + 2.6 + 4 * k.rnd(i, 3))}Q${f((a + b) / 2)} ${f(flat + 1.6 + 4 * k.rnd(i, 3))} ${f(b)} ${f(flat + 2.8 + 4 * k.rnd(i, 3))}`;
      }
      const run = ((t * 0.07) % (W + 500)) - 60, gleam = run > 60 && run < end - 38 ? `<path d="M${f(run)} ${flat}h34l-4 11.500h-34z" fill="url(#${ID}gleam)"/>` : "";
      const ribbon = `<path d="M50 ${FLOOR + 1.500}H${f(end)}" stroke="#4A2214" stroke-opacity=".22" stroke-width="3"/>
<g transform="translate(5 ${FLOOR - 36.500})"><path d="M0 28L${f(6 + sway)} 13Q20 ${f(sway)} 32 0Q38 3 38 9V18Q22 19 0 28Z" fill="url(#${ID}fold)"/><path d="M8 22Q20 9 33 6" fill="none" stroke="#E0697C" stroke-opacity=".55" stroke-width="1.500" stroke-linecap="round"/><path d="M32 0Q40 2 44 14Q47 23 54 25H${f(rim)}V36.500H47Q36 33 37 22Q39 9 32 0Z" fill="url(#${ID}satin)"/><path d="M37 5Q42 11 43 20Q45 28 56 31" fill="none" stroke="#E0697C" stroke-opacity=".5" stroke-width="1.400" stroke-linecap="round"/><path d="M38 30Q41 34 48 36.500H${f(Math.min(60, rim))}Q48 33 44 25Z" fill="#5C0714" fill-opacity=".35"/></g>
<path d="M${f(rim + 4)} ${flat}H${f(end)}L${f(end - 2)} ${FLOOR}H${f(rim + 4)}Z" fill="url(#${ID}satin)"/><path d="${sheen}" fill="none" stroke="#E58594" stroke-opacity=".5" stroke-width="1.300" stroke-linecap="round"/>${gleam}`;

      // The roll, standing on its edge. The spiral turns as far as it has rolled.
      const dx = 4.500, d = 11.500, y = FLOOR - r, n = Math.hypot(dx, d), nx = (d / n) * r, ny = (dx / n) * r, turn = (x - s.from) / 15;
      let wound = "", shine = "";
      for (let a = 0, on = false; a < 70; a += 0.32) {
        const q = r - 0.7 - a * 0.42;
        if (q < 1) break;
        const at = `${f(x + q * Math.sin(a - turn))} ${f(y + q * Math.cos(a - turn))}`, face = (((a - turn) % 6.283) + 6.283) % 6.283, lit = face > 2.7 && face < 4.1;
        wound += (a ? "L" : "M") + at;
        if (lit) shine += (on ? "L" : "M") + at;
        on = lit;
      }
      const roll = `${shadow(x + 5, FLOOR, r * 1.15, 3.2, 0.26)}<path d="M${f(x - nx)} ${f(y - ny)}L${f(x + dx - nx)} ${f(y - d - ny)}A${f(r)} ${f(r)} 0 0 1 ${f(x + dx + nx)} ${f(y - d + ny)}L${f(x + nx)} ${f(y + ny)}Z" fill="url(#${ID}roll)"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#5E0819"/><path d="${wound}" fill="none" stroke="#B92E45" stroke-width="1.500" stroke-linecap="round"/><path d="${shine}" fill="none" stroke="#F2A9B4" stroke-width="1" stroke-linecap="round" opacity=".8"/>`;
      return `${DEFS}${goods}${ribbon}${roll}${k.confetti(s, s.to - 8, 78, [RED, "#D9556A", "#E9B872", "#F6D9C9", "#7D0C1E"])}`;
    },
  });
})();
