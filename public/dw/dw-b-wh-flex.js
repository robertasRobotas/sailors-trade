/*
  Cart layout of wh-flex ("Build the bicep"): the arm carries its dumbbell to the
  right across the gym floor. The bicep grows on the way, the plates get bigger,
  and every discount is a kettlebell that takes on colour when the arm gets there.
*/
(function () {
  const INK = "#1D1A18", LINE = "#2A1912", RED = "#E2452B", SKIN = "#EDB194", SHADE = "#CF8E72", LIGHT = "#F9D3BC";
  const HEAT = [[0, [74, 140, 255]], [0.35, [150, 96, 240]], [0.65, [240, 80, 138]], [0.85, [240, 80, 50]], [1, [226, 46, 34]]];
  const ID = "dwb-wh-flex-", FLOOR = 124;
  // The arm of the floating widget. "289f-22" is 289 - 22 * f: how far a point moves
  // as the muscle grows (f and h bicep, l triceps, i and s the forearm).
  const ARM = "M212 39C197 54 196 62 188 83C191 92 194 100 198 108C203 108 208 109 213 109C207 98 205 89 208 73C212 92 221 103 229 108C232 107 235 107 238 106C232 96 230 87 233 71C237 88 245 99 252 104C257 103 261 102 266 100C261 91 259 82 262 66C265 81 271 91 278 97C283 95 287 94 292 93C291 87 291 80 293 73L295 65L312 68L310 77C307 94 312 102 318 106C324 110 332 109 334 108L341 104L351 119C338i9 121 339i4 124 339 126C342i16 153 346i26 187 349i15 219C350i11 229 351i7 238 352 244C365 290f-33 373 289f-22 383 288f-9C379 288f-12 376 288f-15 371 289f-17C360 290f-26 348 291f-34 337 292f-41C321 294f-50 305 295f-62 289 297f-66C266 299f-71 243 302f-66 215 304f-52C223 304f-43 229 303f-36 236 302f-26C229 303f-31 221 304f-37 213 305f-43C180 308f-63 147 311f-97 112 315f-103C82 318f-107 52 321f-94 22 324f-73L18 324f-70L18 382l112L50 379l115C95 374l103 130 370l67 147 368l32L147 368l31L148 368l31C157 367l16 159 367l2 164 366l-12C170 365l-27 181 364l-40 206 361l-47C211 361l-48 211 361l-47 215 360l-44C245 357l-17 272 354l-6 298 351l-3C331 348l-1 357 345l-6 384 342l-13C380 342l-10 375 343l-6 370 344l-4C355 345l5 336 347l13 324 349l16C309 350l17 295 352l16 282 353l12C272 354l23 256 356l30 244 357l35C308 350l56 360 345l48 412 339l30C402 340l27 393 341l24 384 342l22C400f15s-5 359 424f25s-10 360 445f33s-14 360C448f34s-14 360 450f35s-14 360 451f36s-14 359C462f40s-19 308 448f34s-24 262 427f26s-24 214C405f17s-20 167 375f6s-9 120 351 71C330 54 302 40 273 25C253 29 232 34 212 39ZM297 110C286 113 274 117 263 120C266 125 267 130 267 136C278 137 288 134 296 129C301 127 305 123 307 120C303 118 300 114 297 110ZM243 124C231 125 218 127 208 127C210 131 212 139 217 141C228 143 237 143 246 140C252 136 248 125 243 124ZM206h2 361h-28C206h-16 361h-21 206h-21 361h-13 206h-25 361h-1C206h-29 361h9 206h-31 361h24 206h-39 361h40C206h-7 361h33 206h30 361h18 206h55 361h-1C206h38 361h-6 206h20 361h-14 206h2 361h-28ZM217 360l45C199 362l50 177 365l56 158 367l52C144 368l78 124 370l104 92 374l120L176 365l129C198 362l102 215 361l77 217 360l45Z";
  const UNDER = "M18 382l-42L18 382l112L176 365l129C198 362l102 215 360l77 217 360l45L244 357l35C308 350l56 360 345l48 412 339l30L384 342l-13L206 361l-46Z";
  const grow = (d, v) => d.replace(/(-?\d+)((?:[fhlis]-?\d+)+)/g, (_, a, more) => Math.round(more.match(/[fhlis]-?\d+/g).reduce((sum, m) => sum + v[m[0]] * m.slice(1), +a)));

  window.DiscountWidgets.bar.scene("wh-flex", {
    fonts: "https://fonts.googleapis.com/css2?family=Anton&display=swap",
    look: { ink: INK, accent: "#B5301A", paper: "#F4E9DB", font: "Anton,Impact,system-ui,sans-serif", weight: 400, size: 19, wide: 0.5 },
    layout: (W) => ({ from: 60, to: W - 58 }),

    // The gym: a pale wall with mirrors, wall bars and a rack of dumbbells.
    back(s, k) {
      const { W, H } = s, f = k.f;
      let o = "";
      for (let x = W * 0.06; x < W - 40; x += 176) {
        o += `<rect x="${f(x)}" y="50" width="62" height="56" rx="4" fill="#EBDAC5"/><path d="M${f(x + 10)} 98L${f(x + 40)} 56M${f(x + 22)} 98L${f(x + 52)} 56" stroke="#F4E9DB" stroke-width="5" stroke-linecap="round" opacity=".7"/>`;
        const r = x + 88;
        o += `<path d="M${f(r)} 124V78M${f(r + 58)} 124V78" stroke="#D3BCA0" stroke-width="4" stroke-linecap="round"/><path d="M${f(r - 3)} 91H${f(r + 61)}M${f(r - 3)} 111H${f(r + 61)}" stroke="#D3BCA0" stroke-width="3" stroke-linecap="round"/>`;
        for (let i = 0; i < 6; i++) {
          const a = r + 5 + (i % 3) * 18, y = i < 3 ? 85 : 105;
          o += `<path d="M${f(a + 1)} ${y - 4}V${y + 4}M${f(a + 11)} ${y - 4}V${y + 4}" stroke="#C6A98A" stroke-width="4" stroke-linecap="round"/><path d="M${f(a)} ${y}H${f(a + 12)}" stroke="#C6A98A" stroke-width="2"/>`;
        }
      }
      return `<rect width="${W}" height="${H}" fill="#F4E9DB"/>${o}<rect y="118" width="${W}" height="8" fill="#E3CDB2"/><rect y="143" width="${W}" height="41" fill="#EAD9C4"/>`;
    },

    draw(s, k) {
      const { f } = k, { W, t, x, p } = s;
      const pump = s.burst ? Math.sin(Math.PI * k.clamp(s.burst.age / 620)) : 0;
      // The floor lights up behind the arm, from blue to red.
      let off = "", on = "";
      const n = Math.round((s.to - s.from + 20) / 13), w = (s.to - s.from + 20) / n;
      for (let i = 0; i < n; i++) {
        const a = s.from - 10 + i * w, d = `M${f(a + 3)} 129H${f(a + w)}L${f(a + w - 3)} 137H${f(a)}Z`;
        const lit = p > 0 ? k.clamp((x - a) / w) : 0;
        off += d;
        if (lit > 0.05) on += `<path d="${d}" fill="${k.mix(HEAT, i / (n - 1))}" fill-opacity="${lit.toFixed(2)}"/>`;
      }
      const floor = `<rect x="${s.nobg ? 4 : 0}" y="${FLOOR}" width="${s.nobg ? W - 8 : W}" height="19" rx="${s.nobg ? 5 : 0}" fill="#3B2A22"/><path d="M${s.nobg ? 8 : 0} ${FLOOR + 1}H${s.nobg ? W - 8 : W}" stroke="#6A5043" stroke-width="1.4"/><path d="${off}" fill="#5A443A"/>${on}`;

      // The arm: slim at the start, athletic at the end.
      const m = k.clamp(p + 0.05 * pump), v = { f: 0.05 + 0.87 * m, h: m, l: 0.02 + 0.9 * m, s: Math.pow(1 - m, 1.4) };
      v.i = 0.3 + 0.7 * v.f + 0.5 * v.s;
      const arm = grow(ARM, v), under = grow(UNDER, v), top = Math.round(319 - 101 * v.f), low = Math.round(379 + 112 * v.l), mid = (top + low) / 2;
      const size = k.lerp(0.186, 0.168, m) * (1 + 0.05 * pump), rep = Math.sin(t * 0.0019) * 1.1 + Math.sin(t * 0.0085) * 5 * s.mv;
      const pr = k.lerp(46, 68, m), pw = k.lerp(26, 38, m), plate = (cx, h, c) => `<rect x="${f(cx - pw / 2)}" y="${f(88 - h)}" width="${f(pw)}" height="${f(2 * h)}" rx="9" fill="${c}" stroke="${LINE}" stroke-width="13"/><path d="M${f(cx - pw / 5)} ${f(88 - h + 16)}V${f(88 + h * 0.2)}" stroke="#FFF" stroke-opacity=".35" stroke-width="7" stroke-linecap="round"/>`;
      const hot = k.mix(HEAT, p);
      const bell = `<path d="M${f(132 - pw)} 88H${f(388 + pw)}" stroke="${LINE}" stroke-width="32" stroke-linecap="round"/><path d="M${f(132 - pw)} 88H${f(388 + pw)}" stroke="#A9A29C" stroke-width="14" stroke-linecap="round"/>${plate(146 - pw, pr * 0.72, "#6B625C")}${plate(150, pr, hot)}${plate(374 + pw, pr * 0.72, "#6B625C")}${plate(370, pr, hot)}`;
      const sleeve = `M84 ${top - 22}C20 ${top - 34} -46 ${top - 4} -58 ${mid}C-64 ${low - 6} -10 ${low + 6} 74 ${low + 4}C92 ${mid + 30} 96 ${mid - 30} 84 ${top - 22}Z`;
      const hy = 314 - 36 * m, clip = `${ID}c${W}-${Math.round(m * 1000)}`;
      const hero = `<g transform="translate(${f(x)} ${FLOOR + 5}) scale(${size.toFixed(4)}) translate(-224 ${-low - 4}) rotate(${f(-rep)} 440 350)">${bell}
<path d="${under}" fill="${SHADE}" stroke="${LINE}" stroke-width="20" stroke-linejoin="round"/><path d="${arm}" fill="none" stroke="${LINE}" stroke-width="20" stroke-linejoin="round"/><path d="${arm}" fill="${SKIN}"/>
<clipPath id="${clip}"><path d="${arm}"/></clipPath><g clip-path="url(#${clip})"><path d="M0 360C120 330 250 380 330 360C380 350 430 360 512 330V512H0Z" fill="${SHADE}"/><path d="M330 150C370 210 420 260 470 350L512 340V100L380 90Z" fill="#D99A7E"/><ellipse cx="250" cy="${f(hy)}" rx="${f(45 + 25 * m)}" ry="${f(10 + 8 * m)}" transform="rotate(8 250 ${f(hy)})" fill="${LIGHT}"/><ellipse cx="250" cy="90" rx="45" ry="10" fill="${LIGHT}" opacity=".8"/></g>
<path d="${sleeve}" fill="${RED}" stroke="${LINE}" stroke-width="20" stroke-linejoin="round"/><path d="M66 ${top - 12}C78 ${mid - 30} 76 ${mid + 30} 58 ${low - 6}" fill="none" stroke="#FFF" stroke-opacity=".85" stroke-width="9" stroke-linecap="round"/><path d="M-30 ${f(mid - 10)}C-22 ${top + 26} 0 ${top} 30 ${top - 4}" fill="none" stroke="#FF8A70" stroke-width="13" stroke-linecap="round"/></g>`;

      // Drops of sweat while it works.
      let sweat = "";
      if (s.mv > 0.1) for (let i = 0; i < 4; i++) {
        const q = (t * 0.0011 + i / 4) % 1, side = s.v < 0 ? 1 : -1;
        sweat += `<path transform="translate(${f(x + side * (16 + 26 * q) - 8)} ${f(66 - 14 * q + 34 * q * q + 7 * (i % 2))}) rotate(${side * 40}) scale(${f(1 - 0.4 * q)})" d="M0-4C2.6-1 3 .6 2.4 2.2A2.7 2.7 0 0 1-2.4 2.2C-3 .6-2.6-1 0-4Z" fill="#7FC8F8" stroke="${LINE}" stroke-width=".8" opacity="${(Math.min(1, s.mv * 2) * (1 - q)).toFixed(2)}"/>`;
      }

      // Kettlebells stand in front, a little heavier each time.
      const many = s.tiers.length, bells = s.tiers.map((q, i) => {
        const r = (q.last ? 1.16 : 0.92 + (0.14 * i) / many) * q.pop, c = q.reached ? k.mix(HEAT, (q.x - s.from) / (s.to - s.from)) : "#F6EFE6", ink = q.reached ? "#FFF" : "#5F4B3F";
        return `<g transform="translate(${f(q.x)} 143) scale(${r.toFixed(3)})"><ellipse cy="0" rx="13" ry="2.2" fill="#120B08" fill-opacity=".45"/><path d="M-6.4-16C-9-28-5.4-31 0-31C5.4-31 9-28 6.4-16" fill="none" stroke="${LINE}" stroke-width="6.4" stroke-linecap="round"/><path d="M-6.4-16C-9-28-5.4-31 0-31C5.4-31 9-28 6.4-16" fill="none" stroke="${q.reached ? c : "#D9CBBB"}" stroke-width="3" stroke-linecap="round"/><path d="M-7.6 0H7.6C15-4.6 14.6-21.6 0-22C-14.6-21.6-15-4.6-7.6 0Z" fill="${c}" stroke="${LINE}" stroke-width="1.8" stroke-linejoin="round"/><path d="M4 -.9H7.2C13.6-5 13.4-17 5.6-20C10-14 9-5 4-.9Z" fill="#1D1A18" fill-opacity=".16"/><path d="M-9.4-12C-9-15.4-7.4-17.6-5-18.8" fill="none" stroke="#FFF" stroke-opacity=".7" stroke-width="1.7" stroke-linecap="round"/><g transform="translate(0 -10.4) scale(${q.truck ? 0.62 : 0.72})">${q.truck ? k.truck(ink, 2.3) : k.percent(ink, 2.6)}</g></g>`;
      }).join("");
      let stars = "";
      if (s.maxed) [[-44, 58, 1], [46, 66, 0.8], [-52, 78, 0.6]].forEach(([dx, y, z], i) => {
        stars += `<path transform="translate(${f(x + dx)} ${y}) scale(${(z * (0.8 + 0.25 * Math.sin(t * 0.004 + i * 2))).toFixed(2)})" d="M0-8L2-2L8 0L2 2L0 8L-2 2L-8 0L-2-2Z" fill="#F2C14E" stroke="${INK}" stroke-width="1" stroke-linejoin="round"/>`;
      });
      return `${floor}<ellipse cx="${f(x - 6)}" cy="${FLOOR + 5}" rx="42" ry="3" fill="#120B08" fill-opacity=".4"/>${hero}${sweat}${stars}${bells}
${k.confetti(s, x, 74, [RED, "#FFC93C", INK, "#7FC8F8", "#F0508A"])}`;
    },
  });
})();
