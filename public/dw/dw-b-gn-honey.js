/*
  Cart layout of gn-honey ("Honey jar"): honey runs from the hive to the right
  through a long wooden comb frame, with a bee where it has got to. Every
  discount is a jar that fills up and gets its cloth lid.
*/
(function () {
  const INK = "#1F2A18", HONEY = "#E9A227", LIGHT = "#F9D469", DEEP = "#C97F14", WOOD = "#8A5A33", RED = "#9A3214";
  const ID = "dwb-gn-honey-", TOP = 69, BOTTOM = 131, BASE = 142;
  const n1 = (v) => v.toFixed(1);
  const hex = (x, y, r) => `M${n1(x)} ${n1(y - r)}l${n1(r * 0.866)} ${n1(r / 2)}v${n1(r)}l${n1(-r * 0.866)} ${n1(r / 2)}l${n1(-r * 0.866)} ${n1(-r / 2)}v${n1(-r)}z`;

  // One tile of the comb, 3 cells wide and 2 rows high, empty or full of honey.
  const CELL = 17.2, R = CELL / 1.732, TW = CELL * 3, TH = R * 3;
  const tile = (cell) => {
    let o = "";
    for (let i = 0; i < 3; i++) o += cell(CELL * (i + 0.5), R, i);
    for (let i = 0; i < 4; i++) o += cell(CELL * i, R * 2.5, 3 + (i % 3));
    return o;
  };
  const EMPTY = tile((x, y, i) => `<path d="${hex(x, y, R - 1.2)}" fill="${i % 2 ? "#F6E6C0" : "#F1DDB0"}"/><path d="M${n1(x - 7)} ${n1(y - 3)}L${n1(x)} ${n1(y - 7.2)}L${n1(x + 7)} ${n1(y - 3)}" fill="none" stroke="#C9A05A" stroke-opacity=".5" stroke-width="1.600"/>`);
  const FULL = tile((x, y, i) => `<path d="${hex(x, y, R - 1)}" fill="${["#E9A227", "#F0B02F", "#E39A20", "#F2B632", "#E6A02A", "#EDAA2B"][i]}"/><path d="M${n1(x - 5.4)} ${n1(y + 3)}L${n1(x)} ${n1(y + 6.300)}L${n1(x + 5.400)} ${n1(y + 3)}" fill="none" stroke="${DEEP}" stroke-opacity=".5" stroke-width="1.500"/><path d="M${n1(x - 4.6)} ${n1(y - 1)}v-1.700l3.400-2" fill="none" stroke="#FFF1C4" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"/>`);
  const pattern = (id, x, art) => `<pattern id="${ID}${id}" patternUnits="userSpaceOnUse" x="${x}" y="${TOP}" width="${n1(TW)}" height="${n1(TH)}">${art}</pattern>`;

  // The jar: 0,0 is the middle of its base, 44 wide and 54 high.
  const JAR = "M-17-46C-17-42-22-41-22-34V-7Q-22 0-15 0H15Q22 0 22-7V-34C22-41 17-42 17-46Z";
  const LID = `<path d="M-20-45Q-25-40-24-36L-19-39L-14-35L-9-39L-3-35L3-39L9-35L14-39L19-36L24-37Q25-41 20-45Z" fill="#E8744F"/><path d="M-18-45Q-17-55 0-55Q17-55 18-45Z" fill="#E8744F"/><path d="M-10-54L-13-45L-16-39M0-55V-38M10-54L13-45L16-39M-16.500-50H16.500" fill="none" stroke="#FBF5E6" stroke-opacity=".75" stroke-width="1.700"/><path d="M-19-45H19" stroke="${LIGHT}" stroke-width="2.400" stroke-linecap="round"/><path d="M-3-45q-5-5-6-1q1 3 6 1q5-5 6-1q-1 3-6 1l-3 6M-3-45l4 5" transform="translate(3 0)" fill="none" stroke="${LIGHT}" stroke-width="1.400" stroke-linecap="round"/>`;

  // The hive hanging from its branch, as in the floating widget.
  const HIVE = (() => {
    const rings = [[66, 13], [58, 19.5], [49.5, 22.5], [41, 20], [33, 14]].map(([y, w], i) =>
      `<ellipse cy="${y}" rx="${w}" ry="6.600" fill="${i % 2 ? "#F0B63C" : "#ECA92E"}" stroke="#B9791C" stroke-width=".9"/><path d="M${n1(-w * 0.6)} ${y - 3}q2.200 2.600 4.600 0M${n1(-w * 0.1)} ${y - 2.5}q2.200 2.600 4.600 0M${n1(w * 0.4)} ${y - 3}q2.200 2.600 4.600 0" fill="none" stroke="#B9791C" stroke-opacity=".6" stroke-linecap="round"/>`).join("");
    return `<path d="M0 17V28" stroke="${WOOD}" stroke-width="2.200"/>${rings}<path d="M-15 38Q-11 33-4 32" fill="none" stroke="#FFF1C4" stroke-opacity=".8" stroke-width="2.200" stroke-linecap="round"/><ellipse cy="58" rx="4.800" ry="4" fill="#6B3F10"/>`;
  })();
  const LEAF = "M0 0Q8-6 16 0Q8 6 0 0Z";
  const BRANCH = `<path d="M-6 50C14 42 34 46 52 45Q66 44 78 48" fill="none" stroke="${WOOD}" stroke-width="3.400" stroke-linecap="round"/>${[[60, 45, -40, "#6E9A63"], [66, 45, 38, "#4F8062"], [77, 48, 8, "#9DB56A"], [8, 46, -50, "#4F8062"], [12, 46, 60, "#6E9A63"]].map(([x, y, a, c]) => `<path d="${LEAF}" fill="${c}" transform="translate(${x} ${y}) rotate(${a}) scale(.8)"/>`).join("")}`;

  window.DiscountWidgets.bar.scene("gn-honey", {
    fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&display=swap",
    look: { ink: INK, accent: RED, paper: "#FCEFC8", font: "'Fraunces',Georgia,serif", weight: 700, italic: true, size: 19, wide: 0.52 },
    layout: (W) => ({ from: 58, to: W - 44 }),

    back(s, k) {
      const { W, H } = s, { f } = k;
      let grass = "", buds = "";
      for (let i = 0; i < W / 26; i++) {
        const x = i * 26 + 16 * k.rnd(i, 1), h = 8 + 8 * k.rnd(i, 2);
        grass += `M${f(x)} 144q1 ${f(-h * 0.6)} ${f(3 * k.rnd(i, 3) - 2)} ${f(-h)}M${f(x + 4)} 144q0 ${f(-h * 0.4)} 3 ${f(-h * 0.7)}`;
      }
      for (let i = 0; i < W / 90; i++) buds += `<circle cx="${f(i * 92 + 30 * k.rnd(i, 5))}" cy="${f(50 + 6 * k.rnd(i, 6))}" r="${f(16 + 12 * k.rnd(i, 7))}" fill="#FFF7DC" fill-opacity=".3"/>`;
      return `<defs><linearGradient id="${ID}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBE3A2"/><stop offset=".7" stop-color="#FDF6DC"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${ID}sky)"/>${buds}
<path d="M0 108C${f(W * 0.15)} 84 ${f(W * 0.32)} 90 ${f(W * 0.5)} 104C${f(W * 0.65)} 82 ${f(W * 0.85)} 84 ${W} 102V184H0Z" fill="#E9E6AE"/><path d="M0 128C${f(W * 0.2)} 112 ${f(W * 0.6)} 126 ${W} 116V184H0Z" fill="#DADF9B"/><path d="${grass}" fill="none" stroke="#7FA45E" stroke-width="1.500" stroke-linecap="round"/><rect y="141" width="${W}" height="43" fill="#DDE3A8"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x } = s, L = 49, E = W - 9;
      const run = s.p <= 0 ? L - 8 : x + 44 * k.ease((s.p - 0.95) / 0.05); // the frame is full at the end
      // The edge of the honey: a slow wave, further along at the bottom. No clip
      // path here: a second bar on the page would use the ids of the first.
      let edge = `M${L} ${TOP}`;
      for (let y = TOP; y <= BOTTOM + 1; y += 6.2) {
        const q = (y - TOP) / (BOTTOM - TOP);
        edge += `L${f(Math.min(E, Math.max(L, run - 7 + 11 * q + 3 * Math.sin(t * 0.0016 + y * 0.13) + s.v * 5 * Math.sin(q * 3))))} ${f(y)}`;
      }
      const honey = `${edge}L${L} ${BOTTOM + 1}Z`;
      const wood = (d) => `<path d="${d}" fill="#D3A262" stroke="${WOOD}" stroke-width="1.100" stroke-linejoin="round"/>`;
      let grain = "";
      for (let i = 0; i < W / 74; i++) grain += `M${f(L + 14 + i * 74 + 20 * k.rnd(i, 1))} ${f(63 + 2 * k.rnd(i, 2))}h${f(18 + 20 * k.rnd(i, 3))}M${f(L + 34 + i * 74)} ${f(134.6 + k.rnd(i, 4))}h${f(16 + 20 * k.rnd(i, 5))}`;
      const gap = Math.min(...s.tiers.map((q, i) => q.x - (i ? s.tiers[i - 1].x : s.from))), z = Math.min(0.98, (gap - 3) / 46);
      const jars = s.tiers.map((q) => {
        const full = q.reached ? 1 : k.ease((run - q.x + 44) / 46) * 0.86, y = -4 - 36 * full, w = Math.sin(t * 0.003 + q.x) * 1.1;
        const lid = q.reached ? k.back(k.clamp(q.age / 420)) : 0, ink = q.reached ? RED : "#7A6238";
        return `<g transform="translate(${f(q.x)} ${BASE}) scale(${(z * q.pop).toFixed(3)})"><ellipse rx="25" ry="3" fill="#5A4418" fill-opacity=".28"/><use href="#${ID}glass" fill="#F7FAF3" fill-opacity=".86"/>
${full > 0.01 ? `<g clip-path="url(#${ID}jar)"><path d="M-24 ${f(y)}Q-12 ${f(y - 2 * w)} 0 ${f(y)}T24 ${f(y)}V2H-24Z" fill="${HONEY}"/><path d="M-24-9H24V2H-24Z" fill="${DEEP}" fill-opacity=".35"/><path d="M-24 ${f(y)}Q-12 ${f(y - 2 * w)} 0 ${f(y)}T24 ${f(y)}" fill="none" stroke="${LIGHT}" stroke-width="2.800"/></g>` : ""}
<use href="#${ID}glass" fill="none" stroke="#6F868C" stroke-width="1.600"/><path d="M-17.500-32V-11" stroke="#FFF" stroke-opacity=".85" stroke-width="2.800" stroke-linecap="round"/>
<circle cy="-20" r="12.600" fill="#FBF5E6" stroke="${q.reached ? RED : "#B79C64"}" stroke-width="1.500"${q.reached ? "" : ' stroke-dasharray="2.500 2.800"'}/><g transform="translate(0 -20) scale(${q.truck ? 0.72 : 0.85})">${q.truck ? k.truck(ink, 2.3) : k.percent(ink, 2.5)}</g>
${lid > 0.02 ? `<g transform="translate(0 ${f(-30 * (1 - lid))}) rotate(${f(-20 * (1 - lid))})" opacity="${k.clamp(lid * 1.6).toFixed(2)}"><use href="#${ID}lid"/></g>` : `<rect x="-19" y="-51" width="38" height="6" rx="2.600" fill="#F7FAF3" fill-opacity=".9" stroke="#6F868C" stroke-width="1.500"/>`}</g>`;
      }).join("");
      const bee = (bx, by, size, i, dir) => {
        const flap = 20 + 24 * Math.sin(t * 0.05 + i);
        return `<g transform="translate(${f(bx)} ${f(by)}) scale(${f(size * dir)} ${f(size)}) rotate(${f(5 * Math.sin(t * 0.002 + i) + 8 * s.mv)})"><ellipse cx="-1.600" cy="-5" rx="2.700" ry="5" fill="#FFF" fill-opacity=".85" stroke="#7F8794" stroke-width=".5" transform="rotate(${f(-flap)} 0-1)"/><ellipse cx="1.400" cy="-4.800" rx="2.400" ry="4.600" fill="#F1F6FA" fill-opacity=".9" stroke="#7F8794" stroke-width=".5" transform="rotate(${f(flap * 0.6)} 0-1)"/>
<path d="M-5 0L-7.300.500L-4.800 1.300Z" fill="#2B2520"/><ellipse rx="5.400" ry="3.700" fill="#F2B632"/><path d="M-2.700-3.200Q-3.500 0-2.700 3.200M.2-3.700Q-.600 0 .2 3.700" fill="none" stroke="#2B2520" stroke-width="1.700"/><circle cx="5" cy=".1" r="2.700" fill="#2B2520"/><circle cx="5.900" cy="-.6" r=".8" fill="#FFF"/><path d="M5.600-2.200Q6.200-4.600 8-4.600M4.400-2.300Q4.600-5 6-5.600" fill="none" stroke="#2B2520" stroke-width=".6" stroke-linecap="round"/><path d="M-3-2.400Q0-3.400 2.600-2.200" fill="none" stroke="#FFF1C4" stroke-opacity=".8" stroke-width=".8" stroke-linecap="round"/></g>`;
      };
      const bx = Math.min(W - 24, x + 7), by = 82 + 4 * Math.sin(t * 0.0021) + 1.5 * Math.sin(t * 0.007);
      let others = "";
      for (let i = 0; i < 3; i++) {
        const cx = [30, W * 0.38, W * 0.72][i], a = t * (s.maxed ? 0.0016 : 0.0008) + i * 2.1;
        others += bee(cx + 24 * Math.sin(a), 55 + 5 * Math.sin(a * 1.7), 1.05, i * 1.7, Math.cos(a) >= 0 ? 1 : -1);
      }
      const drip = (t * 0.03) % 34;
      return `<defs>${pattern("empty", L, EMPTY)}${pattern("full", L, FULL)}<clipPath id="${ID}jar"><path d="${JAR}"/></clipPath><path id="${ID}glass" d="${JAR}"/><g id="${ID}lid">${LID}</g></defs>
<path d="M0 ${BASE - 3}Q${f(W / 2)} ${BASE - 6} ${W} ${BASE - 3}V${s.nobg ? 144 : 149}H0Z" fill="#C6D285"/>
<rect x="${L}" y="${TOP - 1}" width="${E - L}" height="${BOTTOM - TOP + 2}" fill="#DDB876"/><rect x="${L}" y="${TOP}" width="${E - L}" height="${BOTTOM - TOP}" fill="url(#${ID}empty)"/>
<path d="${honey}" fill="${DEEP}"/><path d="${honey}" fill="url(#${ID}full)"/>${s.p > 0 ? `<path d="${edge.replace(/^M[^L]+L/, "M")}" fill="none" stroke="${LIGHT}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` : ""}
<rect x="${L}" y="${TOP}" width="${E - L}" height="5" fill="#5A3A12" fill-opacity=".2"/>
${wood(`M${L - 5} 60.500H${E + 5}V67.500H${E + 1}V69.500H${L - 1}V67.500H${L - 5}Z`)}${wood(`M${L - 1} 69.500H${L + 5}V138.500H${L - 1}ZM${E - 5} 69.500H${E + 1}V138.500H${E - 5}Z`)}${wood(`M${L - 1} ${BOTTOM}H${E + 1}V139H${L - 1}Z`)}<path d="${grain}" stroke="${WOOD}" stroke-opacity=".45" stroke-width="1" stroke-linecap="round"/>
${BRANCH}<path d="M26 92Q${f(26 + Math.sin(t * 0.002))} 114 27 137" fill="none" stroke="${HONEY}" stroke-width="${f(3 + 0.4 * Math.sin(t * 0.004) + s.mv)}" stroke-linecap="round"/><path d="M12 140Q14 134.500 27 134.500Q40 134.500 ${L + 4} 137.500V140.500Q28 143.500 12 140Z" fill="${HONEY}"/><path d="M19 137.500Q26 135.700 34 137" fill="none" stroke="${LIGHT}" stroke-width="1.600" stroke-linecap="round"/><ellipse cx="26.200" cy="${f(98 + drip)}" rx="2.800" ry="3.800" fill="#F2B632"/>
<g transform="translate(26 32) rotate(${f(Math.sin(t * 0.0013) * 1.8)} 0 17) scale(.93)">${HIVE}</g>
${jars}${others}${bee(bx, by, 2.35 * (s.top && s.burst.age < 560 ? 1 + 0.2 * Math.sin((Math.PI * s.burst.age) / 560) : 1), 0, s.v < -0.05 ? -1 : 1)}
${k.confetti(s, x, 76, ["#F2B632", HONEY, LIGHT, DEEP, "#6E9A63", "#E8744F"])}`;
    },
  });
})();
