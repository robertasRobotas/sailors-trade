/*
  Renderer: art-ink ("Ink stamp" theme of the Art thermometer).
  Rubber-stamp thermometer on yellow: eroded outline, ink splatter, hatched
  liquid, blotted tier marks and bulb "lashes" that grow with each tier.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#111111";
  const CARD = "#EFC93D";
  const HEAT = [[0, [74, 140, 255]], [0.35, [150, 96, 240]], [0.65, [240, 80, 138]], [0.85, [240, 80, 50]], [1, [226, 46, 34]]];
  const TUBE = "M86 28 a10 10 0 0 1 20 0 L106 158 a21 21 0 1 1 -20 0 Z";

  const CSS = `
.dwa-ink .dwa-card{position:relative;box-sizing:border-box;width:240px;padding:12px 14px 12px;display:flex;flex-direction:column;gap:4px;border-radius:16px;background:${CARD};box-shadow:0 18px 40px rgba(80,60,0,.3);color:${INK};font-family:'DM Sans',system-ui,sans-serif}
.dwa-ink .dwa-head{display:flex;align-items:flex-start;justify-content:space-between;padding:2px 2px 0}
.dwa-ink .dwa-head>div{display:flex;flex-direction:column}
.dwa-ink .dwa-now{font-family:'Rubik Dirt',Impact,sans-serif;font-size:28px;line-height:1.08;color:${INK};transform-origin:left center;white-space:nowrap}
.dwa-ink .dwa-sub{margin-top:3px;font-size:10px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;opacity:.75}
.dwa-ink .dwa-x{width:26px;height:26px;margin:-2px -2px 0 0;display:flex;align-items:center;justify-content:center;flex:none}
.dwa-ink .dwa-x:hover{opacity:.7}
.dwa-ink .dwa-tube{position:relative;width:212px;height:206px}
.dwa-ink .dwa-tube>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-ink .dwa-lbl{position:absolute;white-space:nowrap;transform-origin:left center;font-family:'Rubik Dirt',Impact,sans-serif;font-size:14px;line-height:18px}
.dwa-ink .dwa-foot{height:40px;display:flex;flex-direction:column;justify-content:center;padding:0 2px}
.dwa-ink .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-ink .dwa-confetti span{position:absolute}
.dwa-ink .dwa-mchip{white-space:nowrap;padding:6px 10px;border-radius:14px;background:${CARD};box-shadow:0 6px 16px rgba(0,0,0,.12);font-size:12px;line-height:1.25;text-align:right;color:${INK};font-family:'DM Sans',system-ui,sans-serif}
.dwa-ink .dwa-mbig{font-family:'Rubik Dirt',Impact,sans-serif;font-weight:400}
.dwa-ink .dwa-mbadge{position:relative;width:84px;height:84px;flex:none}
.dwa-ink .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-ink .dwa-mconf{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none}
.dwa-ink .dwa-mconf span{position:absolute}
.dwa-ink .dwa-mlbl{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:${INK};color:${CARD};text-align:center;font-family:'Rubik Dirt',Impact,sans-serif;font-size:13px;line-height:15px;box-shadow:0 0 0 2px ${CARD};white-space:nowrap}
`;

  // Burst helpers shared by the card and the closed badge (s.tiers indexes).
  function burstKit(s, k) {
    const b = s.burst, age = b ? b.age : 1e9;
    const bursting = (i) => !!(b && b.index === i && age < 1300);
    const popOf = (i) => {
      if (!bursting(i)) return 1;
      const p = k.clamp(age / 520);
      return 1 + 0.4 * Math.sin(Math.PI * p) * (1 - 0.35 * p);
    };
    return { bursting, popOf };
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

  // Header: "N% off", or a smaller "Unlock N% off" before the first tier.
  const headText = (s) => (s.current ? `${s.current.label} off` : `Unlock ${s.tiers[0].label} off`);

  function render(s, k) {
    const { f, clamp, out3, esc } = k;
    const t = s.t;
    const r2 = (i, j) => k.rnd(i, j);
    const n = s.tiers.length;
    const b = s.burst, age = b ? b.age : 1e9;
    const pa = b ? clamp((age - 260) / 520) : 1;
    const footA = b ? clamp((age - 120) / 480) : 1;
    const { bursting, popOf } = burstKit(s, k);
    const dot = (x, y, r) => "M" + f(x - r) + " " + f(y) + " a" + f(r) + " " + f(r) + " 0 1 0 " + f(2 * r) + " 0 a" + f(r) + " " + f(r) + " 0 1 0 " + f(-2 * r) + " 0 ";

    // Design: Y = 160 - (v/1000)*19, tiers 19px apart from 141 up to 27.
    const Y = (v) => 160 - s.y(v);
    const fy = Y(s.shown), heat = k.mix(HEAT, s.progress);

    let liquid = "M70 210 L70 " + f(fy);
    for (let x = 70; x <= 124; x += 3) liquid += " L" + f(x) + " " + f(fy + (r2(x, 1) - 0.5) * 2.2);
    liquid += " L124 210 Z";
    let hatch = "";
    for (let j = 0; j < 40; j++) {
      const y = fy + 4 + j * 5;
      if (y > 196) break;
      hatch += "M99 " + f(y) + " L108 " + f(y - 6) + " ";
    }
    const outline = [];
    for (let j = 0; j <= 26; j++) { const y = 28 + j * 5; outline.push([86, y], [106, y]); }
    for (let j = 0; j < 30; j++) { const a = (j / 30) * Math.PI * 2; outline.push([96 + Math.cos(a) * 23, 177 + Math.sin(a) * 23]); }
    let erode = "";
    outline.forEach((p, j) => { if (r2(j, 4) > 0.45) erode += dot(p[0] + (r2(j, 5) - 0.5) * 3.4, p[1] + (r2(j, 6) - 0.5) * 3, 0.5 + r2(j, 7) * 1.1); });
    let splat = "";
    for (let j = 0; j < 46; j++) {
      const a = r2(j, 8) * Math.PI * 2, d = 26 + Math.pow(r2(j, 9), 2) * 40, cy = 120 + (r2(j, 10) - 0.5) * 140;
      const x = 96 + Math.cos(a) * d * 0.8;
      if (Math.abs(x - 96) < 16) continue;
      splat += dot(x, cy, 0.3 + Math.pow(r2(j, 11), 3) * 1.6);
    }

    // Lashes: the design grows them per tier on a 7-tier scale.
    const level = s.current ? ((s.index + 1) / n) * 7 : 0;
    let lashes = "";
    const nL = Math.round(level * 1.6) + (s.maxed ? 3 : 0);
    for (let j = 0; j < nL; j++) {
      const q = Math.floor(j / 2), a = (j % 2 ? 0 : Math.PI) + (j % 2 ? -1 : 1) * (0.45 - q * 0.28), r0 = 25;
      const L = 6 + r2(j, 12) * 5 + (s.maxed ? 2 * Math.sin(t * 0.01 + j) : 0);
      lashes += "M" + f(96 + Math.cos(a) * r0) + " " + f(177 + Math.sin(a) * r0) + " l" + f(Math.cos(a) * L) + " " + f(Math.sin(a) * L) + " ";
    }

    let marks = "", labels = "";
    s.tiers.forEach((x, i) => {
      const y = Y(x.threshold), isR = x.reached, sd = i + 1;
      const bl = bursting(i) ? out3(clamp(age / 260)) : isR ? 1 : 0;
      let blot = "";
      if (bl > 0) for (let j = 0; j < 6; j++) blot += dot(126 + (r2(sd * 7 + j, 1) - 0.5) * 6 * bl, y + (r2(sd * 7 + j, 2) - 0.5) * 5 * bl, (j ? 0.9 : 2.6) * bl);
      marks += `<path d="M110 ${f(y)} L${isR ? 121 : 117} ${f(y)}" stroke="${INK}" stroke-width="${isR ? 3 : 1.6}" stroke-linecap="square"/>`;
      if (blot) marks += `<path d="${blot}" fill="${INK}"/>`;
      if (bursting(i)) {
        for (let j = 0; j < 8; j++) {
          const pr = clamp((age - (j % 2) * 40) / 560), a = (j / 8) * Math.PI * 2 + 0.3, d0 = 8 + 10 * out3(pr), L = 6 * (1 - pr) + 1.5;
          marks += `<path d="M${f(128 + Math.cos(a) * d0)} ${f(y + Math.sin(a) * d0)} L${f(128 + Math.cos(a) * (d0 + L))} ${f(y + Math.sin(a) * (d0 + L))}" stroke="${INK}" stroke-width="2" stroke-linecap="round" fill="none" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(3)}"/>`;
        }
      }
      let st = `left:134px;top:${f(y - 9)}px;transform:scale(${popOf(i).toFixed(3)});`;
      if (x.current) st += `color:${INK};font-size:19px`;
      else if (isR) st += `color:${INK}`;
      else st += `color:rgba(17,17,17,.35);opacity:${x.next ? (0.75 + 0.25 * pa).toFixed(2) : 0.55}`;
      labels += `<span class="dwa-lbl" style="${st}">${esc(x.label)}</span>`;
    });

    const confetti = confettiAt(s, k, 10, 224, 60, 55, [INK, "#FFFFFF", "#E22E22", "#2F6BFF", INK]);

    const head = b && age < 520 ? 1 + 0.18 * Math.sin(Math.PI * (age / 520)) : 1;
    const foot = s.next
      ? `<span style="font-size:19px;font-weight:700;line-height:1.05;font-variant-numeric:tabular-nums">${esc(s.money(s.remaining))} more</span><span style="font-size:11px;line-height:1.4">stamps the <b>${esc(s.next.label)}</b> mark</span>`
      : `<span style="font-size:16px;font-weight:700;line-height:1.1;color:${INK}">Fully inked! ${esc(s.current ? s.current.label : "")} off</span><span style="font-size:10px;line-height:1.5">best price unlocked</span>`;

    return `<div class="dwa-card">
<div class="dwa-confetti">${confetti}</div>
<div class="dwa-head">
  <div><span class="dwa-now" style="${s.current ? "" : "font-size:17.36px;"}transform:scale(${head.toFixed(3)})">${esc(headText(s))}</span><span class="dwa-sub">Stamped hotter per tier</span></div>
  <span class="dwa-x" data-dwa-close><svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"><path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5"/></svg></span>
</div>
<div class="dwa-tube">
  <svg width="212" height="206" viewBox="0 0 212 206">
    <defs><clipPath id="dwa-ink-tube"><path d="${TUBE}"/></clipPath></defs>
    <path d="${splat}" fill="${INK}"/>
    <g clip-path="url(#dwa-ink-tube)">
      <path d="${liquid}" fill="${heat}" transform="translate(1.5 -1)"/>
      <path d="${hatch}" stroke="${INK}" stroke-width="1.1" stroke-opacity="0.55"/>
    </g>
    <path d="${TUBE}" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M90 34 L90 150" stroke="${INK}" stroke-width="1.4" stroke-dasharray="6 3 2 4"/>
    <path d="${erode}" fill="${CARD}"/>
    <path d="${lashes}" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    ${marks}
  </svg>
  ${labels}
</div>
<div class="dwa-foot" style="opacity:${footA.toFixed(3)};transform:translateY(${(6 * (1 - out3(footA))).toFixed(1)}px)">${foot}</div>
</div>`;
  }

  // Closed badge: the chip plus a round stamp; an ink blot in the heat colour
  // whose spikes (grouped per tier) splay out as each tier fills, with ink
  // specks flicked around the ring for every reached tier.
  // The host wraps it in the dwa-mini button and animates it in.
  function mini(s, k) {
    const { f, clamp, out3, esc } = k;
    const { bursting, popOf } = burstKit(s, k);
    const b = s.burst, age = b ? b.age : 1e9, n = s.tiers.length;
    const cur = s.index, hot = cur >= 0 && bursting(cur);
    const r3 = (i, j) => { const v = Math.sin(i * 91.7 + j * 47.3) * 9973.1; return v - Math.floor(v); };
    const PT = (a, R) => [38 + R * Math.cos((a * Math.PI) / 180), 38 + R * Math.sin((a * Math.PI) / 180)];
    const P = (j) => {
      const lo = j ? s.tiers[j - 1].threshold : 0, hi = s.tiers[j].threshold;
      return clamp((s.shown - lo) / (hi - lo || 1));
    };
    const sm2 = (p) => p * p * (3 - 2 * p);
    // Blot spikes: the design's 7 (one per tier), here an equal group per tier, at least 5 in all.
    const per = Math.ceil(5 / n), S = n * per;
    const ex = (i) => { const j = Math.floor(i / per); return sm2(P(j)) * 12 + (bursting(j) ? 3 * Math.sin(Math.PI * clamp(age / 500)) : 0); };
    const r0 = 7 + 6 * s.progress;
    const ps = Array.from({ length: 2 * S }, (_, i) => PT(-90 + (i * 180) / S, i % 2 ? r0 - 1.5 + r3(i, 2) * 2 : r0 + 2 + ex(i / 2)));
    let blot = "";
    ps.forEach((p, i) => {
      const q = ps[(i + 1) % ps.length], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
      blot += (i ? " Q" + f(p[0]) + " " + f(p[1]) + " " : "M") + f(mx) + " " + f(my);
    });
    blot += " Q" + f(ps[0][0]) + " " + f(ps[0][1]) + " " + f((ps[0][0] + ps[1][0]) / 2) + " " + f((ps[0][1] + ps[1][1]) / 2) + " Z";
    // Specks: the design's 4 per reached tier in a 30deg band; fewer tiers get wider bands and more specks.
    const band = Math.min(30 * 7 / n, 200), cnt = Math.round(4 * Math.min(7 / n, 5));
    let dots = "";
    s.tiers.forEach((x, j) => {
      if (P(j) < 1) return;
      for (let q = 0; q < cnt; q++) {
        const p = PT(-90 + (j * 360) / n + (r3(j, q) - 0.5) * band, 22 + r3(j, q + 5) * 8), r = 0.5 + r3(j, q + 9) * 1.3;
        dots += "M" + f(p[0] - r) + " " + f(p[1]) + " a" + f(r) + " " + f(r) + " 0 1 0 " + f(2 * r) + " 0 a" + f(r) + " " + f(r) + " 0 1 0 " + f(-2 * r) + " 0 Z ";
      }
    });
    let hatch = "";
    for (let x = -20; x <= 72; x += 4) hatch += `M${x} 70 L${x + 26} 6 `;
    let rays = "";
    if (hot) {
      const cols = [INK, "#E8B04A", "#F0A8B8"];
      for (let j = 0; j < 10; j++) {
        const pr = clamp((age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    const conf = confettiAt(s, k, 14, 48, 20, 26, [INK, "#E8B04A", "#F0A8B8", "#7FB3C8"]);
    const pop = hot ? popOf(cur) * 0.5 + 0.5 : 1;
    const head = b && age < 520 ? 1 + 0.18 * Math.sin(Math.PI * (age / 520)) : 1;
    const label = esc(s.current ? s.current.label : "0%");
    const chip = s.next
      ? `<b class="dwa-mbig" style="font-size:15px">${esc(s.moneyShort(s.remaining))}</b><br><span style="opacity:.75">to <b style="color:${INK}">${esc(s.next.label)}</b> off</span>`
      : `<b class="dwa-mbig" style="color:${INK}">${label} off</b><br><span style="opacity:.75">unlocked</span>`;
    return `<span class="dwa-mchip">${chip}</span><span class="dwa-mbadge" style="transform:scale(${pop.toFixed(3)})">
<svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true">
<circle cx="38" cy="38" r="36" fill="${CARD}" stroke="${INK}" stroke-opacity=".12" stroke-width="1"/>
<clipPath id="dwa-ink-mcc"><circle cx="38" cy="38" r="35"/></clipPath>
<g clip-path="url(#dwa-ink-mcc)"><circle cx="38" cy="38" r="32" fill="none" stroke="${INK}" stroke-width="2.2" stroke-dasharray="3.4 1.3"/><circle cx="38" cy="38" r="28.4" fill="none" stroke="${INK}" stroke-width="0.9"/>${dots ? `<path d="${dots}" fill="${INK}"/>` : ""}<clipPath id="dwa-ink-mtc"><path d="${blot}"/></clipPath><path d="${blot}" fill="${k.mix(HEAT, s.progress)}"/><g clip-path="url(#dwa-ink-mtc)"><path d="${hatch}" stroke="${INK}" stroke-width="0.9" stroke-opacity="0.5"/></g><path d="${blot}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/></g>
${rays}
</svg>
<span class="dwa-mconf">${conf}</span>
<span class="dwa-mlbl" style="transform:translateX(-50%) scale(${head.toFixed(3)})">${label}</span>
</span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "ink",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Rubik+Dirt&family=DM+Sans:wght@500;700&display=swap",
      base: 0,
      span: 133,
      minGap: 19,
      idleMs: 120,
      render,
      mini,
      pill: (s) => ({ fill: window.DiscountWidgets.art.k.mix(HEAT, s.progress), text: INK }),
    });
  }

  window.DiscountWidgets.register("art-ink", { mount });
})();
