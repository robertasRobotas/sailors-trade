/*
  Renderer: fd-thermo ("Hot sauce thermometer" theme of the Food & drink widget).
  One hot sauce bottle on a kitchen table painted to the card edges: the sauce inside the glass rises with
  the cart (a wobbling surface, rising bubbles) and each tier is a tick beside
  the bottle (the next one carries its label). At the top tier a flame lights
  on the cap and confetti flies.
  The closed badge is the same bottle, small, over the current label.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#1F2A18";
  const PAPER = "#FBF5E6";
  const DARK = "#1F1A1C";
  const RED = "#C4161C";
  const SERIF = "'Fraunces',Georgia,serif";
  const Y0 = 196, Y1 = 70; // sauce level: empty .. full
  const SC = 0.82; // bottle scale inside the stage
  const STAR = "M0 -7 Q1 -1 7 0 Q1 1 0 7 Q-1 1 -7 0 Q-1 -1 0 -7 Z";
  const GLASS = "M80 16 L80 62 Q80 74 70 84 Q62 92 62 106 L62 186 Q62 198 74 198 L110 198 Q122 198 122 186 L122 106 Q122 92 114 84 Q104 74 104 62 L104 16 Z";
  const FLAME = "M74 48 Q60 28 75 10 Q77 20 83 17 Q78 0 93 -16 Q93 -2 103 4 Q106 -4 104 -10 Q122 10 110 48 Z";

  const CSS = `
.dwa-fd-thermo .dwa-card{position:relative;box-sizing:border-box;width:236px;padding:14px 16px 12px;border-radius:24px;box-shadow:0 18px 40px rgba(60,45,15,.28);color:${INK};display:flex;flex-direction:column;gap:6px;overflow:visible;font-family:'Work Sans',system-ui,sans-serif}
.dwa-fd-thermo .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-fd-thermo .dwa-confetti span{position:absolute}
.dwa-fd-thermo .dwa-head{display:flex;align-items:flex-start;justify-content:space-between;position:relative;z-index:2}
.dwa-fd-thermo .dwa-now{font-family:${SERIF};font-style:italic;font-weight:700;font-size:26px;line-height:.95;transform-origin:left center;white-space:nowrap}
.dwa-fd-thermo .dwa-x{width:28px;height:28px;margin:-4px -6px 0 0;display:flex;align-items:center;justify-content:center}
.dwa-fd-thermo .dwa-x:hover{opacity:.7}
.dwa-fd-thermo .dwa-stage{position:relative;width:208px;height:208px;margin:0 -2px}
.dwa-fd-thermo .dwa-next{position:absolute;left:${(92 + SC * (144 - 92)).toFixed(1)}px;min-width:30px;height:16px;padding:0 5px;box-sizing:border-box;border-radius:8px;text-align:center;font-size:10.5px;line-height:16px;font-weight:700;color:#FFFFFF;background:${DARK};white-space:nowrap}
.dwa-fd-thermo .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center}
.dwa-fd-thermo .dwa-big{font-family:${SERIF};font-style:italic;font-weight:700;font-size:20px;line-height:1;white-space:nowrap}
.dwa-fd-thermo .dwa-mbadge{position:relative;width:84px;height:84px;flex:none;font-family:'Work Sans',system-ui,sans-serif}
.dwa-fd-thermo .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-fd-thermo .dwa-mlbl{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:${RED};color:#FFFFFF;text-align:center;font-family:${SERIF};font-style:italic;font-weight:700;font-size:13px;line-height:15px;transform:translateX(-50%);box-shadow:0 0 0 2px ${PAPER};white-space:nowrap}
`;

  const ez = (c) => c * c * (3 - 2 * c);

  // The scene is painted to the card's edges and 22px past them, in stage units; it
  // hangs from the card's bottom edge. .dwa-bg parts go when the background is off.
  const layer = (art) => `<svg class="dwa-fill" viewBox="-36 -132 280 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${art}</svg>`;
  // A sunny kitchen wall and a table with a pale checked cloth.
  const SCENE = `<defs><linearGradient id="dwaSauceWall" gradientUnits="userSpaceOnUse" x1="0" y1="-45" x2="0" y2="190"><stop offset="0" stop-color="#F3BC3A"/><stop offset="1" stop-color="#F8D266"/></linearGradient></defs><rect class="dwa-bg" x="-40" y="-190" width="292" height="470" fill="url(#dwaSauceWall)"/><g class="dwa-bg"><defs><pattern id="dwaSauceCloth" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M0 0 H10 V20 H0 Z M0 0 H20 V10 H0 Z" fill="#F0B79A" fill-opacity=".22"/></pattern></defs><circle cx="92" cy="104" r="86" fill="#FBE093" fill-opacity=".85"/>
<rect x="-40" y="190" width="292" height="120" fill="#FCEFD6"/><rect x="-40" y="190" width="292" height="120" fill="url(#dwaSauceCloth)"/><path d="M-40 190 H252" stroke="#D3201F" stroke-width="3"/><g transform="translate(178 203) rotate(-8)"><path d="M-12 0 Q-4 7 14 2 Q4 -1 -3 -5 Q-12 -7 -12 0 Z" fill="#D3201F"/><path d="M-11 -3 Q-16 -5 -18 -9" fill="none" stroke="#2F6B3A" stroke-width="2.400" stroke-linecap="round"/></g><g transform="translate(8 204) rotate(12)"><path d="M-12 0 Q-4 7 14 2 Q4 -1 -3 -5 Q-12 -7 -12 0 Z" fill="#D3201F"/><path d="M-11 -3 Q-16 -5 -18 -9" fill="none" stroke="#2F6B3A" stroke-width="2.400" stroke-linecap="round"/></g></g>`;

  // The top-tier pop, shared by the card and the badge.
  function kit(s, k) {
    const b = s.burst, age = b ? b.age : 1e9;
    const isFinal = !!(b && s.top && age < 1400);
    const finalPop = isFinal ? 1 + 0.1 * Math.sin(Math.PI * k.clamp(age / 560)) : 1;
    // s.y runs 0..126: the sauce level from the bottle's floor to full.
    const rise = s.y(s.shown);
    return { b, age, isFinal, finalPop, yS: Y0 - rise, fr: k.clamp(rise / (Y0 - Y1)) };
  }

  // The bottle (flame, shadow, glass, sauce, label, cap) inside a <g transform>.
  function bottle(s, k, K, tf, clipId, extra) {
    const { f } = k;
    const t = s.t, yS = K.yS;
    let sauce = "";
    if (K.fr > 0.004) {
      let top = "";
      for (let x = 56; x <= 128; x += 6) top += (x === 56 ? "M" : " L") + x + " " + f(yS + Math.sin(x * 0.16 + t * 0.004) * 1.5 + Math.sin(x * 0.07 - t * 0.0027) * 1);
      sauce = `<path d="${top} L128 204 L56 204 Z" fill="#D3201F"/><path d="${top}" fill="none" stroke="#F0584E" stroke-width="2.2" stroke-linecap="round"/>`;
    }
    let bubbles = "";
    for (let i = 0; i < 7; i++) {
      const span = Y0 - yS;
      if (span < 10) break;
      const by = Y0 - ((t * 0.012 * (0.7 + 0.13 * i) + i * 41) % span);
      if (by > yS + 4) bubbles += `<circle cx="${f(67 + i * 8.3 + Math.sin(t * 0.003 + i) * 1.5)}" cy="${f(by)}" r="${(1.2 + (i % 3) * 0.6).toFixed(1)}" fill="#F47A6C"/>`;
    }
    const bK = s.next ? 0 : ez(k.clamp(K.age / 500)), fw = Math.sin(t * 0.011), fw2 = Math.sin(t * 0.017 + 1);
    const flame = bK > 0
      ? `<path d="${FLAME}" fill="#F0701F" transform="translate(92 20) scale(${(bK * (1 + 0.05 * fw2)).toFixed(3)} ${(bK * (1 + 0.1 * fw)).toFixed(3)}) skewX(${f(fw2 * 4)}) translate(-92 -48)" opacity="${bK.toFixed(2)}"/>` +
        `<path d="${FLAME}" fill="#FFD23F" transform="translate(92 20) scale(${(bK * 0.58 * (1 + 0.06 * fw)).toFixed(3)} ${(bK * 0.62 * (1 + 0.12 * fw2)).toFixed(3)}) skewX(${f(fw * 5)}) translate(-92 -48)" opacity="${bK.toFixed(2)}"/>`
      : "";
    return `<g transform="${tf}">
<defs><clipPath id="${clipId}"><path d="${GLASS}"/></clipPath></defs>
${flame}
<ellipse cx="92" cy="200" rx="40" ry="4.5" fill="#8A5A10" fill-opacity="0.22"/>
<path d="${GLASS}" fill="#FDF4E4"/>
<g clip-path="url(#${clipId})">${sauce}${bubbles}
<path d="M110 40 L126 40 L126 200 L110 200 Z" fill="#5A0D10" fill-opacity="0.16"/>
<path d="M70 110 L70 178" fill="none" stroke="#CFE6F2" stroke-opacity="0.85" stroke-width="4" stroke-linecap="round"/>
<path d="M85 52 L85 68 Q84 78 76 87" fill="none" stroke="#CFE6F2" stroke-opacity="0.85" stroke-width="3.4" stroke-linecap="round"/>
</g>
<path d="${GLASS}" fill="none" stroke="${RED}" stroke-width="4" stroke-linejoin="round"/>
<path d="M92 112 L115 148 L92 184 L69 148 Z" fill="#FBEBD6"/>
<path d="M92 121.5 L108.5 148 L92 174.5 L75.5 148 Z" fill="none" stroke="#2F6B3A" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M88.4 141 Q85.5 156 92.5 168 Q97.5 157 96 141 Q92 138.5 88.4 141 Z" fill="${RED}"/>
<path d="M92.2 140 L92.8 134 M87.5 139.5 Q92 137.5 97 139.5" fill="none" stroke="#2F6B3A" stroke-width="2.6" stroke-linecap="round"/>
<path d="M77 14 L107 14 L107 47 L77 47 Z" fill="#2F6B3A"/>
<path d="M96 14 L102 14 L102 47 L96 47 Z" fill="#8DAA3C"/>
<path d="M77 16 L107 16 M77 45.5 L107 45.5" fill="none" stroke="#FBEBD6" stroke-width="2"/>
<g transform="translate(0 -28)"><path d="M78 42 L78 37 Q77.5 34 82 33 L82 27 Q82 20 92 20 Q102 20 102 27 L102 33 Q106.5 34 106 37 L106 42 Z" fill="${RED}"/>
<path d="M86 25 L86 31" fill="none" stroke="#F0584E" stroke-width="2.4" stroke-linecap="round"/></g>
${extra || ""}
</g>`;
  }

  // Top-tier confetti: n pieces launched from x0a..x0a+x0w at y0.
  function confettiAt(s, k, x0a, x0w, y0, n, cols) {
    const b = s.burst, age = b ? b.age : 1e9;
    if (!(b && s.top && age < 2600)) return "";
    const r2 = (i, j) => k.rnd(i, j);
    let o = "";
    for (let i = 0; i < n; i++) {
      const tt = Math.max(0, age - r2(i, 9) * 90);
      const x0 = x0a + r2(i, 1) * x0w;
      const vx = (r2(i, 2) - 0.5) * 0.34, vy = -0.22 - r2(i, 3) * 0.3, g = 0.00055;
      const drag = 1 - Math.min(0.55, tt / 3000);
      const xx = x0 + vx * tt * drag + Math.sin(tt * 0.006 + i) * 6 * Math.min(1, tt / 400);
      const yy = y0 + vy * tt + 0.5 * g * tt * tt;
      const rot = r2(i, 4) * 360 + tt * (0.25 + r2(i, 5) * 0.4) * (i % 2 ? 1 : -1);
      const flip = Math.cos(tt * (0.008 + r2(i, 6) * 0.01) + i).toFixed(3);
      const op = tt < 1700 ? 1 : Math.max(0, 1 - (tt - 1700) / 700);
      const w = 5 + Math.round(r2(i, 7) * 4), h = i % 3 === 0 ? w : w + 3;
      const rad = [8, 10, 11, 12].map((j) => Math.round(1 + r2(i, j) * 4) + "px").join(" ");
      o += `<span style="left:${xx.toFixed(1)}px;top:${yy.toFixed(1)}px;width:${w}px;height:${h}px;border-radius:${rad};background:${cols[i % cols.length]};box-shadow:inset 0 0 0 1px rgba(27,27,58,.35);opacity:${op.toFixed(3)};transform:rotate(${rot.toFixed(0)}deg) scaleX(${flip})"></span>`;
    }
    return o;
  }

  function render(s, k) {
    const { f, clamp, out3, esc } = k;
    const K = kit(s, k), { b, age, isFinal, fr } = K;
    const t = s.t;
    const footA = b ? clamp((age - 120) / 480) : 1;

    const SP = [[34, 30, 1.2], [176, 26, 0.9], [186, 150, 0.6], [30, 110, 0.6], [150, 192, 0.5], [22, 180, 0.8], [164, 70, 0.45]];
    let stars = "";
    SP.forEach((q, i) => {
      const tw = 0.7 + 0.3 * Math.sin(t * 0.003 + i * 1.9), on = i < 3 ? 1 : clamp(fr * 6 - (i - 3)), big = !s.next ? 1.5 : 1;
      stars += `<path d="${STAR}" fill="${[RED, "#FFFFFF", DARK][i % 3]}" transform="translate(${q[0]} ${q[1]}) rotate(${f(Math.sin(t * 0.001 + i) * 12)}) scale(${(q[2] * tw * big).toFixed(3)})" opacity="${(on * 0.9).toFixed(2)}"/>`;
    });

    let ticks = "";
    s.tiers.forEach((x) => {
      const ty = Y0 - x.y;
      ticks += `<path ${x.reached || x.next ? "" : 'class="dwa-pale" '}d="M${x.next ? 128 : 131} ${f(ty)} L140 ${f(ty)}" fill="none" stroke="${x.reached ? RED : x.next ? DARK : "#FFFFFF"}" stroke-width="${x.reached ? 2.6 : x.next ? 2.2 : 1.7}" stroke-linecap="round"/>`;
    });
    const nt = s.tiers.find((x) => x.next);
    const nextPill = s.next && nt ? `<span class="dwa-next" style="top:${f(203 + SC * (Y0 - nt.y - 200) - 8)}px">${esc(s.next.label)}</span>` : "";

    const head = isFinal ? 1 + 0.15 * Math.sin(Math.PI * clamp(age / 560)) : 1;
    const confetti = confettiAt(s, k, 10, 216, 90, 60, [RED, "#F5C54A", "#FFFFFF", DARK, "#2F6B3A", PAPER]);
    const foot = s.next
      ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span style="font-size:12px;line-height:1.4">to reach <b style="color:${RED}">${esc(s.next.label)} off</b></span>`
      : `<span class="dwa-big" style="font-size:17px;line-height:1.05;color:${RED}">Full heat. Maxed out</span><span style="font-size:11px;line-height:1.5">best price unlocked</span>`;

    return `<div class="dwa-card dwa-clear">${layer(`    ${SCENE}${stars}
    ${bottle(s, k, K, `translate(92 203) scale(${(SC * K.finalPop).toFixed(4)}) translate(-92 -200)`, "dwa-fd-thermo-stb", ticks)}`)}
<div class="dwa-confetti">${confetti}</div>
<div class="dwa-head">
  <div style="display:flex;flex-direction:column;gap:2px"><span class="dwa-now" style="transform:scale(${head.toFixed(3)})">${esc(s.current ? s.current.label : "0%")} off</span></div>
  <span class="dwa-x" data-dwa-close><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5"/></svg></span>
</div>
<div class="dwa-stage">
  ${nextPill}
</div>
<div class="dwa-foot" style="opacity:${footA.toFixed(3)};transform:translateY(${(6 * (1 - out3(footA))).toFixed(1)}px)">${foot}</div>
</div>`;
  }

  // Closed badge (no chip): the same bottle at 0.37 scale, twinkling stars
  // once maxed, rays on the top-tier burst and the current label in a pill.
  // The host wraps it in the dwa-mini button and animates it in.
  function mini(s, k) {
    const { f, clamp, out3, esc } = k;
    const K = kit(s, k), t = s.t;
    let stars = "";
    if (!s.next) {
      [[8, 24, 0.8], [76, 18, 0.55], [74, 56, 0.4]].forEach((q, i) => {
        stars += `<path d="${STAR}" fill="${DARK}" transform="translate(${q[0]} ${q[1]}) scale(${(q[2] * (0.7 + 0.3 * Math.sin(t * 0.004 + i * 2))).toFixed(3)})" opacity="0.9"/>`;
      });
    }
    let rays = "";
    if (K.isFinal) {
      const cols = [RED, DARK, "#2F6B3A"];
      for (let j = 0; j < 10; j++) {
        const pr = clamp((K.age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    return `<span class="dwa-mbadge">
<svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true">${bottle(s, k, K, `translate(42 80) scale(${(0.37 * K.finalPop).toFixed(4)}) translate(-92 -200)`, "dwa-fd-thermo-mstb")}${stars}</svg>
<svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true" style="pointer-events:none">${rays}</svg>
<span class="dwa-mlbl">${esc(s.current ? s.current.label : "0%")} off</span>
</span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "fd-thermo",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&family=Work+Sans:wght@400;600&display=swap",
      base: 0,
      span: Y0 - Y1,
      minGap: 18,
      // The sauce surface wobbles, bubbles rise and stars twinkle.
      idleMs: 120,
      render,
      mini,
      pill: () => ({ fill: RED, text: INK }),
    });
  }

  window.DiscountWidgets.register("fd-thermo", { mount });
})();
