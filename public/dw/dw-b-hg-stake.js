/*
  Cart layout of hg-stake ("Flower meadow"): the meadow comes into bloom from left
  to right. A butterfly flies where the bloom has got to, and every discount is a
  tall flower of its own that opens when it gets there.
*/
(function () {
  const BLUE = "#3B5BA8", GREEN = "#6E9A63", DARK = "#4F7F4C", SOIL = 141;
  const PETALS = ["#E8503A", "#F6C940", "#F08DB0", "#5B86D6", "#FFFFFF", "#F2903E"];
  const r2 = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };

  // Flower heads around 0,0: daisy, poppy, tulip, bell-like cup.
  const HEADS = [
    (c) => `${[0, 45, 90, 135].map((a) => `<ellipse rx="8.4" ry="2.7" fill="${c}" transform="rotate(${a})"/>`).join("")}<circle r="3" fill="${c === "#F6C940" ? "#8A5A2B" : "#F6B92B"}"/>`,
    (c) => `<path d="M-8-1C-9-8-3-9 0-6C3-9 9-8 8-1C9 5 3 7 0 5C-3 7-9 5-8-1Z" fill="${c}"/><path d="M-5 1Q0 4 5 1" fill="none" stroke="#7A1E12" stroke-opacity=".3"/><circle cy="-1" r="2.3" fill="#3A2A22"/>`,
    (c) => `<path d="M-6 3C-8-3-7-8-5-9L-2-5L0-10L2-5L5-9C7-8 8-3 6 3Q0 8-6 3Z" fill="${c}"/><path d="M0-9Q-3-2 0 5Q3-2 0-9Z" fill="#7A1E12" fill-opacity=".13"/>`,
    (c) => `${[-90, -18, 54, 126, 198].map((a) => `<circle cx="${(4.3 * Math.cos((a * Math.PI) / 180)).toFixed(1)}" cy="${(4.3 * Math.sin((a * Math.PI) / 180)).toFixed(1)}" r="3.7" fill="${c}"/>`).join("")}<circle r="2.4" fill="#FFF3C4"/>`,
  ];

  window.DiscountWidgets.bar.scene("hg-stake", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&display=swap",
    look: { ink: "#1F2A18", accent: "#2B4590", paper: "#E9F2DE", font: "'Fraunces',Georgia,serif", weight: 700, italic: true, size: 19, wide: 0.52 },
    layout: (W) => ({ from: 26, to: W - 44 }),

    back(s, k) {
      const { W, H } = s, f = k.f;
      return `<defs><linearGradient id="dwb-hg-stake-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFDDF2"/><stop offset=".7" stop-color="#F3F6E2"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#dwb-hg-stake-sky)"/>
<path d="M${f(W * 0.1)} 58q2-9 12-8q7-10 18-5q11-2 13 6q9 0 9 7ZM${f(W * 0.72)} 66q3-8 12-7q7-8 16-1q9 0 10 8Z" fill="#FFF" opacity=".8"/>
<path d="M0 118C${f(W * 0.2)} 92 ${f(W * 0.35)} 96 ${f(W * 0.5)} 108C${f(W * 0.66)} 94 ${f(W * 0.82)} 92 ${W} 108V${H}H0Z" fill="#DCEBC6"/><path d="M0 130C${f(W * 0.25)} 112 ${f(W * 0.45)} 118 ${f(W * 0.6)} 126C${f(W * 0.76)} 116 ${f(W * 0.88)} 118 ${W} 124V${H}H0Z" fill="#CBE0AE"/><rect y="142" width="${W}" height="42" fill="#C3DDA0"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x } = s;
      // How far something at gx has grown: from 0 to 1 while the bloom goes past it.
      const front = s.p <= 0 ? -60 : x, grown = (gx, w = 46) => k.clamp((front - gx + 16) / w);
      const sway = (gx, h) => Math.sin(t * 0.0013 + gx * 0.07) * (0.6 + h * 0.03) + s.mv * 1.2 * Math.sin(t * 0.012 + gx * 0.1);
      const blade = (gx, h, w, lean) => `M${f(gx)} ${SOIL + 2}Q${f(gx + 0.5)} ${f(SOIL - h * 0.6)} ${f(gx + lean)} ${f(SOIL - h)}Q${f(gx + w)} ${f(SOIL - h * 0.5)} ${f(gx + w)} ${SOIL + 2}Z`;
      let light = "", dark = "";
      for (let i = 0; i < W / 6.4 + 1; i++) {
        const gx = i * 6.4 - 3 + 3 * r2(i, 1), h = (5 + 4 * r2(i, 2)) + (13 + 15 * r2(i, 3)) * k.ease(grown(gx, 60)), lean = (r2(i, 4) - 0.35) * 7 + sway(gx, h);
        if (i % 3) light += blade(gx, h, 3.6, lean);
        else dark += blade(gx, h * 0.8, 3.2, lean);
      }
      const plant = (gx, H, lean, g, head, size, i, leafy) => {
        const e = k.ease(g * 1.25), h = H * e, tip = [gx + lean * e + sway(gx, h), SOIL - h], open = k.back(k.clamp((g - 0.55) / 0.45));
        if (h < 2) return "";
        let leaves = "";
        (leafy ? [[0.24, 1, 13], [0.42, -1, 11]] : [[0.32, i % 2 ? 1 : -1, 9]]).forEach(([at, side, len]) => {
          const m = k.ease((e - at) / 0.3) * len, lx = gx + lean * at * at * e, ly = SOIL - H * at;
          if (m > 0.5) leaves += `M${f(lx)} ${f(ly)}q${f(side * m * 0.45)} ${f(-m * 0.75)} ${f(side * m)} ${f(-m * 0.55)}q${f(-side * m * 0.4)} ${f(m * 0.5)} ${f(-side * m)} ${f(m * 0.55)}z`;
        });
        return `<path d="M${f(gx)} ${SOIL + 1}Q${f(gx + lean * 0.1)} ${f(SOIL - h * 0.55)} ${f(tip[0])} ${f(tip[1])}" fill="none" stroke="${leafy ? DARK : GREEN}" stroke-width="${leafy ? 2.4 : 1.6}" stroke-linecap="round"/><path d="${leaves}" fill="${leafy ? DARK : GREEN}"/>${open > 0.02 ? `<g transform="translate(${f(tip[0])} ${f(tip[1])}) rotate(${f(lean * 1.3 + sway(gx, h))}) scale(${(open * size).toFixed(3)})">${head}</g>` : `<ellipse cx="${f(tip[0])}" cy="${f(tip[1])}" rx="2" ry="3" fill="${GREEN}"/>`}`;
      };
      let flowers = "";
      const n = Math.round(W / 19);
      for (let i = 0; i < n; i++) {
        const gx = 12 + (i * (W - 24)) / (n - 1) + 7 * (r2(i, 5) - 0.5);
        if (s.tiers.some((q) => Math.abs(q.x - gx) < 15)) continue; // room for the tall ones
        flowers += plant(gx, 26 + 36 * r2(i, 6), (r2(i, 7) - 0.5) * 12, grown(gx), HEADS[i % 4](PETALS[(i * 5 + (i >> 2)) % 6]), 0.7 + 0.4 * r2(i, 8), i);
      }
      // One tall flower per discount: a bud waits there and opens when it is reached.
      const big = s.tiers.map((q, i) => {
        const g = q.reached ? Math.max(0.55, Math.min(1, 0.55 + q.age / 900)) : 0.5 * k.clamp((front - q.x + 70) / 70), H = q.last ? 72 : 62;
        const ring = `${[0, 36, 72, 108, 144].map((a) => `<ellipse rx="17" ry="5" fill="${i % 2 ? "#7FA2E4" : "#5B86D6"}" transform="rotate(${a})"/>`).join("")}<circle r="9.4" fill="#FFF7DC" stroke="${BLUE}" stroke-width="1.4"/><g transform="scale(${q.truck ? 0.56 : 0.66})">${q.truck ? k.truck(BLUE, 2.4) : k.percent(BLUE, 2.6)}</g>`;
        const waiting = q.reached ? "" : `<g transform="translate(${f(q.x)} ${SOIL - H})"><circle r="11" fill="#FFF" fill-opacity=".82" stroke="${BLUE}" stroke-width="1.5" stroke-dasharray="2.5 3.2" stroke-linecap="round"/><g transform="scale(.66)">${q.truck ? k.truck(BLUE, 2.3) : k.percent(BLUE, 2.4)}</g></g>`;
        return plant(q.x, H, 0, g, ring, 0.94 * q.pop, i, true) + waiting;
      }).join("");
      const bx = Math.min(W - 16, x + 14 + Math.sin(t * 0.0017) * 7), by = 70 + Math.sin(t * 0.0023) * 9 + Math.sin(t * 0.007) * 2, flap = (0.3 + 0.7 * Math.abs(Math.sin(t * 0.013))).toFixed(2);
      const fly = `<g transform="translate(${f(bx)} ${f(by)}) rotate(${f(24 + 10 * s.v)}) scale(1.35)"><g transform="scale(${flap} 1)"><path d="M0-.5C-3-8-10-7-8-1C-9 4-3 5 0 1Z" fill="#F2B632"/><path d="M0-.5C3-8 10-7 8-1C9 4 3 5 0 1Z" fill="#F6C940"/><circle cx="-5.4" cy="-3" r="1.1" fill="#E8503A"/><circle cx="5.4" cy="-3" r="1.1" fill="#E8503A"/></g><path d="M0-3V3.4M0-3L-2-6M0-3L2-6" stroke="#3A2A22" stroke-width="1.1" stroke-linecap="round" fill="none"/></g>`;
      return `<path d="${light}" fill="#9DB98A"/>${flowers}${big}<path d="${dark}" fill="${GREEN}"/><path d="M0 ${SOIL}Q${f(W / 2)} ${SOIL - 3} ${W} ${SOIL}V${s.nobg ? 144 : 150}H0Z" fill="#C3DDA0"/>${fly}
${k.confetti(s, x, 74, ["#5B86D6", "#E8503A", "#F6C940", "#F08DB0", GREEN])}`;
    },
  });
})();
