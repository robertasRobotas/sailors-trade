/*
  Cart layout of iw-campfire ("Campfire"): a camp in the forest at night. The fire
  with its percent face runs to the right along a row of wood piles and sets them
  alight; trees and tents light up as it gets there. Every discount is a lantern
  that hangs from the rope above.
*/
(function () {
  const INK = "#23243A", ACC = "#EE7A2E", RED = "#D8382A", GOLD = "#F6B92B", LIGHT = "#FFD964", CREAM = "#F3E6C8";
  const ID = "dwb-iw-campfire-", BASE = 138;
  const F1 = "M0-120C16-96 44-80 40-44C38-14 20 0 0 0C-20 0-40-14-40-44C-40-68-24-76-16-98C-8-84-4-80 0-120Z";
  const F2 = "M2-86C14-66 28-56 26-32C24-10 12 0 0 0C-14 0-26-10-26-30C-26-48-12-56-8-70C-2-60 0-64 2-86Z";
  const F3 = "M0-52C10-40 16-28 14-16C12-4 6 0 0 0C-8 0-14-6-14-16C-14-28-6-36 0-52Z";
  const TREE = "M0-100L20-66H11L30-34H17L38 0H-38L-17-34H-30L-11-66H-20Z";
  const FACE = `<g fill="none" stroke="#26262C" stroke-width="3.4"><ellipse cx="-6.5" cy="-6" rx="3.9" ry="4.3"/><ellipse cx="6.5" cy="6.2" rx="3.9" ry="4.3"/><path d="M8-10.5Q1 0-8 10.5" stroke-linecap="round"/></g>`;
  // Crossed logs, 0,0 in the middle of the pile's foot, 34 wide.
  const logs = (a, b, c, ring) => `<rect x="-17" y="-8" width="34" height="5.4" rx="2.7" transform="rotate(13 0 -5)" fill="${a}"/><rect x="-17" y="-8" width="34" height="5.4" rx="2.7" transform="rotate(-13 0 -5)" fill="${b}"/><rect x="-14" y="-3.4" width="28" height="5" rx="2.5" fill="${c}"/><circle cx="12" cy="-.9" r="1.7" fill="${ring}"/>`;
  const COLD = logs("#6E4630", "#80553A", "#5C3825", "#A57B58"), WARM = logs("#A0603A", "#C07A48", "#8A4E2E", "#E8B98A");
  // Shapes that come back many times are drawn once and reused, to keep a frame small.
  const SHAPES = `<path id="${ID}tree" d="${TREE}"/><path id="${ID}side" d="M0-100L20-66H11L30-34H17L38 0H12Q10-50 0-100Z"/><g id="${ID}fire"><path d="${F1}" fill="${RED}"/><path d="${F2}" fill="${ACC}"/><path d="${F3}" fill="${LIGHT}"/></g><g id="${ID}cold">${COLD}</g><g id="${ID}warm">${WARM}</g>`;
  const use = (id, rest = "") => `<use href="#${ID}${id}"${rest}/>`;

  window.DiscountWidgets.bar.scene("iw-campfire", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700&display=swap",
    look: { ink: "#FBF4E4", nobgInk: INK, accent: LIGHT, nobgAccent: "#BF431A", paper: "#24392A", font: "'Fraunces',Georgia,serif", weight: 700, size: 18.5 },
    layout: (W) => ({ from: 38, to: W - 46 }),

    back(s, k) {
      const { W, H } = s;
      let stars = "";
      for (let i = 0; i < W / 20; i++) stars += `<circle cx="${k.f(W * k.rnd(i, 1))}" cy="${k.f(5 + 80 * k.rnd(i, 2))}" r="${k.f(0.5 + 0.7 * k.rnd(i, 3))}" fill-opacity="${k.f(0.3 + 0.5 * k.rnd(i, 4))}"/>`;
      return `<defs><linearGradient id="${ID}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1D3029"/><stop offset=".78" stop-color="#3C5B3A"/></linearGradient><filter id="${ID}grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 -1.4 .86"/></filter></defs>
<rect width="${W}" height="${H}" fill="url(#${ID}sky)"/><g fill="#FFF6DC">${stars}</g><rect width="${W}" height="${H}" filter="url(#${ID}grain)" opacity=".12"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x, p } = s, tight = s.tiers.length > 4 && W < 420;
      const light = (gx, w = 60) => k.ease((x - gx + w * 0.6) / w); // how much of the fire reaches gx
      const flicker = 0.88 + 0.08 * Math.sin(t * 0.011) + 0.04 * Math.sin(t * 0.027);
      // Forest: a far row and a near one, each tree drawn dark and again lit.
      let far = "", near = "";
      const tree = (gx, z, dark, lit, side) => {
        const g = light(gx) * flicker;
        return `<g transform="translate(${f(gx)} ${BASE - 2}) scale(${z.toFixed(2)})">${use("tree", ` fill="${dark}"`)}${g > 0.02 ? `<g opacity="${g.toFixed(2)}">${use("tree", ` fill="${lit}"`)}${use("side", ` fill="${side}"`)}</g>` : ""}</g>`;
      };
      for (let i = 0; i < W / 33 + 1; i++) far += tree(i * 33 + 12 * k.rnd(i, 1), 0.42 + 0.2 * k.rnd(i, 2), s.nobg ? "#B9C9B4" : "#2C4733", s.nobg ? "#8FB07E" : "#4C7446", s.nobg ? "#7FA270" : "#436A40");
      for (let i = 0; i < W / 128; i++) near += tree(6 + i * 128 + 24 * k.rnd(i, 3), 0.62 + 0.12 * k.rnd(i, 4), s.nobg ? "#93AB90" : "#20372A", s.nobg ? "#6B9560" : "#5E8A4A", s.nobg ? "#5C8553" : "#4F7A42");
      // Tents between the trees.
      let tents = "";
      const many = Math.max(1, Math.round(W / 210));
      for (let i = 0; i < many; i++) {
        const gx = (W * (i + 0.5)) / many + 14, g = light(gx, 50) * flicker, [c, c2] = i % 2 ? ["#7FB3C8", "#5688A0"] : ["#E8875A", "#C4623B"];
        const tent = (a, b, door) => `<path d="M-25 0L-5-30L9 0Z" fill="${a}"/><path d="M-5-30L15-26L29 0H9Z" fill="${b}"/><path d="M-13 0L-5-22L2 0Z" fill="${door}"/>`;
        tents += `<g transform="translate(${f(gx)} ${BASE - 1})">${tent(s.nobg ? "#A9B3BE" : "#3F5A55", s.nobg ? "#8F9AA8" : "#334B49", s.nobg ? "#7C8794" : "#1E302D")}<g opacity="${g.toFixed(2)}">${tent(c, c2, LIGHT)}</g><path d="M-5-30V-35M-25 0L-30 2M29 0L34 2" stroke="${s.nobg ? "#7A5A3A" : "#A5815A"}" stroke-width="1.5" stroke-linecap="round"/></g>`;
      }
      const size = (0.385 + 0.05 * p) * (s.top && s.burst.age < 560 ? 1 + 0.14 * Math.sin((Math.PI * s.burst.age) / 560) : 1);
      const flame = (fx, fy, z, i) => {
        const w = 1 + 0.08 * Math.sin(t * 0.012 + i * 1.7) + 0.05 * Math.sin(t * 0.029 + i);
        return use("fire", ` transform="translate(${f(fx)} ${f(fy)}) rotate(${f(2.5 * Math.sin(t * 0.003 + i))}) scale(${(z * (2 - w)).toFixed(3)} ${(z * w).toFixed(3)})"`);
      };
      let piles = "", fires = "", glow = "";
      const n = Math.max(3, Math.round((s.to - s.from) / 40)), gap = (s.to - s.from) / n;
      for (let i = 0; i <= n; i++) {
        const gx = s.from + i * gap, lit = x >= gx - 1, away = k.clamp((x - gx - 6) / 22);
        if (lit) glow += `<circle cx="${f(gx)}" cy="${BASE - 10}" r="27" fill="url(#${ID}glow)"/>`;
        if (lit && away > 0.05) fires += flame(gx, BASE - 4, (0.17 + 0.035 * k.rnd(i, 5)) * away, i);
        piles += use(lit ? "warm" : "cold", ` transform="translate(${f(gx)} ${BASE + 1})"`);
      }
      // Lanterns on a rope that sags between the marks.
      const rope = (gx) => 47 + 1.2 * Math.sin(t * 0.001 + gx * 0.02), ends = [-8, ...s.tiers.map((q) => q.x), W + 8];
      let line = `M-8 ${f(rope(-8) - 1)}`;
      for (let i = 1; i < ends.length; i++) { const a = ends[i - 1], b = ends[i]; line += `Q${f((a + b) / 2)} ${f(rope((a + b) / 2) + Math.min(12, (b - a) * 0.09))} ${f(b)} ${f(rope(b))}`; }
      const lamps = s.tiers.map((q, i) => {
        const on = q.reached, z = (tight ? 0.86 : 1) * (q.last ? 1.12 : 1) * q.pop, sway = 4 * Math.sin(t * 0.0014 + i * 1.7) + 6 * s.mv * Math.sin(t * 0.006 + i), c = on ? "#9A2C14" : s.nobg ? "#5B6B62" : "#E9EFDF";
        return `<g transform="translate(${f(q.x)} ${f(rope(q.x))}) rotate(${f(sway)}) scale(${z.toFixed(3)})">${on ? `<circle cy="18" r="33" fill="url(#${ID}lamp)" fill-opacity="${flicker.toFixed(2)}"/>` : ""}<path d="M0 0V4M-7 8Q0 0 7 8" fill="none" stroke="${on ? "#7A4A2A" : s.nobg ? "#74836F" : "#9DB096"}" stroke-width="1.8" stroke-linecap="round"/><path d="M-9 7H9L11.5 10.5H-11.5Z" fill="${on ? RED : s.nobg ? "#93A18E" : "#748A6F"}"/><path d="M-10.5 10.5H10.5Q14.5 19 10.5 28H-10.5Q-14.5 19-10.5 10.5Z" fill="${on ? "#FFE28A" : s.nobg ? "#E3EADF" : "#3D5645"}" stroke="${on ? GOLD : s.nobg ? "#93A18E" : "#9DB096"}" stroke-width="1.6"/><path d="M-9 13Q-11.4 19-9 25.4" fill="none" stroke="#FFF" stroke-opacity="${on ? 0.95 : 0.35}" stroke-width="1.7" stroke-linecap="round"/><path d="M-11.5 28H11.5L9 31.5H-9Z" fill="${on ? RED : s.nobg ? "#93A18E" : "#748A6F"}"/><g transform="translate(.6 19.3) scale(${q.truck ? 0.72 : 0.8})">${q.truck ? k.truck(c, 2.3) : k.percent(c, 2.6)}</g></g>`;
      }).join("");
      // Between two piles the fire leaps a little.
      const step = ((x - s.from) / gap) % 1, hop = 5 * Math.sin(Math.PI * step), y = BASE - 4 - hop;
      const fl = 1 + 0.045 * Math.sin(t * 0.013) + 0.03 * Math.sin(t * 0.031);
      let embers = "";
      for (let i = 0; i < 9; i++) {
        const c = (t * 0.00045 + i / 9) % 1;
        embers += `<circle cx="${f(x + Math.sin(i * 2.4 + c * 5) * 20 - s.v * 26 * c)}" cy="${f(y - 26 - c * 44)}" r="${f(2 * (1 - c) + 0.5)}" fill="${s.nobg ? ACC : LIGHT}" fill-opacity="${((1 - c) * (0.5 + 0.5 * p)).toFixed(2)}"/>`;
      }
      let sparks = "";
      if (s.burst && s.burst.age < 700) for (let i = 0; i < 10; i++) {
        const e = k.out3(s.burst.age / 700), g = Math.PI * (0.9 + (i / 9) * 1.2), d = 26 + 20 * e, l = 7 * (1 - e) + 1;
        sparks += `M${f(x + Math.cos(g) * d)} ${f(y - 22 + Math.sin(g) * d)}l${f(Math.cos(g) * l)} ${f(Math.sin(g) * l)}`;
      }
      let grass = "", litGrass = "";
      for (let i = 0; i < W / 11; i++) {
        const gx = 4 + i * 11 + 6 * k.rnd(i, 6), d = `M${f(gx)} ${BASE + 3}l${f(-2)} ${f(-4 - 3 * k.rnd(i, 7))}M${f(gx)} ${BASE + 3}l1.6 ${f(-5 - 3 * k.rnd(i, 8))}`;
        if (gx < x + 24) litGrass += d; else grass += d;
      }
      return `<defs>${SHAPES}<radialGradient id="${ID}glow"><stop offset="0" stop-color="#FF9A3C" stop-opacity=".5"/><stop offset="1" stop-color="#FF9A3C" stop-opacity="0"/></radialGradient><radialGradient id="${ID}lamp"><stop offset=".2" stop-color="#FFD964" stop-opacity=".55"/><stop offset="1" stop-color="#FFD964" stop-opacity="0"/></radialGradient></defs>
${far}${near}${tents}
<path d="M-6 ${BASE - 3}Q${f(W * 0.25)} ${BASE - 6} ${f(W * 0.5)} ${BASE - 3.5}T${W + 6} ${BASE - 3}V${s.nobg ? 143 : 190}H-6Z" fill="${s.nobg ? "#6F8F5B" : "#24391F"}"/>
<circle cx="${f(x)}" cy="${f(y - 20)}" r="${f(66 * flicker)}" fill="url(#${ID}glow)"/>${glow}
<path d="${grass}" stroke="${s.nobg ? "#5C7C4B" : "#3A5530"}" stroke-width="1.5" stroke-linecap="round"/><path d="${litGrass}" stroke="${s.nobg ? "#84A862" : "#7FA04E"}" stroke-width="1.5" stroke-linecap="round"/>
<path d="${line}" fill="none" stroke="${s.nobg ? "#8A6A4A" : "#A5815A"}" stroke-width="1.7"/>
${fires}${embers}<path d="${sparks}" stroke="#FFC93C" stroke-width="2.4" stroke-linecap="round"/>
<g transform="translate(${f(x)} ${f(y + 1)}) rotate(${f(-13 * s.v + 2.4 * Math.sin(t * 0.0021))}) scale(${(size * (2 - fl)).toFixed(3)} ${(size * fl).toFixed(3)})"><path d="${F1}" fill="${RED}"/><path d="${F2}" fill="${ACC}"/><path d="${F3}" fill="${GOLD}"/><path d="M-31-52C-31-64-24-70-19-78" fill="none" stroke="#FF8D74" stroke-width="5" stroke-linecap="round"/><circle cy="-30" r="22" fill="${GOLD}"/><g transform="translate(0 -30) scale(1.2)">${FACE}</g></g>
${piles}${lamps}
${k.confetti(s, x, 74, [ACC, "#FFC93C", RED, "#7FC8F8", "#F0508A", CREAM])}`;
    },
  });
})();
