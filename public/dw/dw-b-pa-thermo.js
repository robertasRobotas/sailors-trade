/*
  Cart layout of pa-thermo ("Dog bone"): one long bone fills with orange from left to
  right, and a dog walks along on top of it, right where the orange has got to. Every
  discount is a paw print on the bone.
*/
(function () {
  const INK = "#2C1F0C", FILL = "#E08A3C", CREAM = "#FFF8EA", TAN = "#B5713A", DEEP = "#8F5428", RED = "#D1495B";
  const CY = 114, HALF = 15, TOP = CY - HALF;
  const STAR = "M0-7Q1-1 7 0Q1 1 0 7Q-1 1-7 0Q-1-1 0-7Z";
  const PAW = '<ellipse cy="2" rx="4.5" ry="3.6"/><circle cx="-5" cy="-3" r="1.8"/><circle cx="-1.7" cy="-5.5" r="1.8"/><circle cx="2" cy="-5.5" r="1.8"/><circle cx="5.3" cy="-3" r="1.8"/>';

  // The bone of the floating widget, lying down, with a shaft as long as needed.
  // One end is [distance from the shaft, distance from the middle] for each point.
  const END = [[12, -16], [18, -20], [26, -29], [34, -22], [43, -14], [35, -4], [32, 0], [37, 4], [45, 13], [36, 22], [27, 29], [17, 20], [11, 16], [0, HALF]];
  function bonePath(x0, x1) {
    const side = (x, dir) => { let d = ""; for (let i = 0; i < END.length; i += 2) d += `Q${x + dir * END[i][0]} ${CY + dir * END[i][1]} ${x + dir * END[i + 1][0]} ${CY + dir * END[i + 1][1]}`; return d; };
    return `M${x0} ${TOP}H${x1}${side(x1, 1)}H${x0}${side(x0, -1)}Z`;
  }

  // The dog faces right, 0,0 is under its middle. `run` is the phase of its steps, `go` how much it walks.
  function dog(t, run, go, wag, happy, f) {
    const leg = (hx, phase, far) => {
      const a = Math.sin(run + phase) * 8 * go, up = Math.max(0, Math.cos(run + phase)) * 4 * go, c = far ? "#E3D3B8" : CREAM;
      const d = `M${hx} -19Q${f(hx + a * 0.2 + 1.5)} -9 ${f(hx + a)} ${f(-3.2 - up)}l2.4 0`;
      return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="8.4" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>`;
    };
    const bob = Math.abs(Math.sin(run)) * 1.5 * go + Math.sin(t * 0.0028) * 0.5, w = Math.sin(t * wag) * (6 + 8 * happy), blink = (t + 900) % 3300 < 130, nod = Math.sin(t * 0.0016) * 3 - go * 3;
    const tail = `M-19 -31Q-28 -36 ${f(-28 + w * 0.5)} -47`;
    return `${leg(-12, 2.6, true)}${leg(12, 0, true)}<g transform="translate(0 ${f(-bob)})"><path d="${tail}" fill="none" stroke="${INK}" stroke-width="7.6" stroke-linecap="round"/><path d="${tail}" fill="none" stroke="${TAN}" stroke-width="4.4" stroke-linecap="round"/></g>${leg(-17, 0, false)}${leg(9, 2.9, false)}
<g transform="translate(0 ${f(-bob)})"><path d="M-22-24Q-23-36-12-36Q2-34 9-39L21-33Q21-18 11-16Q-3-13-13-15Q-21-16-22-24Z" fill="${CREAM}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M-21-25Q-22-35-12-35Q-5-34.5-2-34.5Q0-25-8-22Q-16-19-21-25Z" fill="${TAN}"/><path d="M-14-16Q0-15 10-17.5" fill="none" stroke="#DCC9A6" stroke-width="2.2" stroke-linecap="round"/><path d="M8-38.5L21-32.5" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M8-38.5L21-32.5" stroke="${RED}" stroke-width="4.2" stroke-linecap="round"/><circle cx="18.5" cy="-28.5" r="2.8" fill="#F2B134" stroke="${INK}" stroke-width="1.1"/>
<g transform="rotate(${f(nod)} 14 -38)">${happy ? `<path d="M27.5-37.5Q28-30 31-30.5Q33.5-31 32-38Z" fill="#F0808F" stroke="${INK}" stroke-width="1.2"/>` : ""}<path d="M8-45Q9-55 19-55.5Q26-55.5 28.5-49.5Q37-49.5 38-44.5Q38-37.5 29-36.5Q20-34 13-36.5Q7-39 8-45Z" fill="${CREAM}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M15-54Q22-56 26.5-51Q28-46 23-43.5Q17-43 16-48Z" fill="${TAN}"/>
${blink ? `<path d="M21.5-47.5H25.5" stroke="${INK}" stroke-width="1.7" stroke-linecap="round"/>` : `<circle cx="23.5" cy="-47.5" r="2.2" fill="${INK}"/><circle cx="24.3" cy="-48.3" r=".7" fill="#FFF"/>`}<ellipse cx="36.6" cy="-47" rx="3" ry="2.5" fill="${INK}"/><path d="M36-44.5Q35-40.5 29-41" fill="none" stroke="${INK}" stroke-width="1.4" stroke-linecap="round"/><path d="M13-54Q4-55 4-44Q4-36 9.5-35.5Q15-37 16-45Q16.5-51 13-54Z" fill="${DEEP}" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round" transform="rotate(${f(-4 * go * Math.sin(run * 2) + 2)} 13 -53)"/></g></g>`;
  }

  window.DiscountWidgets.bar.scene("pa-thermo", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&display=swap",
    look: { ink: "#1F2A18", accent: "#7C330D", nobgAccent: "#9A4514", paper: "#DDF0E6", font: "'Fraunces',Georgia,serif", weight: 700, italic: true, size: 19, wide: 0.52 },
    layout: (W) => ({ from: 42, to: W - 60 }),

    back(s, k) {
      const { W, H } = s, f = k.f;
      let paws = "";
      for (let i = 0; i < W / 58; i++) paws += `<g transform="translate(${f(i * 58 + 16 + 20 * k.rnd(i, 1))} ${f(i % 2 ? 22 + 14 * k.rnd(i, 2) : 62 + 14 * k.rnd(i, 2))}) rotate(${f(-30 + 60 * k.rnd(i, 3))}) scale(${(0.8 + 0.5 * k.rnd(i, 4)).toFixed(2)})">${PAW}</g>`;
      return `<defs><linearGradient id="dwb-pa-thermo-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#97D0C5"/><stop offset=".75" stop-color="#BCE2DA"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#dwb-pa-thermo-wall)"/><ellipse cx="${W / 2}" cy="86" rx="${f(W * 0.42)}" ry="62" fill="#D3EEE7" fill-opacity=".6"/><g fill="#FFF" fill-opacity=".4">${paws}</g>
<path d="M0 128Q${f(W * 0.3)} 119 ${f(W * 0.6)} 126T${W} 122V150H0Z" fill="#6FAE9F"/><path d="M0 143Q${f(W * 0.3)} 139 ${f(W * 0.6)} 142T${W} 140V${H}H0Z" fill="#DDF0E6"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x, p } = s;
      const b0 = 56, b1 = W - 56, bone = bonePath(b0, b1), id = `dwb-pa-thermo-bone-${W}`;
      // The orange starts at the very end of the bone and fills its other end at the last discount.
      const front = k.lerp(p <= 0 ? 0 : 14, x, k.ease(p / 0.1)) + (W - s.to) * k.ease((p - 0.93) / 0.07);
      let edge = "";
      for (let y = CY - 32; y <= CY + 32; y += 4) edge += `L${f(front + Math.sin(y * 0.19 + t * 0.004) * (1.8 + 1.5 * s.mv) + Math.sin(y * 0.09 - t * 0.0026) * 1.3)} ${y}`;
      let bubbles = "";
      for (let i = 0; i < W / 40; i++) {
        const bx = ((i * 41 + t * 0.006 * (1 + k.rnd(i, 2))) % W), by = CY - 10 + 20 * k.rnd(i, 3) + Math.sin(t * 0.002 + i) * 1.5;
        if (bx < front - 8) bubbles += `<circle cx="${f(bx)}" cy="${f(by)}" r="${f(1 + 1.6 * k.rnd(i, 4))}"/>`;
      }
      const paws = s.tiers.map((q) => {
        const z = (q.last ? 1.08 : 1) * q.pop, ink = q.reached ? "#FFF4DD" : "#5A3A22", c = q.reached ? "#4A2A14" : "#F3E5CB";
        const toes = [[-10.5, -4.8], [-4, -10], [4, -10], [10.5, -4.8]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="2.9" ry="3.5" transform="rotate(${a * 2} ${a} ${b})"/>`).join("");
        return `<g transform="translate(${f(q.x)} ${CY + 1.5}) scale(${z.toFixed(3)})"><g fill="${c}" stroke="${q.reached ? "#4A2A14" : "#C7A97C"}" stroke-width="1.2">${toes}<path d="M0-6.5Q8-6 11 1.5Q13.5 9 7 11Q0 12.5-7 11Q-13.5 9-11 1.5Q-8-6 0-6.5Z"/></g><g transform="translate(0 3) scale(${q.truck ? 0.66 : 0.72})">${q.truck ? k.truck(ink, 2.3) : k.percent(ink, 2.5)}</g></g>`;
      }).join("");

      const age = s.top ? s.burst.age : 1e9, pop = age < 560 ? 1 + 0.04 * Math.sin((Math.PI * age) / 560) : 1;
      const hop = age < 1900 ? Math.abs(Math.sin(age * 0.0082)) * 9 * (1 - age / 1900) : 0, go = k.clamp(s.mv * 4), turn = s.v < -0.05 ? -1 : 1;
      const happy = s.maxed || (s.burst && s.burst.age < 2200) ? 1 : 0;
      const stars = !s.maxed ? "" : Array.from({ length: Math.round(W / 62) }, (_, i) => `<path d="${STAR}" fill="${["#F2B134", s.nobg ? RED : "#FFF", "#C2622A"][i % 3]}" transform="translate(${f(22 + i * 62 + 16 * k.rnd(i, 7))} ${f(58 + 22 * k.rnd(i, 8))}) scale(${((0.5 + 0.5 * k.rnd(i, 9)) * (0.75 + 0.3 * Math.sin(t * 0.003 + i * 1.9))).toFixed(2)})"/>`).join("");
      return `${stars}<ellipse cx="${W / 2}" cy="142" rx="${f(W / 2 - 14)}" ry="3" fill="#2F5F58" fill-opacity=".25"/>
<g transform="translate(${W / 2} ${CY}) scale(${pop.toFixed(3)}) translate(${-W / 2} ${-CY})"><clipPath id="${id}"><path d="${bone}"/></clipPath><path d="${bone}" fill="${CREAM}"/>
<g clip-path="url(#${id})">${p > 0 ? `<path d="M0 ${CY + 34}V${CY - 34}${edge}Z" fill="${FILL}"/><path d="M${edge.slice(1)}" fill="none" stroke="#F9C07C" stroke-width="3"/><g fill="#FFD9A6" fill-opacity=".75">${bubbles}</g>` : ""}
<path d="M0 ${CY + 7}H${W}V${CY + 34}H0Z" fill="${INK}" fill-opacity=".1"/><path d="M${b0 + 6} ${TOP + 5}H${b1 - 6}" stroke="#FFF" stroke-opacity=".55" stroke-width="2.6" stroke-linecap="round"/><path d="M15 100Q17 91 26 89M${W - 41} 91Q${W - 34} 86 ${W - 27} 91" fill="none" stroke="#FFF" stroke-opacity=".75" stroke-width="2.8" stroke-linecap="round"/></g>
<path d="${bone}" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/><path d="M27 114Q35 112 42 115M${W - 27} 114Q${W - 35} 116 ${W - 42} 113M34 128Q36 124 41 123M${W - 34} 100Q${W - 37} 104 ${W - 42} 105" fill="none" stroke="${INK}" stroke-width="1.9" stroke-linecap="round"/>${paws}</g>
<ellipse cx="${f(x)}" cy="${TOP + 1}" rx="${f(24 - hop)}" ry="2" fill="${INK}" fill-opacity=".22"/><g transform="translate(${f(x)} ${f(TOP - 0.5 - hop)}) scale(${(0.96 * turn).toFixed(2)} .96)">${dog(t, x / 8, go, 0.009 + 0.012 * happy, happy, f)}</g>
${k.confetti(s, x - 6, 70, ["#C2622A", "#F2B134", "#FFF", "#5A3A22", RED])}`;
    },
  });
})();
