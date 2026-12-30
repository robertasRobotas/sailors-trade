/*
  Cart layout of iw-ufo-retro ("Cow abduction, retro print"): the cow runs for it
  to the right, over a hill for every discount, and the saucer comes closer until
  it has her at the last one. Black and cream ink on coral only.
*/
(function () {
  const BLACK = "#1A1718", CREAM = "#EDE3CE", CORAL = "#E5615A", BASE = 137;
  const ID = "dwb-iw-ufo-retro-";

  const COW = "M-24-8Q-24-14-16-14H12Q18-14 20-10L24-16Q30-20 34-16L38-12Q40-4 34-2L26-2Q22 4 18 8L12 10H-12L-18 8Q-24 4-24-2Z";
  // The saucer of the floating widget; 0,0 is the middle of its hull.
  const SAUCER = `<g transform="translate(-106 -38)"><path d="M82 31Q84 11 106 11Q128 11 130 31ZM52 36Q106 20 160 36Q150 50 106 50Q62 50 52 36Z" fill="${BLACK}" stroke="${CREAM}" stroke-width="2.4" paint-order="stroke"/><path d="M92 27Q94 17 102 15M110 15Q118 17 120 27M64 36Q106 27 148 36" fill="none" stroke="${CREAM}" stroke-width="2" stroke-linecap="round"/></g>`;

  window.DiscountWidgets.bar.scene("iw-ufo-retro", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700&display=swap",
    look: { ink: BLACK, accent: "#4A0B0A", label: "#A32A20", nobgAccent: "#A32A20", paper: CORAL, font: "'Fraunces',Georgia,serif", weight: 700, size: 18.5 },
    layout: (W) => ({ from: W < 420 ? 74 : 92, to: W - 48 }),

    back(s, k) {
      const { W, H } = s, f = k.f, cx = W * 0.64;
      let rays = "", dots = "";
      for (let i = 0; i < 18; i++) {
        const a = Math.PI + (i / 18) * Math.PI, b = a + Math.PI / 36;
        rays += `M${f(cx)} 128L${f(cx + 900 * Math.cos(a))} ${f(128 + 900 * Math.sin(a))}L${f(cx + 900 * Math.cos(b))} ${f(128 + 900 * Math.sin(b))}Z`;
      }
      // Halftone that fades out upwards, like a cheap two-ink print.
      for (let r = 0; r < 7; r++) for (let i = 0; i < W / 9 + 1; i++) dots += `<circle cx="${f(i * 9 + (r % 2) * 4.5)}" cy="${f(132 - r * 6)}" r="${f(2.5 - r * 0.33)}"/>`;
      return `<defs><filter id="${ID}grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1" numOctaves="3" seed="11"/><feColorMatrix values="0 0 0 0 .93 0 0 0 0 .89 0 0 0 0 .81 0 0 0 -1.6 .95"/></filter></defs><rect width="${W}" height="${H}" fill="${CORAL}"/><path d="${rays}" fill="${CREAM}" fill-opacity=".13"/><circle cx="${f(cx)}" cy="116" r="38" fill="${CREAM}" fill-opacity=".34"/><g fill="${BLACK}" fill-opacity=".17">${dots}</g><rect x="-2" y="136" width="${W + 4}" height="50" fill="${CREAM}"/><rect width="${W}" height="136" filter="url(#${ID}grain)" opacity=".32"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x, p } = s, n = s.tiers.length;
      // One hill per discount, as wide as there is room.
      const hill = s.tiers.map((q, i) => {
        const near = Math.min(i ? q.x - s.tiers[i - 1].x : 99, i < n - 1 ? s.tiers[i + 1].x - q.x : 99);
        return { q, w: Math.min(q.last ? 40 : 36, near * 0.5), h: 25 };
      });
      const height = (gx) => hill.reduce((m, o) => { const u = Math.abs(gx - o.q.x) / o.w; return u < 1 ? Math.max(m, o.h * o.q.pop * (1 - u ** 3) ** 2) : m; }, 0) + 1.2 * Math.sin(gx * 0.045);
      const land = (a, b) => { let d = ""; for (let gx = a; ; gx = Math.min(b, gx + 4)) { d += `${d ? "L" : "M"}${f(gx)} ${f(BASE - height(gx))}`; if (gx >= b) return d; } };
      const ground = land(-4, W + 4);

      let stars = "";
      for (let i = 0; i < W / 62; i++) {
        const z = 0.5 + 0.5 * k.rnd(i, 3) + 0.12 * Math.sin(t * 0.002 + i * 2);
        stars += `<path transform="translate(${f(i * 62 + 14 + 34 * k.rnd(i, 1))} ${f(48 + 34 * k.rnd(i, 2))}) scale(${z.toFixed(2)})" d="M0-7L1.2-1.2L7 0L1.2 1.2L0 7L-1.2 1.2L-7 0L-1.2-1.2Z"/>`;
      }
      const icons = hill.map(({ q, w }) => {
        const c = q.reached ? CREAM : BLACK, z = Math.min(1.08, w / 24) * q.pop;
        return `${q.reached ? `<path d="${land(q.x - w, q.x + w)}Z" fill="${BLACK}"/>` : ""}<g transform="translate(${f(q.x)} ${f(BASE - 11.5 * q.pop)}) scale(${(z * (q.truck ? 0.8 : 0.9)).toFixed(3)})">${q.truck ? k.truck(c, 2.2) : k.percent(c, 2.7)}</g>`;
      }).join("");

      // The cow: hooves on the ground, turned with the slope. Gallop goes by distance.
      const got = s.maxed ? k.ease((s.top ? s.burst.age : 1e9) / 800) : 0, run = Math.min(1, s.mv * 1.6), step = x * 0.19;
      const hl = height(x - 13), hr = height(x + 13), gy = Math.max((hl + hr) / 2, height(x) - 1);
      const slope = Math.atan2(hl - hr, 26) * 45, back = s.v < -0.02 ? -1 : 1;
      const bob = Math.abs(Math.sin(step)) * 4 * run, cz = 0.8, cowY = BASE - gy - 18 * cz - bob - 2 - got * (3 + Math.sin(t * 0.003) * 1.5);
      const leg = (lx, a, wide) => `<path d="M${lx} 6L${lx + wide} 17.5" transform="rotate(${f(Math.sin(step + a) * 38 * run + got * Math.sin(t * 0.006 + a) * 16)} ${lx} 6)"/>`;
      const legs = `${leg(-15, 0, -0.5)}${leg(-10, 0.9, 0.5)}${leg(11, 3.3, -0.5)}${leg(16, 4.2, 0.5)}`;
      const tail = `<path d="M-23-7Q-31-${f(5 + 7 * run)}-${f(30 + 5 * run)} ${f(6 - 17 * run + Math.sin(t * 0.004) * 2)}"/>`;
      const ink = (c, w) => `<g fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round"><g stroke-width="${4.4 + w}">${legs}</g><g stroke-width="${2.6 + w}">${tail}<path d="M28-18L30-24M34-16L38-21M25-14L19-17"/></g><path d="${COW}" stroke-width="${w}" fill="${c}"/></g>`;
      const cow = `<g transform="translate(${f(x)} ${f(cowY)}) rotate(${f(slope + Math.sin(step) * 5 * run + got * Math.sin(t * 0.0025) * 5)}) scale(${cz * back} ${cz})">${ink(CREAM, 3.4)}${ink(BLACK, 0)}<circle cx="30.5" cy="-11.5" r="${f(1.7 + run * 0.7)}" fill="${CREAM}"/><g transform="translate(-3 -2) scale(${0.78 * back} .78)">${k.percent(CREAM, 3)}</g></g>`;

      // The saucer hangs back at first and is right above her at the end.
      const lag = (W < 420 ? 36 : 52) * (1 - k.ease((p - 0.55) / 0.45)), sx = x - lag + Math.sin(t * 0.0011) * 2, sy = 61 + Math.sin(t * 0.0019) * 1.6;
      const reach = k.lerp(sx + 8, x, k.ease((p - 0.6) / 0.4)) + Math.sin(t * 0.0016) * 5 * (1 - got), half = 17 + 13 * k.ease((p - 0.6) / 0.4);
      let lights = "", dust = "", prints = "";
      for (let i = -2; i <= 2; i++) lights += `<circle cx="${i * 12}" cy="5" r="2.5" fill="${CREAM}" fill-opacity="${(Math.floor(t / 260) + i + 2) % 5 === 0 ? 1 : 0.4}"/>`;
      if (run > 0.1) for (let i = 0; i < 4; i++) {
        const q = (t * 0.0018 + i / 4) % 1, dx = x - back * (24 + 26 * q);
        dust += `<circle cx="${f(dx)}" cy="${f(BASE - height(dx) - 3 - 9 * q * k.rnd(i, 4))}" r="${f(1.5 + 3.5 * q)}" stroke-opacity="${((1 - q) * run).toFixed(2)}" fill-opacity="${((1 - q) * run).toFixed(2)}"/>`;
      }
      for (let gx = s.from - 30; gx < x - 18; gx += 13) if (hill.every((o) => Math.abs(o.q.x - gx) > o.w)) prints += `<ellipse cx="${f(gx)}" cy="${f(BASE + 3.5 - height(gx))}" rx="2.6" ry="1.3"/>`;
      return `<g fill="${s.nobg ? CORAL : CREAM}">${stars}</g>
<path d="M${f(sx - 9)} ${f(sy + 6)}H${f(sx + 9)}L${f(reach + half)} ${BASE + 2}H${f(reach - half)}Z" fill="${s.nobg ? "#F3A9A2" : CREAM}" fill-opacity=".9"/>
<path d="${ground}V143H-4Z" fill="${CREAM}"/>${icons}
<path d="${ground}" fill="none" stroke="${BLACK}" stroke-width="1.4" stroke-opacity=".75"/>${p > 0 ? `<path d="${land(-4, s.maxed ? W + 4 : x)}" fill="none" stroke="${BLACK}" stroke-width="3.6" stroke-linejoin="round"/>` : ""}<g fill="${BLACK}">${prints}</g>
<g fill="${CREAM}" stroke="${BLACK}" stroke-width="1.2">${dust}</g>${cow}
<g transform="translate(${f(sx)} ${f(sy)}) rotate(${f(s.v * 8 + Math.sin(t * 0.0013) * 2)}) scale(.68)">${SAUCER}${lights}</g>
${k.confetti(s, s.to - 8, 76, [BLACK, CREAM, s.nobg ? CORAL : BLACK, CREAM])}`;
    },
  });
})();
