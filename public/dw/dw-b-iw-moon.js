/*
  Cart layout of iw-moon ("Moon landing"): the cream rocket comes in from the left,
  turns upright on a long curve and lands tail first at the right. Every discount is
  a beacon on the moon that lights up as the rocket passes over it. When it stands, a
  white flag with the Earth on it goes up.
*/
(function () {
  const INK = "#23243A", SKY = "#1B2150", CORAL = "#E4553F", GOLD = "#F6B92B", CREAM = "#FFF6E3", STEEL = "#8D95C4";
  const ID = "dwb-iw-moon-";
  const EARTH = `<circle r="14" fill="#4FA3E3"/><path d="M-9-9Q-2-14 3-9Q1-4-4-3Q-6 2-11 0Q-13-5-9-9ZM2 1Q9-3 12 2Q10 9 4 11Q0 6 2 1Z" fill="#6CC08B"/><path d="M4-13.4A14 14 0 0 1-6 12.6A17 17 0 0 0 4-13.4Z" fill="${INK}" fill-opacity=".18"/>`;
  // The ground: low at the left, a gentle rise to the landing place at the right.
  const ground = (q) => 137 - 6 * q * q * (3 - 2 * Math.min(1, q));

  // The rocket, 56 high, standing on its feet at 0,0. `legs` and `fire` are 0..1,
  // `room` is how long the flame may get before it hits the ground.
  function rocket(f, t, legs, fire, push, room) {
    const spread = 9 + 9 * legs, foot = -5 + 5 * legs, long = fire * Math.min(room, 17 + 9 * push + 3 * Math.sin(t * 0.031) + 2 * Math.sin(t * 0.053));
    const flame = (w, l, c) => `<path d="M${-w}-9Q${f(-w * 0.9)} ${f(-9 + l * 0.55)} 0 ${f(-9 + l)}Q${f(w * 0.9)} ${f(-9 + l * 0.55)} ${w}-9Z" fill="${c}"/>`;
    const leg = (d) => `M${6 * d}-15L${f(spread * d)} ${f(foot - 1.5)}M${f((spread - 3) * d)} ${f(foot - 1)}H${f((spread + 3) * d)}`;
    return `${long > 0.5 ? flame(6, long, GOLD) + flame(3.4, long * 0.6, "#FFF1C2") : ""}<path d="${leg(-1)}${leg(1)}" fill="none" stroke="${STEEL}" stroke-width="2.4" stroke-linecap="round"/>
<path d="M-9-30Q-18-24-17-11L-8-15ZM9-30Q18-24 17-11L8-15Z" fill="${CORAL}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/><path d="M-5.5-13H5.5L7-8H-7Z" fill="#5C6494" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/><path d="M0-58C11-48 13-29 8-12H-8C-13-29-11-48 0-58Z" fill="${CREAM}"/><path d="M3-55C11-46 13-29 8-12H3C7-28 7-44 3-55Z" fill="#E6D8BC"/><path d="M0-58C5-53.5 8-48 9.4-42Q0-38.5-9.4-42C-8-48-5-53.5 0-58Z" fill="${CORAL}"/><path d="M0-58C11-48 13-29 8-12H-8C-13-29-11-48 0-58Z" fill="none" stroke="${INK}" stroke-width="1.4"/><circle cy="-30" r="5.2" fill="#7FC8F8" stroke="${INK}" stroke-width="1.6"/><path d="M-2.6-31Q-1.8-33 .4-33.2" fill="none" stroke="#FFF" stroke-width="1.3" stroke-linecap="round"/>`;
  }

  // The flag, 46 high, grows out of the ground at 0,0 as `up` goes from 0 to 1.
  function flag(f, t, up) {
    if (up <= 0.01) return "";
    const w = (n) => Math.sin(t * 0.004 + n) * 1.2;
    return `<g transform="scale(1.12 ${f(up * 1.12)})"><ellipse rx="6" ry="1.8" fill="#8F96BF"/><path d="M0 0V-42" stroke="#6E76A8" stroke-width="2.2" stroke-linecap="round"/><path d="M0-41Q7 ${f(-44 + w(0))} 15-41T30 ${f(-41 + w(1))}V${f(-20 + w(1))}Q22 ${f(-17 + w(1))} 15-20T0-20Z" fill="#FFF" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/><g transform="translate(15 ${f(-30.5 + w(0.5) * 0.4)}) scale(.52)">${EARTH}</g></g>`;
  }

  window.DiscountWidgets.bar.scene("iw-moon", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700&display=swap",
    look: { ink: "#FBF4E4", nobgInk: INK, accent: "#FFC94F", nobgAccent: "#C23F2B", paper: SKY, font: "'Fraunces',Georgia,serif", weight: 700, size: 18.5 },
    layout: (W) => ({ from: 46, to: W - 40 }),

    back(s, k) {
      const { W, H } = s;
      let stars = "";
      for (let i = 0; i < W / 13; i++) stars += `<circle cx="${k.f(W * k.rnd(i, 1))}" cy="${k.f(6 + 118 * k.rnd(i, 2))}" r="${k.f(0.5 + 0.8 * k.rnd(i, 3))}" fill-opacity="${k.f(0.35 + 0.5 * k.rnd(i, 4))}"/>`;
      return `<defs><linearGradient id="${ID}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#171C47"/><stop offset=".75" stop-color="#2C3578"/></linearGradient><filter id="${ID}grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 -1.4 .86"/></filter></defs>
<rect width="${W}" height="${H}" fill="url(#${ID}sky)"/><g fill="#FFF">${stars}</g><rect width="${W}" height="${H}" filter="url(#${ID}grain)" opacity=".12"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x, p } = s, span = s.to - s.from, G = (gx) => ground((gx - s.from) / span), Z = 0.98;
      // It stops short of the last beacon, so that one stays in sight.
      const stop = s.tiers.length > 4 && W < 420 ? 26 : 35, goal = s.to - stop;
      const spot = (q) => s.from + q * span - stop * k.ease((q - 0.6) / 0.4);
      const down = (q) => 65 + (G(goal) - 28.5 * Z - 65) * Math.pow(k.clamp(q), 2.4); // middle of the rocket
      const turn = (q) => 78 * (1 - k.ease((q - 0.22) / 0.72));
      const age = s.top ? s.burst.age : 1e9;
      const settled = s.maxed ? k.clamp(age / 260) : 0, up = s.maxed ? k.back(k.clamp((age - 450) / 700)) : 0;
      const calm = k.clamp((1 - p) * 6), rx = spot(p), ry = down(p) + 1.6 * Math.sin(t * 0.0022) * calm, tilt = turn(p) + (1.6 * Math.sin(t * 0.0016) - 5 * s.v) * calm;
      let path = "", stars = "", rocks = "";
      const m = Math.max(2, Math.ceil((s.to - s.from) / 9));
      for (let i = 0; i <= m; i++) path += `${i ? "L" : "M"}${f(spot(i / m))} ${f(down(i / m))}`;
      const flown = p * m; // the part behind the rocket is solid gold, the rest a dotted plan
      let done = `M${f(spot(0) - 24)} ${f(down(0))}`;
      for (let i = 0; i < flown; i++) done += `L${f(spot(i / m))} ${f(down(i / m))}`;
      for (let i = 0; i < W / 60; i++) stars += `<path transform="translate(${f(20 + i * 60 + 34 * k.rnd(i, 6))} ${f(48 + 50 * k.rnd(i, 7))}) scale(${(0.3 + 0.32 * k.rnd(i, 8) * (1 + 0.5 * Math.sin(t * 0.002 + i * 2))).toFixed(2)})" d="M0-6L1.6-1.6L6 0L1.6 1.6L0 6L-1.6 1.6L-6 0L-1.6-1.6Z"/>`;
      const surface = (dy) => { let d = ""; for (let gx = -8; gx <= W + 12; gx += 14) d += `L${gx} ${f(G(gx) + dy + 1.2 * Math.sin(gx * 0.06 + dy))}`; return d; };
      for (let i = 0; i < W / 46; i++) {
        const cx = 14 + i * 46 + 26 * k.rnd(i, 11), rw = 6 + 8 * k.rnd(i, 12), cy = G(cx) + 4.6;
        rocks += `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rw)}" ry="${f(rw * 0.24)}" fill="#969DC6"/><path d="M${f(cx - rw)} ${f(cy + 0.4)}a${f(rw)} ${f(rw * 0.24)} 0 0 0 ${f(rw * 2)} 0" fill="none" stroke="#E4E7F6" stroke-width="1"/>`;
      }
      const tight = s.tiers.length > 4 && W < 420;
      const beacons = s.tiers.map((q, i) => {
        const on = q.reached, gy = G(q.x) + 2, h = q.last ? 36 : 28, r = (tight ? 10.5 : 12.5) * (q.last ? 1.1 : 1), c = on ? INK : s.nobg ? "#5C6494" : "#D5DAF5", beam = 0.16 + 0.05 * Math.sin(t * 0.004 + i);
        return `${on ? `<path d="M${f(q.x - 5)} ${f(gy - h)}L${f(q.x - 17)} 46H${f(q.x + 17)}L${f(q.x + 5)} ${f(gy - h)}Z" fill="url(#${ID}beam)" fill-opacity="${(s.nobg ? beam * 2.6 : beam * 2).toFixed(2)}"/>` : ""}<path d="M${f(q.x)} ${f(gy - h + 8)}V${f(gy - 2)}M${f(q.x)} ${f(gy - 9)}L${f(q.x - 7)} ${f(gy)}M${f(q.x)} ${f(gy - 9)}L${f(q.x + 7)} ${f(gy)}" fill="none" stroke="${s.nobg ? "#6E76A8" : "#5C6494"}" stroke-width="2.6" stroke-linecap="round"/><g transform="translate(${f(q.x)} ${f(gy - h)}) scale(${((r / 12.5) * q.pop).toFixed(3)})">${on ? `<circle r="21" fill="url(#${ID}lamp)"/>` : ""}<circle r="12.5" fill="${on ? "#FFD35E" : s.nobg ? "#E6E9F8" : "#39427F"}" stroke="${on ? "#FFF1C2" : STEEL}" stroke-width="2"/><path d="M-8-4A9 9 0 0 1-3-8.6" fill="none" stroke="#FFF" stroke-opacity="${on ? 0.9 : 0.4}" stroke-width="1.7" stroke-linecap="round"/><g transform="scale(${q.truck ? 0.72 : 0.8})">${q.truck ? k.truck(c, 2.3) : k.percent(c, 2.6)}</g></g>`;
      }).join("");
      // Dust blown aside just before it touches down.
      const blow = k.ease((p - 0.82) / 0.14) * (1 - settled) + (s.maxed && age < 900 ? (1 - age / 900) * settled : 0);
      let dust = "";
      if (blow > 0.03) for (let i = 0; i < 12; i++) {
        const q = (t / 900 + i * 0.37) % 1, d = i % 2 ? 1 : -1;
        dust += `<circle cx="${f(rx + d * (8 + q * (24 + (i % 3) * 6)))}" cy="${f(G(rx) + 1 - q * (3 + (i % 4) * 2.6))}" r="${f(2 + q * 3.6)}" fill="${s.nobg ? "#AEB4D6" : "#DDE0F2"}" fill-opacity="${(blow * 0.85 * (1 - q)).toFixed(2)}"/>`;
      }
      let puffs = "";
      if (s.mv > 0.06 && tilt > 25) for (let i = 0; i < 6; i++) {
        const q = (t * 0.0015 + i / 6) % 1, a = ((tilt + 90) * Math.PI) / 180, l = 34 + 26 * q;
        puffs += `<circle cx="${f(rx + Math.cos(a) * l + 5 * (k.rnd(i, 14) - 0.5))}" cy="${f(ry + Math.sin(a) * l + 9 * q * (k.rnd(i, 15) - 0.5))}" r="${f(1.8 + 3.6 * q)}" fill="${s.nobg ? "#B9BEDD" : "#D5DAF5"}" fill-opacity="${((1 - q) * 0.6 * Math.min(1, s.mv * 2)).toFixed(2)}"/>`;
      }
      const bounce = s.maxed && age < 420 ? 2.4 * Math.sin((Math.PI * age) / 420) : 0;
      return `<defs><linearGradient id="${ID}beam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FFD35E"/><stop offset="1" stop-color="#FFD35E" stop-opacity="0"/></linearGradient><radialGradient id="${ID}lamp"><stop offset=".45" stop-color="#FFD35E" stop-opacity=".6"/><stop offset="1" stop-color="#FFD35E" stop-opacity="0"/></radialGradient></defs>
<g fill="${s.nobg ? GOLD : "#FFF"}" fill-opacity=".9">${stars}</g>
<g transform="translate(${f(30 - 8 * p)} ${f(112 + 8 * p)}) rotate(-14) scale(${f(1.75 - 0.35 * p)})">${s.nobg ? "" : `<circle r="17.5" fill="#7FC8F8" fill-opacity=".13"/>`}${EARTH}</g>
<path d="${path}" fill="none" stroke="${s.nobg ? "#8D95C4" : "#AEB8EE"}" stroke-width="2.2" stroke-linecap="round" stroke-dasharray=".1 7"/>${p > 0.01 ? `<path d="${done}" fill="none" stroke="${GOLD}" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 6"/>` : ""}
<path d="M-8 143${surface(0)}V${s.nobg ? 143 : 190}H-8Z" fill="#C9CDE6"/><path d="M-8 143${surface(4)}V${s.nobg ? 143 : 190}H-8Z" fill="#B4BADB"/>${rocks}
<g transform="translate(${f(goal - 47)} ${f(G(goal - 47) + 3)})">${flag(f, t, up)}</g>
<ellipse cx="${f(rx)}" cy="${f(G(rx) + 2)}" rx="${f(9 + 13 * p)}" ry="2.8" fill="${INK}" fill-opacity="${(0.08 + 0.3 * p * p).toFixed(2)}"/>
${s.nobg ? "" : `<path d="M-8 190V143.5${Array.from({ length: Math.ceil(W / 26) + 1 }, (_, i) => `L${i * 26} ${f(141.5 + 3 * k.rnd(i, 21))}L${i * 26 + 12} ${f(142 + 2.4 * k.rnd(i, 22))}`).join("")}L${W + 8} 143V190Z" fill="#12173E"/>`}
${puffs}<g transform="translate(${f(rx)} ${f(ry - bounce)}) rotate(${f(tilt)}) scale(${Z}) translate(0 29)">${rocket(f, t, k.ease((p - 0.72) / 0.2), 1 - settled, s.mv, tilt > 25 ? 99 : 11 + G(rx) - ry - 28.5 * Z)}</g>${dust}
${beacons}
${k.confetti(s, rx, 62, [CORAL, GOLD, CREAM, "#7FC8F8", "#B9C0E8"])}`;
    },
  });
})();
