/*
  Cart layout of gn-pop-table ("Pop table"): the price table turned on its side.
  Every discount is a cell on a pin, and a fat marker draws the line along them to
  the right. A reached cell turns yellow and gets its scribbled check. Lines
  jitter like ink.
*/
(function () {
  const INK = "#1A1060", PAPER = "#FFF6E0", YELLOW = "#FFE600", RED = "#C2241F", BLUE = "#2B1BD9", ID = "dwb-gn-pop-table-", LINE = 127;

  window.DiscountWidgets.bar.scene("gn-pop-table", {
    fonts: "https://fonts.googleapis.com/css2?family=Gochi+Hand&display=swap",
    look: { labelSize: 13, ink: PAPER, nobgInk: INK, accent: YELLOW, nobgAccent: RED, paper: RED, font: "'Gochi Hand',system-ui,sans-serif", weight: 400, size: 22, wide: 0.47 },
    idleMs: 90,
    layout: (W) => ({ from: W < 420 ? 70 : 76, to: W - 44 }),

    // Halftone that swells towards the lower right, over comic-book rays.
    back(s, k) {
      const { W, H } = s, { f } = k;
      let rays = "", dots = "";
      for (let i = 0; i < 22; i += 2) { const a = Math.PI + (i / 22) * Math.PI, b = Math.PI + ((i + 1) / 22) * Math.PI; rays += `M${W / 2} 190L${f(W / 2 + W * Math.cos(a))} ${f(190 + W * Math.sin(a))}L${f(W / 2 + W * Math.cos(b))} ${f(190 + W * Math.sin(b))}Z`; }
      for (let j = 0; j < 9; j++) for (let x = j % 2 ? 6 : 0; x <= W; x += 12) {
        const r = 0.5 + 3.1 * Math.sin(((j + 0.5) / 9) * Math.PI) * (0.25 + (0.75 * x) / W);
        dots += `M${f(x - r)} ${48 + j * 10.5}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0`;
      }
      return `<rect width="${W}" height="${H}" fill="${RED}"/><path d="${rays}" fill="#A81A17" fill-opacity=".55"/><path d="${dots}" fill="#E8482A" fill-opacity=".75"/><rect x="1.500" y="1.500" width="${W - 3}" height="${H - 3}" rx="13" fill="none" stroke="${INK}" stroke-width="3"/>`;
    },

    draw(s, k) {
      const { f, clamp } = k, { W, t, x } = s, seed = Math.floor(t / (s.burst && s.burst.age < 1300 ? 130 : 380)) % 4;
      const jit = (i, j, a) => (k.rnd(i, j, seed) - 0.5) * 1.8 * a, still = (i, j, a) => (k.rnd(i, j) - 0.5) * 2 * a;
      const ring = (rx, ry, n, amp, j, turn = 1) => Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + (i / n) * Math.PI * 2 * turn, w = 1 + jit(i, j, amp); return [Math.cos(a) * rx * w, Math.sin(a) * ry * w]; });
      const wave = (a, b, j, amp) => { const n = Math.max(2, Math.round((b - a) / 17)), pts = []; for (let i = 0; i <= n; i++) { const px = a + ((b - a) * i) / n; pts.push([px, LINE + 1.6 * Math.sin(px / 19) + jit(i, j, amp)]); } return k.smooth(pts, false); };
      const gap = Math.min(...s.tiers.map((q, i) => q.x - (i ? s.tiers[i - 1].x : s.from + 8))), z = Math.min(1, (gap - 4) / 46);
      const cells = s.tiers.map((q, i) => {
        const age = q.age, hot = age >= 0 && age < 1100, tilt = [-3, 2.5, -1.5][i % 3] + 1.2 * Math.sin(t * 0.0016 + i * 2), y = 77 + 6 * (1 - z), h = 24, w = 23;
        const box = (dx, dy, j) => { const c = [[-w, -h], [w, -h], [w, h], [-w, h]].map((c, m) => [c[0] + dx + still(m, i + 30, 1.3) + jit(m, j, 0.35), c[1] + dy + still(m, i + 40, 1.3) + jit(m, j + 1, 0.35)]); return k.line(c, true); };
        const ink = INK, lo = i ? s.tiers[i - 1].threshold : 0, part = q.next ? clamp((s.shown - lo) / (q.threshold - lo || 1)) : 0;
        let sun = "";
        if (hot) {
          const ps = clamp(age / 800), r = 40 * (0.55 + 0.55 * k.out3(ps)), o = 1 - clamp((ps - 0.6) / 0.4), pts = [];
          for (let j = 0; j < 26; j++) { const a = (j / 26) * Math.PI * 2 + age * 0.0008, rr = (j % 2 ? 0.66 : 1) * r; pts.push([Math.cos(a) * rr, Math.sin(a) * rr * 0.86]); }
          sun = `<path d="${k.line(pts, true)}" fill="${PAPER}" stroke="${INK}" stroke-width="2.600" stroke-linejoin="round" opacity="${o.toFixed(2)}"/>`;
        }
        const drawn = q.reached ? clamp((age - 100) / 380) : 0;
        const icon = q.reached ? `<path d="${k.smooth(ring(17, 13.5, 13, 0.06, 90 + i), true)}" fill="${PAPER}"/>`
          : q.next ? `<path d="${k.smooth(ring(17.5, 15, 16, 0.05, 100 + i), true)}" fill="none" stroke="${RED}" stroke-opacity=".28" stroke-width="2"/>${part > 0.02 ? `<path d="${k.smooth(ring(17.5, 15, Math.max(3, Math.round(18 * part)), 0.05, 100 + i, 1.05 * part), false)}" fill="none" stroke="${RED}" stroke-width="3.200" stroke-linecap="round"/>` : ""}` : "";
        const check = drawn > 0.02 ? `<g transform="translate(16-19)"><path d="M-9-1Q-5 3-3.500 8Q2-5 12-13" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" pathLength="100" stroke-dasharray="${f(100 * drawn)} 200"/><path d="M${f(-9 + jit(1, 210, 0.5))}-1Q-5 3-3.500 ${f(8 + jit(2, 210, 0.5))}Q2-5 ${f(12 + jit(3, 210, 0.6))}-13" fill="none" stroke="#FF4B3E" stroke-width="4.600" stroke-linecap="round" stroke-linejoin="round" pathLength="100" stroke-dasharray="${f(100 * drawn)} 200"/></g>` : "";
        return `<path d="M${f(q.x)} ${y + h * z}V${LINE}" stroke="${INK}" stroke-width="3.200" stroke-linecap="round"/><g transform="translate(${f(q.x)} ${y}) rotate(${f(tilt)}) scale(${(z * q.pop).toFixed(3)})">${sun}<path d="${box(3.5, 3.5, 60)}" fill="${INK}"/><path d="${box(0, 0, 50 + i * 2)}" fill="${q.reached ? YELLOW : PAPER}" stroke="${INK}" stroke-width="2.800" stroke-linejoin="round"/>
<path d="M-20-16.500H20M-20 17.500H20" stroke="${INK}" stroke-opacity="${q.reached ? 0.28 : 0.2}" stroke-width="1.500" stroke-dasharray="${q.reached ? "none" : "3 3"}"/>${icon}<g opacity="${q.reached || q.next ? 1 : 0.62}" transform="scale(${q.truck ? 1.02 : 1.08})">${q.truck ? k.truck(ink, 2.2) : k.percent(ink, 2.6)}</g>${check}</g>`;
      }).join("");
      const knots = s.tiers.map((q, i) => `<g transform="translate(${f(q.x)} ${f(LINE + 1.6 * Math.sin(q.x / 19))}) scale(${q.pop.toFixed(3)})"><path d="${k.smooth(ring(6.6, 6.6, 9, 0.06, 130 + i), true)}" fill="${q.reached ? "#FF4B3E" : PAPER}" stroke="${INK}" stroke-width="2.600"/></g>`).join("");

      // The marker, nib on 0,0 and leaning far back over what it has drawn, so
      // that it stays below the icons.
      const nx = x, ny = LINE + 1.6 * Math.sin(x / 19), top = s.top && s.burst.age < 900 ? Math.sin((Math.PI * s.burst.age) / 900) : 0;
      const lean = -61 + 5 * s.v + 4 * s.mv * Math.sin(t * 0.02) + 1.4 * Math.sin(t * 0.0017) - 10 * top, lift = 12 * top + (s.mv < 0.02 ? 1.2 + 1.2 * Math.sin(t * 0.002) : 0);
      const pen = `<g transform="translate(${f(nx)} ${f(ny - lift)}) rotate(${f(lean)}) scale(${(0.64 + 0.28 * z).toFixed(3)})"><path d="M7-17H15V-66Q15-72 9-74L5-72Z" fill="${INK}"/><path d="M-3.500 0Q-4-6-6.500-12H6.500Q5-6 3 1Z" fill="${YELLOW}" stroke="${INK}" stroke-width="2.400" stroke-linejoin="round"/><path d="M-7-11H7L10-23H-10Z" fill="${PAPER}" stroke="${INK}" stroke-width="2.600" stroke-linejoin="round"/>
<path d="M-11-23H11V-64Q11-70 5-70H-5Q-11-70-11-64Z" fill="${BLUE}" stroke="${INK}" stroke-width="2.800" stroke-linejoin="round"/><path d="M-9.600-33H9.600V-54H-9.600Z" fill="${YELLOW}"/><path d="M-11-33H11M-11-54H11" stroke="${INK}" stroke-width="2.200"/><path d="M1.500-51L-5-42.500H-.500L-3-35.500L5.500-45.500H.800L4-51Z" fill="#FF4B3E" stroke="${INK}" stroke-width="1.300" stroke-linejoin="round"/><path d="M-6.500-29V-26M-6.500-65V-58" stroke="#FFF" stroke-opacity=".8" stroke-width="2.600" stroke-linecap="round"/></g>`;
      let dash = "";
      if (s.v > 0.08) for (let i = 0; i < 3; i++) { const q = (t * 0.004 + i / 3) % 1; dash += `<path d="M${f(x + 7 + 4 * q + i * 2)} ${f(LINE - 13 + i * 5)}l${f(6 + 3 * q)} ${f(-5 + i * 3.5)}" stroke="${s.nobg ? INK : PAPER}" stroke-width="2.200" stroke-linecap="round" opacity="${(Math.min(1, s.v * 2) * (1 - q)).toFixed(2)}"/>`; }
      const done = wave(14, Math.max(24, x), 5, 0.7);
      return `<path d="${wave(14, W - 14, 3, 0.6)}" fill="none" stroke="${s.nobg ? "#8D86BE" : PAPER}" stroke-opacity=".85" stroke-width="2.600" stroke-linecap="round" stroke-dasharray="1 8"/>
${cells}<path d="${done}" fill="none" stroke="${INK}" stroke-width="12.500" stroke-linecap="round"/><path d="${done}" fill="none" stroke="${YELLOW}" stroke-width="7.400" stroke-linecap="round"/><path d="${wave(16, Math.max(22, x - 4), 8, 0.9)}" fill="none" stroke="#FFF" stroke-opacity=".75" stroke-width="1.700" stroke-linecap="round" stroke-dasharray="26 9 7 13" transform="translate(0-1.600)"/>
${knots}${dash}${pen}
${k.confetti(s, x, 72, [YELLOW, "#E8402E", PAPER, "#F0508A", "#2E8B57", "#4A8CFF"])}`;
    },
  });
})();
