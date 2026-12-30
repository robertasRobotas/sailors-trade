/*
  Cart layout of gn-crayon ("Crayon art"): the thermometer lies on its side. Its
  round face runs to the right with a crayon in its hand and leaves the tube full
  of scribbles, from cold blue to hot red. Lines "boil" about twice a second.
*/
(function () {
  const INK = "#1B1B3A", PAPER = "#FFF4DC", SUN = "#FFC93C", ID = "dwb-gn-crayon-", MID = 113, R = 15;
  const HEAT = [[0, [74, 140, 255]], [0.35, [150, 96, 240]], [0.65, [240, 80, 138]], [0.85, [240, 80, 50]], [1, [226, 46, 34]]];

  window.DiscountWidgets.bar.scene("gn-crayon", {
    fonts: "https://fonts.googleapis.com/css2?family=Gaegu:wght@700&display=swap",
    look: { labelSize: 13, ink: PAPER, nobgInk: INK, accent: SUN, nobgAccent: "#C7281A", paper: "#1D3FB8", font: "Gaegu,'Comic Sans MS',cursive", weight: 700, size: 22, wide: 0.55 },
    idleMs: 90,
    layout: (W) => ({ from: 46, to: W - 46 }),

    // Blue sugar paper with doodles pressed into it.
    back(s, k) {
      const { W, H } = s, { f } = k, art = ["M0-9L2.600-2.800L9-2.600L4 1.500L5.800 8L0 4.200L-5.800 8L-4 1.500L-9-2.600L-2.600-2.800Z", "M0 0C1-3 5-2 4 2C3 6-5 6-6 0C-6-7 5-9 8-3C10 3 6 9 0 10", "M-10 2Q-7-6-4 0T2 0T8-1", "M-8 7V-2L0-9L8-2V7ZM-2 7V1H3V7", "M0 6C-10-1-6-9 0-4C6-9 10-1 0 6Z"];
      let doodles = "";
      for (let i = 0; i < W / 74; i++) doodles += `<path transform="translate(${f(26 + i * 74 + 22 * k.rnd(i, 1))} ${f(i % 2 ? 58 + 8 * k.rnd(i, 2) : 80 - 14 * k.rnd(i, 2))}) rotate(${f(40 * (k.rnd(i, 3) - 0.5))}) scale(1.150)" d="${art[(i * 3) % 5]}"/>`;
      return `<defs><pattern id="${ID}grain" width="35" height="35" patternUnits="userSpaceOnUse">${Array.from({ length: 46 }, (_, i) => `<circle cx="${f(35 * k.rnd(i, 11))}" cy="${f(35 * k.rnd(i, 12))}" r="${f(0.5 + 0.6 * k.rnd(i, 13))}" fill="${i % 2 ? "#FFF" : "#00001E"}" fill-opacity="${i % 2 ? 0.1 : 0.2}"/>`).join("")}</pattern></defs>
<rect width="${W}" height="${H}" fill="#1D3FB8"/><rect width="${W}" height="${H}" fill="url(#${ID}grain)"/><g fill="none" stroke="#FFF" stroke-opacity=".13" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round">${doodles}</g>`;
    },

    draw(s, k) {
      const { f, clamp } = k, { W, t, x, p } = s, seed = Math.floor(t / 400) % 4;
      const jit = (i, j, a) => (k.rnd(i, j, seed) - 0.5) * 2 * a, still = (i, j, a) => (k.rnd(i, j) - 0.5) * 2 * a;
      const ring = (cx, cy, rx, ry, n, amp, j, turn = 1, start = 0) => Array.from({ length: n }, (_, i) => { const a = start + (i / n) * Math.PI * 2 * turn, w = 1 + jit(i, j, amp); return [cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w]; });
      const L = 15, E = W - 15;
      const tube = (j, amp, r = R) => {
        const pts = [], n = Math.round((E - L) / 34);
        for (let i = 0; i <= n; i++) pts.push([L + R + ((E - L - 2 * R) * i) / n, MID - r + jit(i, j, amp)]);
        for (let i = 1; i < 6; i++) { const a = -Math.PI / 2 + (i / 6) * Math.PI; pts.push([E - R + Math.cos(a) * r + jit(i, j + 1, amp), MID + Math.sin(a) * r]); }
        for (let i = n; i >= 0; i--) pts.push([L + R + ((E - L - 2 * R) * i) / n, MID + r + jit(i, j + 2, amp)]);
        for (let i = 1; i < 6; i++) { const a = Math.PI / 2 + (i / 6) * Math.PI; pts.push([L + R + Math.cos(a) * r + jit(i, j + 3, amp), MID + Math.sin(a) * r]); }
        return k.smooth(pts, true);
      };
      // The scribble: one long zigzag in pieces, every piece a little hotter.
      const S0 = L + 8, pitch = 4.6, count = Math.floor((x - S0) / pitch), parts = Math.max(4, Math.round((s.to - S0) / 34)), per = Math.ceil((s.to - S0) / pitch / parts);
      const zig = (i) => { const zx = S0 + i * pitch, side = Math.min(1, 0.55 + (zx - L) / 40); return [zx + (i % 2 ? 5 : -1) + still(i, 41, 1.4), MID + (i % 2 ? -1 : 1) * (10.2 + still(i, 42, 1.6)) * side + jit(i, 43, 0.35)]; };
      let scribble = "", wash = "";
      for (let j = 0; j * per < count; j++) {
        const pts = [];
        for (let i = j * per; i <= Math.min(count, (j + 1) * per); i++) pts.push(zig(i));
        const c = k.mix(HEAT, (j + 0.5) / parts), a = S0 - 2 + j * per * pitch, b = Math.min(x, a + per * pitch + 1.5);
        wash += `<path d="M${f(a)} ${MID - 9}H${f(b)}V${MID + 9}H${f(a)}Z" fill="${c}" fill-opacity=".42"/>`;
        if (pts.length > 1) scribble += `<path d="${k.line(pts)}" stroke="${c}"/>`;
      }
      const pale = s.nobg ? "#7A7A92" : "#C9D3F4", yellow = s.nobg ? "#D98A00" : SUN;
      const marks = s.tiers.map((q, i) => {
        const y = 66, age = q.age, hot = age >= 0 && age < 1000, ink = q.reached ? INK : q.next ? (s.nobg ? INK : SUN) : pale;
        let art = "";
        if (hot) for (let j = 0; j < 11; j++) {
          const pr = clamp((age - (j % 3) * 40) / 650), a = (j / 11) * Math.PI * 2 + 0.3, d0 = 21 + 13 * k.out3(pr), d1 = d0 + 9 * (1 - pr) + 2;
          if (pr < 1) art += `<path d="M${f(Math.cos(a) * d0)} ${f(Math.sin(a) * d0 * 0.6)}L${f(Math.cos(a) * d1)} ${f(Math.sin(a) * d1 * 0.6)}" stroke="${[yellow, "#E8402E", "#F0508A"][j % 3]}" stroke-width="2.800" stroke-linecap="round" opacity="${(1 - pr).toFixed(2)}"/>`;
        }
        if (q.reached) art += `<path d="${k.smooth(ring(0, 0, 18, 15.5, 13, 0.06, 91 + i), true)}" fill="${SUN}"/><path d="M-11-6L-3-12M-13 1L5-13M-12 7L12-10M-7 11L14-3M2 13L15 5" stroke="#E9A500" stroke-opacity=".38" stroke-width="2.200" stroke-linecap="round"/>`;
        else {
          const lo = i ? s.tiers[i - 1].threshold : 0, part = q.next ? clamp((s.shown - lo) / (q.threshold - lo || 1)) : 0;
          art += `<path d="${k.smooth(ring(0, 0, 17, 14.5, 16, 0.045, 101 + i), true)}" fill="none" stroke="${q.next ? yellow : pale}" stroke-opacity="${q.next ? 0.5 : 0.8}" stroke-width="1.800" stroke-dasharray="${q.next ? "none" : "4 4"}" stroke-linecap="round"/>`;
          if (part > 0.02) art += `<path d="${k.smooth(ring(0, 0, 17.6, 15, Math.max(3, Math.round(18 * part)), 0.05, 111 + i, 1.06 * part, -1.6), false)}" fill="none" stroke="${yellow}" stroke-width="3.200" stroke-linecap="round"/>`;
        }
        return `<path d="M${f(q.x + jit(i, 61, 0.6))} 84.500L${f(q.x + jit(i, 62, 0.6))} 94" stroke="${q.reached ? yellow : pale}" stroke-width="2" stroke-linecap="round" stroke-dasharray="${q.reached ? "none" : "1 4"}"/><g transform="translate(${f(q.x)} ${y}) rotate(${i % 2 ? 4 : -4}) scale(${q.pop.toFixed(3)})">${art}<g transform="scale(${q.truck ? 0.82 : 0.95})">${q.truck ? k.truck(ink, 2.1) : k.percent(ink, 2.5)}</g></g>`;
      }).join("");
      const ticks = s.tiers.map((q, i) => `M${f(q.x + jit(i, 71, 0.4))} ${MID - R + 1}L${f(q.x + jit(i, 72, 0.8))} ${MID - R + 9}`).join("");

      // The face. Happier with every discount, amazed when one is reached.
      const accent = k.mix(HEAT, p), age = s.burst ? s.burst.age : 1e9, wow = age < 800 ? Math.sin(Math.PI * clamp(age / 800)) : 0;
      const hop = s.mv * 2.4 * Math.abs(Math.sin(t * 0.011)), cy = MID - 1 - hop - 3 * wow, joy = s.maxed ? 1 : clamp(0.15 + 0.6 * p);
      const blink = t && t % 4300 < 140 ? 0.12 : 1, ey = 7.6 + 2.6 * wow, look = s.v < -0.05 ? -2 : 2.1;
      const eye = (ex, i) => `<ellipse cx="${ex}" cy="-7" rx="${f(5.4 + wow)}" ry="${f(ey * blink)}" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>${blink === 1 ? `<circle cx="${f(ex + look + jit(i, 140, 0.3))}" cy="${f(-6.500 - wow)}" r="2.900" fill="${INK}"/><circle cx="${f(ex + look + 1)}" cy="-7.800" r=".9" fill="#FFF"/>` : ""}`;
      const mouth = wow > 0.1 ? `<path d="${k.smooth(ring(1, 11, 4.5 + 2 * wow, 3.5 + 4 * wow, 10, 0.05, 81), true)}" fill="#7A1020" stroke="${INK}" stroke-width="2.200"/>`
        : joy > 0.5 ? `<path d="M-9 6.500Q1 ${f(9 + jit(1, 82, 0.5))} 11 6.500Q9 ${f(13 + 7 * joy)} 1 ${f(13 + 7 * joy)}Q-7 ${f(13 + 7 * joy)}-9 6.500Z" fill="#7A1020" stroke="${INK}" stroke-width="2.200" stroke-linejoin="round"/><path d="M-3.500 ${f(11.500 + 6 * joy)}Q1 ${f(8.500 + 4.500 * joy)} 5.500 ${f(11.500 + 6 * joy)}" fill="none" stroke="#F0508A" stroke-width="2.400" stroke-linecap="round"/>`
        : `<path d="M-7 7Q1 ${f(9 + 12 * joy + jit(1, 82, 0.6))} 9 7" fill="none" stroke="${INK}" stroke-width="2.500" stroke-linecap="round"/>`;
      // The crayon draws in front of it, and is held up high at the end.
      const up = k.ease((p - 0.88) / 0.1), rub = s.mv * 4 * Math.sin(t * 0.025) + Math.sin(t * 0.002) * 1.2, hx = k.lerp(31, 29, up), hy = k.lerp(-4 + rub, -20 + 2 * Math.sin(t * 0.006), up), turn = k.lerp(38, -168, up);
      const arm = `<path d="M22 ${f(k.lerp(4, -6, up))}Q${f(hx - 1)} ${f(hy + 11)} ${f(hx)} ${f(hy)}" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><g transform="translate(${f(hx)} ${f(hy)}) rotate(${f(-turn)}) scale(.92)"><path d="M-4.500-13H4.500V9H-4.500Z" fill="${SUN}" stroke="${INK}" stroke-width="1.900" stroke-linejoin="round"/><path d="M-4.500 9H4.500L1.800 16.500H-1.800Z" fill="#F2A900" stroke="${INK}" stroke-width="1.900" stroke-linejoin="round"/><path d="M-4.500-9H4.500M-4.500 4.500H4.500" stroke="${INK}" stroke-width="1.600"/><path d="M-2-6V2" stroke="#FFF" stroke-opacity=".75" stroke-width="1.800" stroke-linecap="round"/></g><circle cx="${f(hx)}" cy="${f(hy)}" r="4.200" fill="${accent}" stroke="${INK}" stroke-width="2"/>`;
      const face = `<g transform="translate(${f(x)} ${f(cy)}) rotate(${f(s.v * 9 + Math.sin(t * 0.0014) * 2)}) scale(${(1 + 0.1 * wow).toFixed(3)})"><path d="${k.smooth(ring(0, 0, 25.500, 25.500, 18, 0.012, 41), true)}" fill="${accent}"/><path d="M-20 9L-9 20M-23 1L2 24M4 22L20 11M12 21L23 3" stroke="#FFF" stroke-opacity=".16" stroke-width="3" stroke-linecap="round"/><path d="M-19-9Q-15-18-6-21" fill="none" stroke="#FFF" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/><path d="${k.smooth(ring(0, 0, 26, 26, 18, 0.022, 51), true)}" fill="none" stroke="${INK}" stroke-width="2.800"/><path d="${k.smooth(ring(0, 0, 26.500, 26.500, 18, 0.035, 61), true)}" fill="none" stroke="${INK}" stroke-opacity=".35" stroke-width="1.400"/>
<circle cx="-15" cy="6" r="3.600" fill="#FF8FB0" fill-opacity=".65"/><circle cx="17" cy="6" r="3.600" fill="#FF8FB0" fill-opacity=".65"/>${eye(-7.5, 1)}${eye(9, 2)}${mouth}${arm}</g>`;
      return `<path d="${tube(1, 0.4)}" fill="${s.nobg ? "#FFF9EC" : PAPER}"/>${wash}<g fill="none" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".92">${scribble}</g>
<path d="M${L + 14} ${MID - 9.5}H${E - 16}" stroke="#FFF" stroke-opacity=".5" stroke-width="2.400" stroke-linecap="round"/><path d="${ticks}" stroke="${INK}" stroke-width="2.400" stroke-linecap="round"/><path d="${tube(11, 1)}" fill="none" stroke="${INK}" stroke-width="2.800" stroke-linejoin="round"/><path d="${tube(21, 1.7, R + 0.6)}" fill="none" stroke="${INK}" stroke-opacity=".35" stroke-width="1.400"/>
${marks}${face}
${k.confetti(s, x, 74, [SUN, "#E8402E", PAPER, "#F0508A", "#2E8B57", "#4A8CFF"])}`;
    },
  });
})();
