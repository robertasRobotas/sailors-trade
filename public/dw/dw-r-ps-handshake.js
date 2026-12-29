/*
  Renderer: ps-handshake ("Handshake" theme of the People & society widget).
  Two hands reach in from the sides of a painted panel as the cart grows; the
  gap between the fingertips is what is left to spend. A rail under the hands
  shows it too: two pointers close in over one tick pair per tier (the next
  one carries its label). The hands touch only at the top tier, with a glow,
  rays and confetti.
  The closed badge is the same pair of hands in a round crop over the current
  label.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#1F2A18";
  const PAPER = "#FBF5E6";
  const DARK = "#3A2E28";
  const ACC = "#9A3B2E";
  const GOLD = "#E9B43C";
  const SERIF = "'Fraunces',Georgia,serif";
  const HD = 38; // how far each hand starts from the middle
  const RY = 132; // rail y
  const STAR = "M0 -7 Q1 -1 7 0 Q1 1 0 7 Q-1 1 -7 0 Q-1 -1 0 -7 Z";
  const LEFT = '<path d="M-64 126 Q-38 120 -14 114 Q24 104 58 96 L60 114 Q24 132 -14 150 Q-38 160 -64 168 Z" fill="#D6A077" stroke="#8E5A3C" stroke-width="1.6" stroke-linejoin="round"/><path d="M-64 168 Q-38 160 -14 150 Q24 132 60 114 L59 108 Q22 124 -14 138 Q-38 148 -64 156 Z" fill="#B97F58"/><path d="M4 118 Q24 110 44 106" fill="none" stroke="#E9BC95" stroke-width="3" stroke-linecap="round"/><path d="M72 108 Q80 113 80 120" fill="none" stroke="#8E5A3C" stroke-width="7.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M72 108 Q80 113 80 120" fill="none" stroke="#D6A077" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M76 105 Q86 110 87 118" fill="none" stroke="#8E5A3C" stroke-width="8.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M76 105 Q86 110 87 118" fill="none" stroke="#D6A077" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M78 101 Q90 104 93 112" fill="none" stroke="#8E5A3C" stroke-width="8.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M78 101 Q90 104 93 112" fill="none" stroke="#D6A077" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M58 105 L78 101" fill="none" stroke="#8E5A3C" stroke-width="19.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M58 105 L78 101" fill="none" stroke="#D6A077" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/><path d="M64 111 Q71 117 76 115" fill="none" stroke="#8E5A3C" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M64 111 Q71 117 76 115" fill="none" stroke="#D6A077" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M78 96.5 Q90 94.5 99 100" fill="none" stroke="#8E5A3C" stroke-width="8.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M78 96.5 Q90 94.5 99 100" fill="none" stroke="#D6A077" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M60 99 Q68 96 76 95" fill="none" stroke="#E9BC95" stroke-width="2.6" stroke-linecap="round"/><path d="M80 99 Q86 100 90 102" fill="none" stroke="#B97F58" stroke-width="1.2" stroke-linecap="round"/>';
  const RIGHT = '<path d="M236 56 Q250 70 240 98 L206 92 L204 70 Z" fill="#D9C9D8" stroke="#9A869C" stroke-width="1.4" stroke-linejoin="round"/><path d="M146 89 Q186 80 232 62 L236 92 Q188 100 147 107 Z" fill="#E6B994" stroke="#9C6B4C" stroke-width="1.6" stroke-linejoin="round"/><path d="M147 107 Q188 100 236 92 L235 85 Q188 95 147 101 Z" fill="#C99573"/><path d="M160 90 Q184 85 206 77" fill="none" stroke="#F4D5B5" stroke-width="3" stroke-linecap="round"/><path d="M132 107 Q127 113 125 117" fill="none" stroke="#9C6B4C" stroke-width="7.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M132 107 Q127 113 125 117" fill="none" stroke="#E6B994" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M128 105 Q121 110 117 115" fill="none" stroke="#9C6B4C" stroke-width="8.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M128 105 Q121 110 117 115" fill="none" stroke="#E6B994" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M126 101 Q117 104 111 109" fill="none" stroke="#9C6B4C" stroke-width="8.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M126 101 Q117 104 111 109" fill="none" stroke="#E6B994" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M146 98 L127 100" fill="none" stroke="#9C6B4C" stroke-width="19.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M146 98 L127 100" fill="none" stroke="#E6B994" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/><path d="M126 96.5 Q114 96.5 101 100" fill="none" stroke="#9C6B4C" stroke-width="8.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M126 96.5 Q114 96.5 101 100" fill="none" stroke="#E6B994" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M143 91 Q137 87 131 89.5" fill="none" stroke="#9C6B4C" stroke-width="8.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M143 91 Q137 87 131 89.5" fill="none" stroke="#E6B994" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M130 94 Q137 93 144 91" fill="none" stroke="#F4D5B5" stroke-width="2.6" stroke-linecap="round"/><path d="M122 99 Q116 99.5 110 101" fill="none" stroke="#C99573" stroke-width="1.2" stroke-linecap="round"/>';

  const CSS = `
.dwa-ps-handshake .dwa-card{position:relative;box-sizing:border-box;width:236px;padding:14px 16px 12px;border-radius:24px;box-shadow:0 18px 40px rgba(60,45,15,.28);color:${INK};display:flex;flex-direction:column;gap:6px;overflow:visible;font-family:'Work Sans',system-ui,sans-serif}
.dwa-ps-handshake .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-ps-handshake .dwa-confetti span{position:absolute}
.dwa-ps-handshake .dwa-head{display:flex;align-items:flex-start;justify-content:space-between;position:relative;z-index:2}
.dwa-ps-handshake .dwa-now{font-family:${SERIF};font-style:italic;font-weight:700;font-size:26px;line-height:.95;transform-origin:left center;white-space:nowrap}
.dwa-ps-handshake .dwa-x{width:28px;height:28px;margin:-4px -6px 0 0;display:flex;align-items:center;justify-content:center}
.dwa-ps-handshake .dwa-x:hover{opacity:.7}
.dwa-ps-handshake .dwa-stage{position:relative;width:208px;height:208px;margin:0 -2px}
/* Background off: the land is cut to the drawing's own box, not the card. */
[data-dw-root][data-nobg] .dwa-ps-handshake .dwa-land{clip-path:url(#dwa-ps-handshake-land)}
.dwa-ps-handshake .dwa-next{position:absolute;top:${RY + 15}px;min-width:30px;height:16px;padding:0 5px;box-sizing:border-box;border-radius:8px;text-align:center;font-size:10.5px;line-height:16px;font-weight:700;color:#FFFFFF;background:${DARK};white-space:nowrap}
.dwa-ps-handshake .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center}
.dwa-ps-handshake .dwa-big{font-family:${SERIF};font-style:italic;font-weight:700;font-size:20px;line-height:1;white-space:nowrap}
.dwa-ps-handshake .dwa-mbadge{position:relative;width:84px;height:84px;flex:none;font-family:'Work Sans',system-ui,sans-serif}
.dwa-ps-handshake .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-ps-handshake .dwa-mbadge>svg.dwa-mround{overflow:hidden;border-radius:42px}
.dwa-ps-handshake .dwa-mlbl{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:${ACC};color:#FFFFFF;text-align:center;font-family:${SERIF};font-style:italic;font-weight:700;font-size:13px;line-height:15px;transform:translateX(-50%);box-shadow:0 0 0 2px ${PAPER};white-space:nowrap}
`;

  const ez = (c) => c * c * (3 - 2 * c);

  // The scene is painted to the card's edges and 22px past them, in stage units; it
  // hangs from the card's bottom edge. .dwa-bg parts go when the background is off.
  const layer = (art) => `<svg class="dwa-fill" viewBox="-36 -132 280 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${art}</svg>`;
  // Values shared by the card and the badge.
  function kit(s, k) {
    const { f, clamp } = k;
    const t = s.t, b = s.burst, age = b ? b.age : 1e9;
    const isFinal = !!(b && s.top && age < 1400);
    const finalPop = isFinal ? 1 + 0.1 * Math.sin(Math.PI * clamp(age / 560)) : 1;
    // s.y runs 0..HD: how far each hand (and rail pointer) has come in.
    const reach = s.y(s.shown), fr = clamp(reach / HD), gap = 1 - fr;
    const bobL = Math.sin(t * 0.0016) * 1.2, bobR = Math.sin(t * 0.0019 + 1) * 1.2 * gap;
    const leftTf = `translate(${f(-HD * gap)} ${f(7 * gap + bobL * gap)}) rotate(${f(-2 * gap + Math.sin(t * 0.0013) * 0.6 * gap)} 0 130)`;
    const rightTf = `translate(${f(HD * gap)} ${f(-9 * gap + bobR)})`;
    const mRightTf = `translate(${f(HD * gap)} ${f(-7 * gap + bobR)})`;
    const bK = s.next ? 0 : ez(clamp(age / 500));
    const near = clamp((fr - 0.55) / 0.45), pulse = 0.6 + 0.4 * Math.sin(t * 0.006);
    const glowO = Math.max(bK * 0.9, near * 0.55 * pulse).toFixed(2), glowR = f(3 + near * 5 * pulse + bK * 12);
    let rays = "";
    if (bK > 0) {
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 + t * 0.0005, r0 = 9 + (i % 2) * 3, r1 = (i % 2 ? 17 : 26) * (0.4 + 0.6 * bK) * (1 + 0.08 * Math.sin(t * 0.008 + i));
        rays += `<path d="M${f(100 + Math.cos(a) * r0)} ${f(100 + Math.sin(a) * r0)} L${f(100 + Math.cos(a) * r1)} ${f(100 + Math.sin(a) * r1)}" fill="none" stroke="${GOLD}" stroke-width="${i % 2 ? 1.6 : 2.4}" stroke-linecap="round" opacity="${bK.toFixed(2)}"/>`;
      }
    }
    // Glow, rays and both hands inside one <g transform>.
    const hands = (tf, rTf) => `<g transform="${tf}"><circle cx="100" cy="100" r="${glowR}" fill="#FFF3C4" opacity="${glowO}"/>${rays}<g transform="${leftTf}">${LEFT}</g><g transform="${rTf}">${RIGHT}</g></g>`;
    return { t, b, age, isFinal, finalPop, reach, fr, rightTf, mRightTf, hands };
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
    const K = kit(s, k), { t, b, age, isFinal, fr } = K;
    const footA = b ? clamp((age - 120) / 480) : 1;
    // Rail: the right pointer sits under the right fingertip, the left mirrors it.
    const xR = (y) => 101 + HD - y, xL = (y) => 99 - HD + y;
    const railFill = fr > 0.004
      ? `<path d="M${99 - HD} ${RY} L${f(xL(K.reach))} ${RY} M${f(xR(K.reach))} ${RY} L${101 + HD} ${RY}" fill="none" stroke="${ACC}" stroke-width="2.6" stroke-linecap="round"/>`
      : "";

    const SP = [[30, 26, 1.1], [86, 22, 0.8], [150, 20, 0.6], [22, 92, 0.5], [70, 64, 0.5], [128, 60, 0.6], [186, 196, 0.5]];
    let stars = "";
    SP.forEach((q, i) => {
      const tw = 0.7 + 0.3 * Math.sin(t * 0.003 + i * 1.9), on = !s.next ? 1 : clamp(fr * 5 - i * 0.6) * 0.55, big = !s.next ? 1.5 : 1;
      stars += `<path d="${STAR}" fill="${[GOLD, "#FFFFFF", ACC][i % 3]}" transform="translate(${q[0]} ${q[1]}) rotate(${f(Math.sin(t * 0.001 + i) * 12)}) scale(${(q[2] * tw * big).toFixed(3)})" opacity="${(on * 0.9).toFixed(2)}"/>`;
    });

    let ticks = "";
    s.tiers.forEach((x) => {
      const tr = f(xR(x.y)), tl = f(xL(x.y)), y0 = RY + 4, y1 = RY + (x.next ? 12 : 9);
      ticks += `<path d="M${tr} ${y0} L${tr} ${y1} M${tl} ${y0} L${tl} ${y1}" fill="none" stroke="${x.reached ? ACC : x.next ? DARK : "#A2967F"}" stroke-width="${x.reached ? 2.4 : x.next ? 2 : 1.5}" stroke-linecap="round"/>`;
    });
    const nt = s.tiers.find((x) => x.next);
    const nextPill = s.next && nt ? `<span class="dwa-next" style="left:${f(Math.max(4, Math.min(174, xR(nt.y) - 15)))}px">${esc(s.next.label)}</span>` : "";

    const head = isFinal ? 1 + 0.15 * Math.sin(Math.PI * clamp(age / 560)) : 1;
    const confetti = confettiAt(s, k, 10, 216, 90, 60, [ACC, GOLD, "#FFFFFF", DARK, "#7F8BB0", PAPER]);
    const foot = s.next
      ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span style="font-size:12px;line-height:1.4">to reach <b style="color:${ACC}">${esc(s.next.label)} off</b></span>`
      : `<span class="dwa-big" style="font-size:17px;line-height:1.05;color:${ACC}">Deal sealed. Maxed out</span><span style="font-size:11px;line-height:1.5">best price unlocked</span>`;

    return `<div class="dwa-card dwa-clear">${layer(`<defs><clipPath id="dwa-ps-handshake-land"><rect x="0" y="0" width="208" height="208" rx="6"/></clipPath></defs><g class="dwa-land"><rect x="-40" y="-190" width="292" height="500" fill="#E2D9C6"/><ellipse cx="66" cy="54" rx="96" ry="62" fill="#EEE7D8" fill-opacity=".8"/><ellipse cx="176" cy="182" rx="84" ry="44" fill="#D3C8B2" fill-opacity=".5"/>
    <path d="M55 -13 L52 0 L49 18 L55 34 L50 52 L53 70 M112 -44 L116 -26 L113 -12 L118 0 L121 14 L116 30 L119 44 M150 150 L156 166 L152 184 L158 208 M20 60 L28 66 L34 78" fill="none" stroke="#B9AD96" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M-40 152 Q-20 140 0 132 Q30 120 62 140 Q100 166 132 208 L160 250 L-40 250 Z" fill="#7F8BB0"/>
    <path d="M-40 168 Q-20 157 0 150 Q28 140 54 156 Q84 176 104 208 L128 250 L-40 250 Z" fill="#6F8A5E"/>
    <path d="M-40 182 Q-20 175 0 170 Q24 164 44 178 Q62 190 72 208 L92 250 L-40 250 Z" fill="#4F5A44" fill-opacity="0.55"/>
    <g transform="${K.rightTf}"><path d="M168 40 Q196 14 250 20 L250 170 Q204 168 176 138 Q150 104 168 40 Z" fill="#9A4A50"/><path d="M184 52 Q204 34 250 36 L250 152 Q212 150 192 128 Q172 100 184 52 Z" fill="#7C363E"/></g>
    ${stars}
    <path d="M${99 - HD} ${RY} L${101 + HD} ${RY}" fill="none" stroke="#B9AD96" stroke-width="2" stroke-linecap="round"/>
    ${railFill}${ticks}
    <path d="M0 -5 L4 0 L0 5 L-4 0 Z" fill="${ACC}" transform="translate(${f(xR(K.reach))} ${RY})"/>
    <path d="M0 -5 L4 0 L0 5 L-4 0 Z" fill="${ACC}" transform="translate(${f(xL(K.reach))} ${RY})"/>
    ${K.hands(`translate(100 100) scale(${K.finalPop.toFixed(4)}) translate(-100 -100)`, K.rightTf)}</g>
<path class="dwa-bg" d="M-40 214 C20 204 80 208 130 210 C176 212 214 208 248 204 V310 H-40 Z" fill="#F4EDDD"/><path class="dwa-bg" d="M-40 214 C20 204 80 208 130 210 C176 212 214 208 248 204" fill="none" stroke="#B9AD96" stroke-width="1.200"/>`)}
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

  // Closed badge (no chip): the two hands in a round crop, gold stars once
  // maxed, rays on the top-tier burst and the current label in a pill.
  // The host wraps it in the dwa-mini button and animates it in.
  function mini(s, k) {
    const { f, clamp, out3, esc } = k;
    const K = kit(s, k), t = s.t;
    let stars = "";
    if (!s.next) {
      [[12, 14, 0.8], [70, 16, 0.55], [66, 68, 0.45]].forEach((q, i) => {
        stars += `<path d="${STAR}" fill="${GOLD}" transform="translate(${q[0]} ${q[1]}) scale(${(q[2] * (0.7 + 0.3 * Math.sin(t * 0.004 + i * 2))).toFixed(3)})" opacity="0.95"/>`;
      });
    }
    let rays = "";
    if (K.isFinal) {
      const cols = [ACC, GOLD, "#7F8BB0"];
      for (let j = 0; j < 10; j++) {
        const pr = clamp((K.age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    return `<span class="dwa-mbadge">
<svg class="dwa-mround" width="84" height="84" viewBox="0 0 84 84" aria-hidden="true">${K.hands(`translate(42 42) scale(${(0.58 * K.finalPop).toFixed(4)}) translate(-100 -103)`, K.mRightTf)}${stars}</svg>
<svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true" style="pointer-events:none">${rays}</svg>
<span class="dwa-mlbl">${esc(s.current ? s.current.label : "0%")} off</span>
</span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "ps-handshake",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&family=Work+Sans:wght@400;600&display=swap",
      base: 0,
      span: HD,
      minGap: HD / 7,
      // The hands bob, the glow pulses and stars twinkle.
      idleMs: 120,
      render,
      mini,
      pill: () => ({ fill: ACC, text: INK }),
    });
  }

  window.DiscountWidgets.register("ps-handshake", { mount });
})();
