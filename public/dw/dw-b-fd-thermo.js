/*
  Cart layout of fd-thermo ("Hot sauce"): the bottle flies upside down along a long
  plate and squirts a wavy line of sauce to the right, and empties as it goes. Every
  discount is a chilli label; when the sauce gets there it catches fire.
*/
(function () {
  const RED = "#D3201F", DEEP = "#A01218", GREEN = "#2F6B3A", CREAM = "#FBEBD6", DARK = "#1F1A1C", ID = "dwb-fd-thermo-", MID = 126;
  const STAR = "M0-7Q1-1 7 0Q1 1 0 7Q-1 1-7 0Q-1-1 0-7Z";
  const GLASS = "M80 16V62Q80 74 70 84Q62 92 62 106V186Q62 198 74 198H110Q122 198 122 186V106Q122 92 114 84Q104 74 104 62V16Z";
  const FLAME = "M74 48Q60 28 75 10Q77 20 83 17Q78 0 93-16Q93-2 103 4Q106-4 104-10Q122 10 110 48Z";
  const CHILLI = "M-12 0Q-4 7 14 2Q4-1-3-5Q-12-7-12 0Z";
  const r2 = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };

  window.DiscountWidgets.bar.scene("fd-thermo", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&display=swap",
    look: { ink: "#1F2A18", accent: "#9C1016", paper: "#FCEFD6", font: "'Fraunces',Georgia,serif", weight: 700, italic: true, size: 19, wide: 0.52 },
    layout: (W) => ({ from: 44, to: W - 48 }),

    back(s, k) {
      const { W, H } = s, f = k.f;
      let tiles = "";
      for (let x = 20; x < W; x += 40) tiles += `M${x} 0V114`;
      return `<defs><linearGradient id="${ID}wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F5C44A"/><stop offset="1" stop-color="#FADB82"/></linearGradient><radialGradient id="${ID}sun"><stop offset="0" stop-color="#FDEBB0" stop-opacity=".95"/><stop offset="1" stop-color="#FDEBB0" stop-opacity="0"/></radialGradient><pattern id="${ID}cloth" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M0 0H10V20H0ZM0 0H20V10H0Z" fill="#F0B79A" fill-opacity=".2"/></pattern></defs>
<rect width="${W}" height="${H}" fill="url(#${ID}wall)"/><path d="${tiles}M0 34H${W}M0 74H${W}" stroke="#FFF3CF" stroke-opacity=".45" stroke-width="1.300"/><ellipse cx="${f(W * 0.5)}" cy="64" rx="${f(W * 0.5)}" ry="84" fill="url(#${ID}sun)"/>
<rect y="112" width="${W}" height="72" fill="#FCEFD6"/><rect y="112" width="${W}" height="72" fill="url(#${ID}cloth)"/><path d="M0 112H${W}" stroke="${RED}" stroke-width="2.600"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x, p } = s, done = k.ease((p - 0.98) / 0.02);
      const wave = (gx) => MID + 1 + 5.2 * Math.sin((gx - s.from) * 0.16), start = s.from - 14, end = x + 20 * done;

      const plate = `<ellipse cx="${W / 2}" cy="${MID + 13}" rx="${W / 2 - 14}" ry="5" fill="#8A4A10" fill-opacity=".22"/><path d="M8 ${MID - 1}Q9 ${MID - 13} 34 ${MID - 13}H${W - 34}Q${W - 9} ${MID - 13} ${W - 8} ${MID - 1}Q${W - 14} ${MID + 15} ${W - 42} ${MID + 15}H42Q14 ${MID + 15} 8 ${MID - 1}Z" fill="url(#${ID}plate)" stroke="#D8C6AC" stroke-width="1"/><rect x="17" y="${MID - 9}" width="${W - 34}" height="19" rx="9.500" fill="#FFFDF8" stroke="#E3D5BF" stroke-width="1"/>`;

      let trail = "", sauce = "";
      if (p > 0.001) {
        for (let gx = start; ; gx += 3) { const q = Math.min(gx, end); trail += `${trail ? "L" : "M"}${f(q)} ${f(wave(q))}`; if (gx >= end) break; }
        const line = (c, w, more = "") => `<path d="${trail}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
        let blobs = "";
        for (let i = 0; i < (end - start) / 31; i++) { const gx = start + 8 + i * 31 + 16 * r2(i, 1); if (gx < end - 4) blobs += `<circle cx="${f(gx)}" cy="${f(wave(gx) + (r2(i, 2) > 0.5 ? 6 : -6))}" r="${f(1 + 1.3 * r2(i, 3))}"/>`; }
        sauce = `${line("#8A4A10", 9, 'stroke-opacity=".18" transform="translate(.5 2.200)"')}<g fill="${RED}">${blobs}</g>${line(DEEP, 8.4)}${line(RED, 6.6, 'transform="translate(0-.5)"')}${line("#FF8A78", 1.5, 'stroke-dasharray="7 9" transform="translate(0-2.200)" opacity=".9"')}`;
      }

      const gap = Math.min(80, ...s.tiers.slice(1).map((q, i) => q.x - s.tiers[i].x)), size = Math.min(1, gap / 47);
      const goals = s.tiers.map((q, i) => {
        const on = q.reached, hot = on ? k.back(k.clamp(q.age / 620)) : 0, a = Math.sin(t * 0.011 + i * 2), b = Math.sin(t * 0.017 + 1 + i), c = on ? CREAM : GREEN, z = size * (q.last ? 1.1 : 1) * q.pop;
        const fire = hot > 0.02 ? `<g transform="translate(0 15) scale(${(0.84 * hot * (1 + 0.04 * b)).toFixed(3)} ${(0.78 * hot * (1 + 0.07 * a)).toFixed(3)}) skewX(${f(b * 3)}) translate(-92-48)"><path d="${FLAME}" fill="#F0701F" stroke="#D9480F" stroke-width="1.200"/></g><g transform="translate(0 13) scale(${(0.58 * hot * (1 + 0.05 * a)).toFixed(3)} ${(0.6 * hot * (1 + 0.1 * b)).toFixed(3)}) skewX(${f(a * 4)}) translate(-92-48)"><path d="${FLAME}" fill="#FFD23F"/></g>` : "";
        const pods = [-1, 1].map((d) => `<g transform="translate(${d * 14} 12) scale(${d} 1) rotate(${f(-20 + Math.sin(t * 0.0015 + i) * 3)})"><path d="${CHILLI}" fill="${on ? RED : "#7FA046"}" stroke="${on ? DEEP : "#55752C"}" stroke-width=".9" transform="scale(-1 1) rotate(180) translate(-2 0)"/></g>`).join("");
        return `<g transform="translate(${f(q.x)} ${MID - 27}) scale(${z.toFixed(3)})"><ellipse cy="26" rx="15" ry="2.500" fill="#8A4A10" fill-opacity=".2"/>${fire}<path d="M0 14V26" stroke="${on ? DEEP : GREEN}" stroke-width="2.600" stroke-linecap="round"/><path d="M0-19L17 0L0 19L-17 0Z" fill="${on ? RED : CREAM}" stroke="${on ? DEEP : GREEN}" stroke-width="2.200" stroke-linejoin="round"/><path d="M0-14.500L13 0L0 14.500L-13 0Z" fill="none" stroke="${c}" stroke-opacity=".5" stroke-width="1"/><g transform="scale(${q.truck ? 0.68 : 0.82})">${q.truck ? k.truck(c, 2.3) : k.percent(c, 2.6)}</g></g>`;
      }).join("");

      let stars = "";
      for (let i = 0; i < Math.round(W / 96); i++) {
        const z = (0.45 + 0.6 * r2(i, 9)) * (0.7 + 0.3 * Math.sin(t * 0.003 + i * 1.9)) * (s.maxed ? 1.4 : 1);
        stars += `<path d="${STAR}" fill="${[RED, s.nobg ? "#F2B632" : "#FFF", DARK][i % 3]}" transform="translate(${f(34 + i * 96 + 34 * r2(i, 7))} ${f(52 + 26 * r2(i, 8))}) rotate(${f(Math.sin(t * 0.001 + i) * 12)}) scale(${z.toFixed(2)})"/>`;
      }

      // The bottle: 92,-8 is its nozzle. It leans back, and shakes while it squirts.
      const squirt = k.clamp(Math.max(0, s.v) * 5) * (1 - done), shake = Math.sin(t * 0.03) * s.mv * 1.5;
      const angle = k.lerp(-152, -166, done) + shake + Math.sin(t * 0.0015) * 1.5, bx = x + 2 - 40 * done, by = MID - 15 - 5 * done + Math.sin(t * 0.0021) * 1.2, z = 0.34;
      // What is left in it stays level, whatever the bottle does.
      const left = k.lerp(178, 46, p), rad = (angle * Math.PI) / 180, up = [Math.sin(rad), -Math.cos(rad)];
      const cx = 92 + 0, cy = left, sloshed = 3 * Math.sin(t * 0.006) * (0.3 + s.mv);
      const juice = `<g transform="translate(${f(cx)} ${f(cy)}) rotate(${f(-angle + sloshed)})"><path d="M-140 0Q-70-4 0 0T140 0V260H-140Z" fill="${RED}"/><path d="M-140 0Q-70-4 0 0T140 0" fill="none" stroke="#F0584E" stroke-width="4"/></g>`;
      const drop = (t * 0.0011) % 1, jet = squirt > 0.05
        ? `<path d="M${f(bx)} ${f(by)}Q${f(bx + 1.5 * Math.sin(t * 0.04))} ${f((by + wave(x)) / 2)} ${f(x + 1)} ${f(wave(x))}" stroke="${RED}" stroke-width="${f(2 + 3 * squirt)}" stroke-linecap="round" fill="none"/><ellipse cx="${f(x + 1)}" cy="${f(wave(x))}" rx="${f(4 + 3 * squirt)}" ry="4" fill="${RED}"/>`
        : done < 0.5 ? `<path d="M0-4Q3.400 1 0 3.400Q-3.400 1 0-4Z" transform="translate(${f(bx)} ${f(by + 3 + 9 * Math.max(0, drop - 0.6) * 2)}) scale(${f(k.clamp(drop * 2))})" fill="${RED}"/>` : "";
      const bottle = `<ellipse cx="${f(x - 2 - 34 * done)}" cy="${MID + 9}" rx="16" ry="2.600" fill="#8A4A10" fill-opacity=".16"/>${jet}<g transform="translate(${f(bx)} ${f(by)}) rotate(${f(angle)}) scale(${z}) translate(-92 8)">
<path d="${GLASS}" fill="#FDF4E4"/><g clip-path="url(#${ID}glass)">${juice}<path d="M110 40H126V200H110Z" fill="#5A0D10" fill-opacity=".16"/><path d="M70 110V178" stroke="#E4F2F8" stroke-opacity=".85" stroke-width="5" stroke-linecap="round"/></g><path d="${GLASS}" fill="none" stroke="#B3141A" stroke-width="5" stroke-linejoin="round"/>
<path d="M92 108L117 148L92 188L67 148Z" fill="${CREAM}"/><path d="M92 119L110 148L92 177L74 148Z" fill="none" stroke="${GREEN}" stroke-width="3" stroke-linejoin="round"/><g transform="rotate(180 92 148)"><path d="M88.400 141Q85.500 156 92.500 168Q97.500 157 96 141Q92 138.500 88.400 141Z" fill="${RED}"/><path d="M92.200 140L92.800 134M87.500 139.500Q92 137.500 97 139.500" fill="none" stroke="${GREEN}" stroke-width="2.600" stroke-linecap="round"/></g>
<path d="M77 14H107V47H77Z" fill="${GREEN}"/><path d="M96 14H102V47H96Z" fill="#8DAA3C"/><path d="M77 16H107M77 45.500H107" stroke="${CREAM}" stroke-width="2.400"/><path d="M78 14V9Q77.500 6 82 5L88-8H96L102 5Q106.500 6 106 9V14Z" fill="#C4161C"/><path d="M85 5L89-4" stroke="#F0584E" stroke-width="2.400" stroke-linecap="round"/></g>`;
      return `<defs><clipPath id="${ID}glass"><path d="${GLASS}"/></clipPath><linearGradient id="${ID}plate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF"/><stop offset=".6" stop-color="#F8F0E2"/><stop offset="1" stop-color="#E2D2B8"/></linearGradient></defs>
${stars}${plate}${sauce}${goals}${bottle}${k.confetti(s, s.to - 6, 70, [RED, "#F5C54A", "#FFF", GREEN, "#F0701F"])}`;
    },
  });
})();
