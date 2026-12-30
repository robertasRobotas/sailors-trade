/*
  Cart layout of ps-handshake ("Seal the deal"): two hands come in from both
  sides, over a contract that gets written to the right. Every discount is a wax seal
  on the contract; at the last one the hands meet in the middle and shake.
*/
(function () {
  const ACC = "#9A3B2E", GOLD = "#E9B43C", DARK = "#3A2E28", CREAM = "#FBF5E6";
  const ARM = 77, PAPER = 125, SIZE = 1.18;
  const STAR = "M0-7Q1-1 7 0Q1 1 0 7Q-1 1-7 0Q-1-1 0-7Z";
  // Skin, its outline, shade and light; sleeve, its shade and light. As in the floating widget.
  const LEFT = ["#D6A077", "#8E5A3C", "#B97F58", "#E9BC95", "#66749F", "#4C587F", "#8F9BC0"];
  const RIGHT = ["#E6B994", "#9C6B4C", "#C99573", "#F4D5B5", "#9A4A50", "#7C363E", "#BD7074"];
  const line = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  // A hand that points right, 0,0 in the palm and the fingertips at x 36. `q` bends
  // the fingers around the other hand. The thumb is apart: it goes on top of both.
  const FINGERS = [[8.6, 20], [3.4, 26], [-2.4, 28], [-8, 25]];
  function hand([skin, edge, shade, light], q, f) {
    const fingers = FINGERS.map(([y, len]) => {
      const d = `M2 ${y}Q${f(8 + len * 0.6)} ${f(y - 0.6)} ${f(8 + len - 5 * q)} ${f(y + 1.4 + 4 * q)}`;
      return line(d, edge, 8.6) + line(d, skin, 6) + line(`M12 ${f(y - 1.4)}Q${f(8 + len * 0.6)} ${f(y - 2)} ${f(4 + len - 4 * q)} ${f(y - 0.6 + 2.6 * q)}`, light, 1.4);
    }).join("");
    return `<path d="M-40-9.5L-18-10.5Q-8-14.5 4-12.6Q10-8 9 0Q10 10 3 13Q-8 14.5-18 10.5L-40 10Z" fill="${skin}" stroke="${edge}" stroke-width="1.5" stroke-linejoin="round"/>${fingers}
<path d="M-39-8.7L-18-9.7Q-8-13.7 3-11.8Q8 0 2.5 12.2Q-8 13.7-18 9.7L-39 9.2Z" fill="${skin}"/><path d="M-39 3L-18 4Q-6 8 5 5Q5 10 2.5 12.2Q-8 13.7-18 9.7L-39 9.2Z" fill="${shade}" fill-opacity=".75"/>${line("M-36-6L-18-7Q-10-10-4-10", light, 2.4)}`;
  }
  const thumb = ([skin, edge, shade, light]) => {
    const d = "M-9-5Q-1-14 13-14.5";
    return line(d, edge, 10) + line(d, skin, 7.4) + line("M-3-10.5Q3-15 11-16", light, 1.8) + line("M-12 0Q-8-2-6-4", shade, 1.4);
  };

  // A sleeve from x0 to its cuff at x1, both with their own height. The folds keep
  // their distance to the cuff, so they come along with the arm.
  function sleeve([, , , , c, dark, light], x0, x1, y0, y1, k) {
    const { f } = k, dir = Math.sign(x1 - x0), len = Math.abs(x1 - x0);
    const at = (d) => y1 + (y0 - y1) * Math.min(1, d / 420) ** 2, X = (d) => f(x1 - dir * d);
    const edge = (off, wave) => {
      const p = [];
      for (let d = 0; d < len + 20; d += 20) p.push([x1 - dir * Math.min(d, len), at(d) + off + Math.sign(off) * (Math.min(4, d * 0.03) * wave + Math.sin(d * 0.09) * 0.8)]);
      return p;
    };
    const top = k.smooth(edge(-16, 1)), low = k.smooth(edge(16, 1).reverse()).slice(1), mid = k.smooth(edge(7, 0));
    let folds = "";
    for (let d = 26, i = 0; d < len; d += 34 + ((i * 17) % 23), i++) folds += i % 2 ? `M${X(d)} ${f(at(d) - 15)}q${-dir * 5} 9 ${-dir * 2} 17` : `M${X(d)} ${f(at(d) + 16)}q${-dir * 7}-6 ${-dir * 5}-16`;
    return `<path d="${top}L${low}Z" fill="${c}" stroke="${dark}" stroke-width="1.4" stroke-linejoin="round"/><path d="${mid}L${low}Z" fill="${dark}" fill-opacity=".5"/>${line(k.smooth(edge(-12, 1)), light, 2)}${line(folds, dark, 1.6)}
<g transform="translate(${f(x1)} ${f(y1)}) scale(${dir} 1)"><rect x="-3" y="-15" width="10" height="30" rx="3" fill="${CREAM}" stroke="#B9AD96" stroke-width="1.2"/><path d="M5-12V12" stroke="#DCCFB4" stroke-width="2"/><rect x="-9" y="-18" width="9" height="36" rx="3" fill="${dark}"/><circle cx="-4.5" cy="8" r="2.3" fill="${GOLD}"/></g>`;
  }

  // The writing: words on three lines, with room left for the seals. Gives the part
  // between `a` and `b`: ink up to where progress is, pale after it.
  function writing(s, k, a, b) {
    let d = "";
    for (let row = 0; row < 3; row++) {
      let x = 32 + 6 * k.rnd(row, 2);
      for (let i = 0; x < Math.min(b, s.W - 40); i++) {
        const w = 7 + 13 * k.rnd(i, row + 4), n = Math.round(w / 4), j0 = Math.max(0, Math.ceil((a - x) / 4)), j1 = Math.min(n, Math.ceil((b - x) / 4));
        if (j0 < j1 && !s.tiers.some((q) => x + w > q.x - 20 && x < q.x + 20)) {
          d += `M${k.f(x + j0 * 4)} ${PAPER - 9 + row * 9}`;
          for (let j = j0; j < j1; j++) d += `q1${k.f(-2 - 2.4 * k.rnd(i * 7 + j, row))} 2 0t2 0`;
        }
        x += w + 5;
      }
    }
    return d;
  }

  // Wax: a circle with a soft uneven edge.
  const WAX = (() => {
    let d = "";
    for (let i = 0; i <= 48; i++) { const a = (i / 48) * Math.PI * 2, r = 13 + 0.9 * Math.sin(a * 5 + 1) + 0.6 * Math.sin(a * 8); d += `${i ? "L" : "M"}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }
    return d + "Z";
  })();

  window.DiscountWidgets.bar.scene("ps-handshake", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&display=swap",
    look: { ink: "#1F2A18", accent: "#8E3226", paper: "#E2D9C6", font: "'Fraunces',Georgia,serif", weight: 700, italic: true, size: 19, wide: 0.52 },
    layout: (W) => ({ from: 58, to: W - 66 }),

    back(s, k) {
      const { W, H } = s, f = k.f;
      return `<rect width="${W}" height="${H}" fill="#E2D9C6"/><ellipse cx="${f(W * 0.3)}" cy="34" rx="${f(W * 0.32)}" ry="46" fill="#EEE7D8" fill-opacity=".8"/>
<path d="M-4 96Q${f(W * 0.1)} 74 ${f(W * 0.22)} 92T${f(W * 0.46)} 140H-4Z" fill="#7F8BB0" fill-opacity=".45"/><path d="M-4 116Q${f(W * 0.09)} 96 ${f(W * 0.2)} 112T${f(W * 0.34)} 140H-4Z" fill="#6F8A5E" fill-opacity=".5"/>
<path d="M${W + 4} 58Q${f(W * 0.86)} 62 ${f(W * 0.8)} 92T${f(W * 0.62)} 140H${W + 4}Z" fill="#9A4A50" fill-opacity=".2"/>
<path d="M${W - 26} 0l3 11-4 10 5 12-3 12 4 9M${W - 22} 33l9 6 3 9M22 0l-4 10 5 12-3 10 3 7" fill="none" stroke="#B9AD96" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<rect y="136" width="${W}" height="48" fill="#E8D3AE"/><path d="M0 136H${W}" stroke="#C9AE82" stroke-width="2"/><path d="M0 181Q${f(W * 0.3)} 178 ${f(W * 0.6)} 181T${W} 180" fill="none" stroke="#D3B98D" stroke-width="1.2"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x, p } = s;
      // The fingertips meet in the middle; on the last stretch both hands go on into the shake.
      const close = k.ease((p - 0.9) / 0.1), age = s.top ? s.burst.age : 1e9, open = 1 - close;
      const shake = age < 1900 ? Math.sin(age * 0.0135) * 7 * k.clamp((1900 - age) / 900) : Math.sin(t * 0.0022) * 1.1 * close;
      const mid = W / 2, go = k.clamp(p) * (mid - 58);
      const lx = 58 + go - 42 * SIZE + 33 * SIZE * close, rx = W - 58 - go + 42 * SIZE - 28 * SIZE * close;
      const ly = ARM + 4 * open * (1 - p) + Math.sin(t * 0.0019) * 1.5 * open + Math.sin(t * 0.011) * 1.4 * s.mv * open + shake;
      const ry = ARM + 4 * open * (1 - p) + Math.sin(t * 0.0016 + 1) * 1.8 * open + Math.sin(t * 0.011 + 1.5) * 1.4 * s.mv * open + shake;
      const tl = `translate(${f(lx)} ${f(ly)}) rotate(${f(-3 * open - 2 * s.v)}) scale(${SIZE})`, tr = `translate(${f(rx)} ${f(ry)}) rotate(${f(3 * open + 2 * s.v)}) scale(${-SIZE} ${SIZE})`;

      const cuff = lx - 27 * SIZE, cuffR = rx + 27 * SIZE; // while they are still outside, there is no sleeve to see
      const ink = s.maxed ? W : p > 0 ? x : 0;
      const scroll = (cx, dir) => `<rect x="${cx - 5}" y="${PAPER - 20}" width="10" height="39" rx="5" fill="#EFE2C4" stroke="#BFA878" stroke-width="1.2"/><path d="M${cx + dir * 1.5} ${PAPER - 16}V${PAPER + 15}" stroke="#D6C296" stroke-width="2" stroke-linecap="round"/>`;
      const contract = `<path d="M16 ${PAPER + 18}H${W - 16}L${W - 12} ${PAPER + 21}H12Z" fill="${DARK}" fill-opacity=".16"/><rect x="16" y="${PAPER - 18}" width="${W - 32}" height="36" fill="#FFFAEC" stroke="#CDB98C" stroke-width="1.2"/>
<path d="${writing(s, k, ink, W)}" fill="none" stroke="#D9CCAD" stroke-width="1.2" stroke-linecap="round"/><path d="${writing(s, k, 0, ink)}" fill="none" stroke="#33406B" stroke-width="1.5" stroke-linecap="round"/>${scroll(16, 1)}${scroll(W - 16, -1)}`;

      const tight = Math.min(1, ...s.tiers.map((q, i) => (i ? (q.x - s.tiers[i - 1].x) / 31 : 1))); // smaller where six share a phone
      const seals = s.tiers.map((q, i) => {
        const r = (q.last ? 1.16 : 1) * tight, ink = q.reached ? "#FFEBCB" : "#6B5546", stamp = q.reached ? 1 + 0.5 * (1 - k.ease(q.age / 220)) : 1;
        const icon = `<g transform="scale(${q.truck ? 0.68 : 0.76})">${q.truck ? k.truck(ink, 2.2) : k.percent(ink, 2.4)}</g>`;
        return `<g transform="translate(${f(q.x)} ${PAPER}) scale(${(r * q.pop * stamp).toFixed(3)})">${q.reached
          ? `<path d="M-7 8L-11 16.5L-7 15.5L-4.5 18L-1 9ZM7 8L11 16.5L7 15.5L4.5 18L1 9Z" fill="#7C363E"/><g transform="rotate(${i * 47})"><path d="${WAX}" fill="#B43C32"/></g><circle r="9.8" fill="#A5322A" stroke="#87241F" stroke-width="1"/><path d="M-10.5-4.5Q-8.5-9.5-3.5-11" fill="none" stroke="#F0998A" stroke-width="1.8" stroke-linecap="round"/>`
          : `<circle r="12.6" fill="#FFFAEC" stroke="${ACC}" stroke-width="1.6" stroke-dasharray="2.6 3.2" stroke-linecap="round"/>`}${icon}</g>`;
      }).join("");

      // Light between the hands: a hint when they get close, rays when they meet.
      const mx = mid + 2, near = k.ease((p - 0.6) / 0.4), lit = s.maxed ? k.ease(Math.min(1, age / 400)) : 0;
      let glow = near > 0 ? `<circle cx="${f(mx)}" cy="${ARM}" r="${f(10 + 22 * near + 2 * Math.sin(t * 0.004))}" fill="#FFF0B8" fill-opacity="${(0.55 * near).toFixed(2)}"/>` : "";
      if (lit) for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2 + 0.2, r0 = 31, r1 = r0 + (i % 2 ? 5 : 9) * lit * (1 + 0.18 * Math.sin(t * 0.005 + i));
        if (Math.abs(Math.sin(a)) > 0.45) glow += `<path d="M${f(mx + Math.cos(a) * r0)} ${f(ARM + Math.sin(a) * r0 * 0.86)}L${f(mx + Math.cos(a) * r1)} ${f(ARM + Math.sin(a) * r1 * 0.86)}" stroke="${GOLD}" stroke-width="2.4" stroke-linecap="round"/>`;
      }
      let stars = "";
      for (let i = 0; i < Math.round(W / 70); i++) {
        const sx = 24 + (i * (W - 48)) / Math.round(W / 70) + 20 * k.rnd(i, 3), on = k.clamp((x - sx) / 40);
        if (on > 0.02) stars += `<path d="${STAR}" fill="${i % 2 ? "#C9703F" : GOLD}" transform="translate(${f(sx)} ${f(48 + 5 * k.rnd(i, 4))}) scale(${(on * (0.42 + 0.3 * k.rnd(i, 5)) * (0.75 + 0.25 * Math.sin(t * 0.003 + i * 1.9))).toFixed(2)})"/>`;
      }
      return `${stars}${glow}${contract}${seals}
<ellipse cx="${f(lx - 10)}" cy="${PAPER - 19}" rx="30" ry="2.5" fill="${DARK}" fill-opacity=".13"/><ellipse cx="${f(rx + 10)}" cy="${PAPER - 19}" rx="30" ry="2.5" fill="${DARK}" fill-opacity=".13"/>
<g transform="${tl}">${hand(LEFT, close * 0.4, f)}</g><g transform="${tr}">${hand(RIGHT, close, f)}${thumb(RIGHT)}</g><g transform="${tl}">${thumb(LEFT)}</g>
${cuff > 0 ? sleeve(LEFT, -14, cuff, ARM + 16, ly, k) : ""}${cuffR < W ? sleeve(RIGHT, W + 14, cuffR, ARM + 16, ry, k) : ""}
${k.confetti(s, s.to, 70, [ACC, GOLD, "#7F8BB0", "#6F8A5E", CREAM])}`;
    },
  });
})();
