/*
  Renderer: bf-thermo ("Lipstick thermometer" theme of the Beauty widget).
  One lipstick on a pink dressing table painted to the card edges: the bullet twists up out of the tube as
  the cart grows, a lipstick swatch stroke rises beside it and each tier is a
  tick next to the bullet (the next one carries its label). At the top tier a
  star burst sits behind the bullet and confetti flies.
  The closed badge is the same lipstick, small, over the current label.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#1F2A18";
  const PAPER = "#FBF5E6";
  const DARK = "#1F1A1C";
  const SERIF = "'Fraunces',Georgia,serif";
  const Y0 = 99, Y1 = 22; // bullet translate: down in the tube .. fully up
  const STAR = "M0 -7 Q1 -1 7 0 Q1 1 0 7 Q-1 1 -7 0 Q-1 -1 0 -7 Z";

  const CSS = `
.dwa-bf-thermo .dwa-card{position:relative;box-sizing:border-box;width:236px;padding:14px 16px 12px;border-radius:24px;box-shadow:0 18px 40px rgba(60,45,15,.28);color:${INK};display:flex;flex-direction:column;gap:6px;overflow:visible;font-family:'Work Sans',system-ui,sans-serif}
.dwa-bf-thermo .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-bf-thermo .dwa-confetti span{position:absolute}
.dwa-bf-thermo .dwa-head{display:flex;align-items:flex-start;justify-content:space-between;position:relative;z-index:2}
.dwa-bf-thermo .dwa-now{font-family:${SERIF};font-style:italic;font-weight:700;font-size:26px;line-height:.95;transform-origin:left center;white-space:nowrap}
.dwa-bf-thermo .dwa-x{width:28px;height:28px;margin:-4px -6px 0 0;display:flex;align-items:center;justify-content:center}
.dwa-bf-thermo .dwa-x:hover{opacity:.7}
.dwa-bf-thermo .dwa-stage{position:relative;width:208px;height:208px;margin:0 -2px}
.dwa-bf-thermo .dwa-next{position:absolute;left:140px;min-width:30px;height:16px;padding:0 5px;box-sizing:border-box;border-radius:8px;text-align:center;font-size:10.5px;line-height:16px;font-weight:700;color:#FFFFFF;background:${DARK};white-space:nowrap}
.dwa-bf-thermo .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center}
.dwa-bf-thermo .dwa-big{font-family:${SERIF};font-style:italic;font-weight:700;font-size:20px;line-height:1;white-space:nowrap}
/* The badge is drawn at 84px and shown 5% smaller. */
.dwa-bf-thermo .dwa-mbadge{zoom:.95;position:relative;width:84px;height:84px;flex:none;font-family:'Work Sans',system-ui,sans-serif}
.dwa-bf-thermo .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-bf-thermo .dwa-mlbl{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:#C9332F;color:#FFFFFF;text-align:center;font-family:${SERIF};font-style:italic;font-weight:700;font-size:13px;line-height:15px;transform:translateX(-50%);box-shadow:0 0 0 2px ${PAPER};white-space:nowrap}
`;

  const ez = (c) => c * c * (3 - 2 * c);

  // The scene is painted to the card's edges and 22px past them, in stage units; it
  // hangs from the card's bottom edge. .dwa-bg parts go when the background is off.
  const layer = (art) => `<svg class="dwa-fill" viewBox="-36 -132 280 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${art}</svg>`;
  // A pink dressing table: a round mirror on the wall and the table top.
  const WALL = `<defs><linearGradient id="dwaLipWall" gradientUnits="userSpaceOnUse" x1="0" y1="-45" x2="0" y2="200"><stop offset="0" stop-color="#F3A9A6"/><stop offset="1" stop-color="#F7C0BA"/></linearGradient></defs><rect class="dwa-bg" x="-40" y="-190" width="292" height="470" fill="url(#dwaLipWall)"/><g class="dwa-bg"><circle cx="106" cy="92" r="88" fill="#FAD3CD"/><circle cx="106" cy="92" r="88" fill="none" stroke="#FFF1EA" stroke-width="3"/><path d="M46 62 Q58 34 84 22 M54 74 Q58 62 64 54" fill="none" stroke="#FFF1EA" stroke-width="4" stroke-linecap="round" stroke-opacity=".8"/></g>`;
  const TABLE = `<g class="dwa-bg"><rect x="-40" y="198" width="292" height="120" fill="#FCE3DB"/><path d="M-40 198 H252" stroke="#E39A94" stroke-width="2"/><path d="M150 252 q28 -3 56 0" fill="none" stroke="#F3C4BA" stroke-width="1.500" stroke-linecap="round"/></g>`;

  // The top-tier pop and star burst, shared by the card and the badge.
  function kit(s, k) {
    const b = s.burst, age = b ? b.age : 1e9;
    const isFinal = !!(b && s.top && age < 1400);
    const finalPop = isFinal ? 1 + 0.1 * Math.sin(Math.PI * k.clamp(age / 560)) : 1;
    // s.y runs 0..77: the bullet's travel from inside the tube to fully up.
    const yT = Y0 - s.y(s.shown);
    return { b, age, isFinal, finalPop, yT };
  }

  // The lipstick (burst, shadow, bullet, collar, tube) inside a <g transform>.
  function lipstick(s, k, K, tf) {
    const { f } = k;
    const starD = (R, r, n, rot) => {
      let d = "";
      for (let i = 0; i < n * 2; i++) {
        const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R;
        d += (i ? " L" : "M") + f(Math.cos(a) * q) + " " + f(Math.sin(a) * q);
      }
      return d + " Z";
    };
    const bK = s.next ? 0 : ez(k.clamp(K.age / 500)), bRot = s.t * 0.0004;
    const bTf = `translate(98 ${f(K.yT + 16)}) scale(${(0.2 + 0.8 * bK).toFixed(3)})`, bO = bK.toFixed(2);
    const burst = bK > 0
      ? `<path d="${starD(40, 22, 8, bRot)}" fill="#F6C61E" transform="${bTf}" opacity="${bO}"/><path d="${starD(27, 15, 8, bRot + 0.39)}" fill="#F28C28" transform="${bTf}" opacity="${bO}"/>`
      : "";
    return `<g transform="${tf}">${burst}
<ellipse cx="98" cy="203" rx="42" ry="4.5" fill="#7A2B2B" fill-opacity="0.18"/>
<g transform="translate(0 ${f(K.yT)})">
<path d="M80 100 L80 27 Q80 18 87 12.5 L103 1.5 Q110 -2.5 113.5 4 Q116 10 116 22 L116 100 Z" fill="#E2453C"/>
<path d="M105 0.6 Q110 -2.5 113.5 4 Q116 10 116 22 L116 100 L106 100 L106 20 Q106 8 105 0.6 Z" fill="#B8302C"/>
<path d="M86 25 Q91 15.5 101 10" fill="none" stroke="#F9D9A0" stroke-width="2.6" stroke-linecap="round"/>
<path d="M86.5 36 L86.5 96" fill="none" stroke="#FFFFFF" stroke-opacity="0.32" stroke-width="3" stroke-linecap="round"/>
</g>
<path d="M75 134 L75 106 Q98 113 121 106 L121 134 Z" fill="#EBC47A"/>
<path d="M111 109.2 Q117 107.8 121 106 L121 134 L111 134 Z" fill="#D2A257"/>
<path d="M82 112 L82 129" fill="none" stroke="#FFF3D6" stroke-width="2.6" stroke-linecap="round"/>
<path d="M75 106 Q98 113 121 106" fill="none" stroke="${DARK}" stroke-width="1.9" stroke-linecap="round"/>
<path d="M67 199 L67 129 Q98 138 129 129 L129 199 Q98 207 67 199 Z" fill="#A9683E"/>
<path d="M117 132 Q124 130.8 129 129 L129 199 Q123 201 117 202.2 Z" fill="#8A4F2E"/>
<path d="M67 129 Q98 138 129 129" fill="none" stroke="${DARK}" stroke-width="1.9" stroke-linecap="round"/>
<path d="M68 135.5 Q98 144 128 135.5" fill="none" stroke="${DARK}" stroke-width="1.3" stroke-linecap="round"/>
<path d="M121 148 L121 172 M121 177 L121 192" fill="none" stroke="#EBC47A" stroke-width="1.7" stroke-linecap="round"/>
<path d="M74 146 L74 190" fill="none" stroke="#C98A5C" stroke-width="2.4" stroke-linecap="round"/>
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
    const K = kit(s, k), { b, age, isFinal } = K;
    const t = s.t;
    const fr = clamp(s.y(s.shown) / (Y0 - Y1));
    const footA = b ? clamp((age - 120) / 480) : 1;
    const hsh = (n) => { const v = Math.sin(n * 91.7 + 1.3) * 43758.5453; return v - Math.floor(v); };

    // Swatch stroke on the left, rising with the bullet.
    const sTop = 198 - (198 - 26) * fr;
    let swatch = "";
    if (fr > 0.012) {
      const L = [], R = [];
      for (let y = 200; y > sTop; y -= 5) {
        L.push([17 + Math.sin(y * 0.07) * 2.6 + (hsh(y) - 0.5) * 1.6, y]);
        R.push([41 + Math.sin(y * 0.055 + 1.4) * 3 + (hsh(y + 50) - 0.5) * 1.6, y]);
      }
      const cap = [];
      for (let x = 17; x <= 41; x += 3) cap.push([x + Math.sin(sTop * 0.07) * 2.6, sTop - 2 - hsh(Math.round(x)) * 5 - Math.sin(((x - 17) / 24) * Math.PI) * 3]);
      const j = (a) => a.map((p) => f(p[0]) + " " + f(p[1])).join(" L");
      swatch = `<path d="M${j(L)} L${j(cap)} L${j(R.reverse())} Z" fill="#D93A5E" fill-opacity="0.82"/>` +
        `<path d="M24 196 L${f(24 + Math.sin(sTop * 0.07) * 2)} ${f(Math.min(196, sTop + 8))}" fill="none" stroke="#FFFFFF" stroke-opacity="0.3" stroke-width="3" stroke-linecap="round" stroke-dasharray="14 9 5 12"/>`;
    }

    const SP = [[60, 30, 1.2], [176, 26, 0.9], [186, 150, 0.6], [56, 96, 0.6], [150, 190, 0.5], [170, 186, 0.8], [154, 120, 0.45]];
    let stars = "";
    SP.forEach((q, i) => {
      const tw = 0.7 + 0.3 * Math.sin(t * 0.003 + i * 1.9), on = i < 3 ? 1 : clamp(fr * 6 - (i - 3)), big = !s.next ? 1.5 : 1;
      stars += `<path d="${STAR}" fill="${i % 3 === 1 ? "#FFFFFF" : DARK}" transform="translate(${q[0]} ${q[1]}) rotate(${f(Math.sin(t * 0.001 + i) * 12)}) scale(${(q[2] * tw * big).toFixed(3)})" opacity="${(on * 0.9).toFixed(2)}"/>`;
    });

    let ticks = "";
    s.tiers.forEach((x) => {
      const ty = Y0 - x.y;
      ticks += `<path ${x.reached || x.next ? "" : 'class="dwa-pale" '}d="M${x.next ? 124 : 127} ${f(ty)} L136 ${f(ty)}" fill="none" stroke="${x.reached ? "#B8302C" : x.next ? DARK : "#FFFFFF"}" stroke-width="${x.reached ? 2.4 : x.next ? 2 : 1.5}" stroke-linecap="round"/>`;
    });
    const nt = s.tiers.find((x) => x.next);
    const nextPill = s.next && nt ? `<span class="dwa-next" style="top:${f(Y0 - nt.y - 8)}px">${esc(s.next.label)}</span>` : "";

    const head = isFinal ? 1 + 0.15 * Math.sin(Math.PI * clamp(age / 560)) : 1;
    const confetti = confettiAt(s, k, 10, 216, 90, 60, ["#E2453C", "#F4B1AD", "#FFFFFF", DARK, "#F6C61E", PAPER]);
    const foot = s.next
      ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span style="font-size:12px;line-height:1.4">to reach <b style="color:#B02A26">${esc(s.next.label)} off</b></span>`
      : `<span class="dwa-big" style="font-size:17px;line-height:1.05;color:#B02A26">All the way up. Maxed out</span><span style="font-size:11px;line-height:1.5">best price unlocked</span>`;

    return `<div class="dwa-card dwa-clear">${layer(`    ${WALL}${swatch}${TABLE}${stars}${ticks}
    ${lipstick(s, k, K, `translate(98 204) scale(${K.finalPop.toFixed(4)}) translate(-98 -204)`)}`)}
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

  // Closed badge (no chip): the same lipstick at 0.38 scale, twinkling stars
  // once maxed, rays on the top-tier burst and the current label in a pill.
  // The host wraps it in the dwa-mini button and animates it in.
  function mini(s, k) {
    const { f, clamp, out3, esc } = k;
    const K = kit(s, k), t = s.t;
    let stars = "";
    if (!s.next) {
      [[8, 20, 0.8], [76, 14, 0.55], [74, 56, 0.4]].forEach((q, i) => {
        stars += `<path d="${STAR}" fill="${DARK}" transform="translate(${q[0]} ${q[1]}) scale(${(q[2] * (0.7 + 0.3 * Math.sin(t * 0.004 + i * 2))).toFixed(3)})" opacity="0.9"/>`;
      });
    }
    let rays = "";
    if (K.isFinal) {
      const cols = ["#E2453C", DARK, "#F6C61E"];
      for (let j = 0; j < 10; j++) {
        const pr = clamp((K.age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    return `<span class="dwa-mbadge">
<svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true">${lipstick(s, k, K, `translate(42 70) scale(${(0.38 * K.finalPop).toFixed(4)}) translate(-98 -204)`)}${stars}</svg>
<svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true" style="pointer-events:none">${rays}</svg>
<span class="dwa-mlbl">${esc(s.current ? s.current.label : "0%")} off</span>
</span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "bf-thermo",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&family=Work+Sans:wght@400;600&display=swap",
      base: 0,
      span: Y0 - Y1,
      minGap: 11,
      // Stars twinkle and the top-tier burst turns slowly.
      idleMs: 120,
      render,
      mini,
      pill: () => ({ fill: "#E2453C", text: INK }),
    });
  }

  window.DiscountWidgets.register("bf-thermo", { mount });
})();
