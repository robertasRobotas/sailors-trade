/*
  Renderer: gn-crayon ("Crayon" thermometer, card plus mini badge).
  Hand-drawn thermometer with a face on a crayon-blue card; lines "boil" about
  twice a second, the face gets excited on each new tier, the current
  label sits on a yellow blob and the next one gets a scribbled circle.
  The closed badge is the bulb's face inside a ring of one arc per tier.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#1B1B3A";
  const PAPER = "#FFF4DC";
  const SUN = "#FFC93C";
  const HEAT = [[0, [74, 140, 255]], [0.35, [150, 96, 240]], [0.65, [240, 80, 138]], [0.85, [240, 80, 50]], [1, [226, 46, 34]]];

  const CSS = `
/* The open card is drawn at 65%; 65px here is the host's 42px badge centre. */
.dwa-gn-crayon .dwa-body{zoom:.65;transform-origin:calc(100% - 65px) calc(100% - 65px)}
.dwa-gn-crayon.dw-left .dwa-body{transform-origin:65px calc(100% - 65px)}
.dwa-gn-crayon .dwa-card{position:relative;width:164px;box-sizing:border-box;padding:12px 14px 16px;border-radius:34px 28px 36px 30px;background-color:#1D3FB8;background-image:radial-gradient(rgba(255,255,255,.09) 1px,transparent 1.3px),radial-gradient(rgba(0,0,30,.18) 1px,transparent 1.4px),radial-gradient(rgba(255,255,255,.05) 2px,transparent 2.5px);background-size:5px 5px,7px 7px,17px 17px;background-position:0 0,2px 3px,5px 9px;box-shadow:0 18px 40px rgba(20,30,90,.28);display:flex;flex-direction:column;align-items:center;gap:4px;color:${PAPER};font-family:Gaegu,'Comic Sans MS',cursive}
.dwa-gn-crayon .dwa-head{width:100%;display:flex;align-items:center;justify-content:space-between}
.dwa-gn-crayon .dwa-now{display:flex;align-items:baseline;gap:4px;padding-left:4px;transform-origin:left center}
.dwa-gn-crayon .dwa-x{width:32px;height:32px;border-radius:16px;display:flex;align-items:center;justify-content:center}
.dwa-gn-crayon .dwa-x{position:relative}
.dwa-gn-crayon .dwa-x::after{content:"";position:absolute;inset:-8px}
.dwa-gn-crayon .dwa-x:hover{background:rgba(255,255,255,.12)}
.dwa-gn-crayon .dwa-tube{position:relative;width:112px}
.dwa-gn-crayon .dwa-tube>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-gn-crayon .dwa-row{position:absolute;left:0;width:44px;height:24px}
.dwa-gn-crayon .dwa-row svg{position:absolute;left:-20px;top:-28px;overflow:visible;pointer-events:none}
.dwa-gn-crayon .dwa-lbl{position:absolute;left:0;top:0;width:40px;height:24px;line-height:24px;text-align:center;font-weight:700;white-space:nowrap}
.dwa-gn-crayon .dwa-foot{width:100%;box-sizing:border-box;height:60px;margin-top:6px;padding:6px 8px;background:${PAPER};color:${INK};border-radius:6px 10px 7px 12px;transform:rotate(-2deg);box-shadow:2px 3px 0 rgba(0,0,30,.25);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.dwa-gn-crayon .dwa-foot>div{display:flex;flex-direction:column;align-items:center}
.dwa-gn-crayon .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:20}
.dwa-gn-crayon .dwa-confetti span{position:absolute}
.dwa-gn-crayon .dwa-mbadge{position:relative;width:84px;height:84px;flex:none}
.dwa-gn-crayon .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-gn-crayon .dwa-mlbl{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:${SUN};color:${INK};text-align:center;font-family:Gaegu,'Comic Sans MS',cursive;font-size:15px;font-weight:700;line-height:15px;transform:translateX(-50%);box-shadow:0 0 0 2px #fff;white-space:nowrap}
/* The badge is round: pull the small x in from the corner to the ring. */
.dwa.dwa-gn-crayon .dw-dismiss{top:2px;right:2px}
.dwa.dwa-gn-crayon.dw-left .dw-dismiss{right:auto;left:2px}
`;

  // The thermometer drawing (tube, liquid, ticks, bulb, face) in the card's
  // 112-wide svg space; the closed badge draws the same scene scaled down.
  function scene(s, k) {
    const { f, clamp, smooth } = k;
    const t = s.t;
    // Slow on purpose: a faster wobble distracts from the shop.
    const seed = Math.floor(t / 400) % 4;
    const jit = (i, j, a) => (k.rnd(i, j, seed) - 0.5) * 2 * a;
    const circlePts = (cx, cy, rx, ry, n, amp, j, turns, start) =>
      Array.from({ length: n }, (_, i) => {
        const a = (start || 0) + (i / n) * Math.PI * 2 * (turns || 1);
        const w = 1 + jit(i, j, amp);
        return [cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w];
      });

    // Tube geometry: the top mark sits at y(max); the tube grows with it.
    const top = s.y(s.max);
    const H = 260 + Math.max(0, top - 240); // svg y of the tube/bulb join
    const tubeTop = H - 256;
    const stadium = (x0, x1, topY, bottom, j, amp) => {
      const r = (x1 - x0) / 2, cx = (x0 + x1) / 2, cy = topY + r, pts = [];
      for (let i = 0; i <= 10; i++) {
        const a = Math.PI + (i / 10) * Math.PI;
        pts.push([cx + Math.cos(a) * r + jit(i, j, amp), cy + Math.sin(a) * r + jit(i, j + 1, amp)]);
      }
      for (let i = 1; i <= 9; i++) pts.push([x1 + jit(i, j + 2, amp), cy + (bottom - cy) * i / 9]);
      pts.push([cx + jit(1, j + 3, amp), bottom + 2]);
      for (let i = 9; i >= 1; i--) pts.push([x0 + jit(i, j + 4, amp), cy + (bottom - cy) * i / 9]);
      return pts;
    };

    const accent = k.mix(HEAT, s.progress);
    const b = s.burst, age = b ? b.age : 1e9;
    const excite = b && age < 650 ? Math.sin(Math.PI * clamp(age / 650)) : 0;
    const bulbY = H + 16;

    const tubeFill = smooth(stadium(47, 81, tubeTop, H + 2, 1, 0.5), true);
    const tubeLine = smooth(stadium(47, 81, tubeTop, H + 2, 11, 1.1), true);
    const tubeLine2 = smooth(stadium(46.5, 81.5, tubeTop + 1, H + 2, 21, 1.6), true);
    const fillTop = H - s.y(s.shown);
    const lq = [];
    for (let i = 0; i <= 6; i++) {
      const xx = 54 + i * 20 / 6;
      lq.push([xx, fillTop + Math.sin(xx * 0.55 + t * 0.002) * 1.4 + jit(i, 31, 0.6)]);
    }
    const liquid = smooth([...lq, [74 + jit(1, 32, 0.6), bulbY + 2], [54 + jit(2, 32, 0.6), bulbY + 2]], true);
    const shine = "M57.5 " + f(fillTop + 8) + " L57.5 " + f(Math.max(fillTop + 9, H - 20));
    const bulbFill = smooth(circlePts(64, bulbY, 34, 34, 24, 0.012, 41), true);
    const bulbLine = smooth(circlePts(64, bulbY, 35, 35, 24, 0.03, 51), true);
    const bulbLine2 = smooth(circlePts(64, bulbY, 35.5, 35.5, 24, 0.045, 61), true);
    const ticks = s.tiers
      .map((x, i) => {
        const ty = H - x.y;
        return `<path d="M${f(47 + jit(i + 1, 71, 0.4))} ${f(ty + jit(i + 1, 72, 0.5))} L${f(55 + jit(i + 1, 73, 0.8))} ${f(ty + jit(i + 1, 74, 0.6))}" stroke="${INK}" stroke-width="2" stroke-linecap="round" fill="none"/>`;
      })
      .join("");

    const eyeRy = 6.5 + 3.5 * excite, eyeRx = 5 + 1.5 * excite, eyeY = bulbY - 10 - 2 * excite;
    const look = s.next ? -2 : 0;
    const my = bulbY + 10;
    const mouth = excite > 0.05
      ? smooth(circlePts(64, my + 3, 5 + 2 * excite, 4 + 4 * excite, 10, 0.06, 81), true)
      : s.maxed
        ? `M55 ${my} Q64 ${my + 11} 73 ${my} Q64 ${my + 5} 55 ${my} Z`
        : `M57 ${my} Q64 ${f(my + 5 + jit(1, 82, 0.6))} 71 ${my}`;
    const mouthFill = excite > 0.05 || s.maxed ? "#7A1020" : "none";

    const svg = `
    <path d="${tubeFill}" fill="${PAPER}"/>
    <path d="${liquid}" fill="${accent}"/>
    <path d="${shine}" fill="none" stroke="#FFFFFF" stroke-opacity=".45" stroke-width="2.5" stroke-linecap="round"/>
    ${ticks}
    <path d="${tubeLine}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="${tubeLine2}" fill="none" stroke="${INK}" stroke-opacity=".35" stroke-width="1.4"/>
    <path d="${bulbFill}" fill="${accent}"/>
    <path d="${bulbLine}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="${bulbLine2}" fill="none" stroke="${INK}" stroke-opacity=".35" stroke-width="1.4"/>
    <ellipse cx="54" cy="${f(eyeY)}" rx="${f(eyeRx)}" ry="${f(eyeRy)}" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>
    <ellipse cx="74" cy="${f(eyeY)}" rx="${f(eyeRx)}" ry="${f(eyeRy)}" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>
    <circle cx="${f(54 + jit(1, 140, 0.3))}" cy="${f(eyeY + look)}" r="2.6" fill="${INK}"/>
    <circle cx="${f(74 + jit(2, 140, 0.3))}" cy="${f(eyeY + look)}" r="2.6" fill="${INK}"/>
    <path d="${mouth}" fill="${mouthFill}" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
`;
    // The badge's bulb and face: same shapes, heavier lines.
    const face = `
    <path d="${bulbFill}" fill="${accent}"/>
    <path d="${bulbLine}" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="54" cy="${f(eyeY)}" rx="${f(eyeRx)}" ry="${f(eyeRy)}" fill="${PAPER}" stroke="${INK}" stroke-width="2.4"/>
    <ellipse cx="74" cy="${f(eyeY)}" rx="${f(eyeRx)}" ry="${f(eyeRy)}" fill="${PAPER}" stroke="${INK}" stroke-width="2.4"/>
    <circle cx="${f(54 + jit(1, 140, 0.3))}" cy="${f(eyeY + look)}" r="2.8" fill="${INK}"/>
    <circle cx="${f(74 + jit(2, 140, 0.3))}" cy="${f(eyeY + look)}" r="2.8" fill="${INK}"/>
    <path d="${mouth}" fill="${mouthFill}" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
`;
    return { svg, face, accent, H, bulbY, jit, circlePts };
  }

  function render(s, k) {
    const { f, clamp, out3, smooth, esc } = k;
    const { svg, bulbY, jit, circlePts } = scene(s, k);
    const b = s.burst, age = b ? b.age : 1e9;
    const pa = b ? clamp((age - 260) / 520) : 1;
    const footA = b ? clamp((age - 120) / 480) : 1;
    const rows = s.tiers
      .map((x, i) => {
        const bursting = !!(b && b.index === i && age < 1300);
        let pop = 1;
        if (bursting) {
          const p = clamp(age / 520);
          pop = 1 + 0.4 * Math.sin(Math.PI * p) * (1 - 0.35 * p);
        }
        let lbl = `font-size:17px;color:rgba(255,244,220,.72)`;
        if (x.reached) lbl = `font-size:17px;color:${PAPER}`;
        if (x.current) lbl = `font-size:19px;color:${INK};transform:scale(${pop.toFixed(3)})`;
        if (x.next) lbl = `font-size:18px;color:${SUN};opacity:${(0.5 + 0.5 * pa).toFixed(3)}`;
        let art = "";
        if (bursting) {
          const ps = clamp(age / 700), es = out3(ps), last = i === s.tiers.length - 1;
          const n = last ? 14 : 11, R = (last ? 34 : 27) * (0.5 + 0.7 * es), r2 = R * 0.62, sp = [];
          for (let q = 0; q < n * 2; q++) {
            const a = (q / (n * 2)) * Math.PI * 2 + age * 0.0012, rr = (q % 2 ? r2 : R) * (1 + jit(q, 120, 0.08));
            sp.push(f(Math.cos(a) * rr * 1.15) + " " + f(Math.sin(a) * rr * 0.8));
          }
          const sunOp = ps < 0.15 ? ps / 0.15 : 1 - Math.max(0, ps - 0.45) / 0.55;
          art += `<path d="M${sp.join(" L")} Z" fill="${SUN}" fill-opacity="${sunOp.toFixed(3)}"/>`;
          const cols = last ? [SUN, "#E8402E", PAPER, "#F0508A"] : [SUN, PAPER, "#E8402E"];
          const m = last ? 12 : 9;
          for (let q = 0; q < m; q++) {
            const pr = clamp((age - (q % 3) * 40) / 650), a = (q / m) * Math.PI * 2 + 0.3, d0 = 24 + 18 * out3(pr), len = 8 * (1 - pr) + 2;
            const x0 = Math.cos(a) * d0 * 1.1, y0 = Math.sin(a) * d0 * 0.8, x1 = Math.cos(a) * (d0 + len) * 1.1, y1 = Math.sin(a) * (d0 + len) * 0.8;
            art += `<path d="M${f(x0)} ${f(y0)} Q${f((x0 + x1) / 2 + jit(q, 130, 2))} ${f((y0 + y1) / 2 + jit(q, 131, 2))} ${f(x1)} ${f(y1)}" stroke="${cols[q % cols.length]}" stroke-width="2.6" stroke-linecap="round" fill="none" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(3)}"/>`;
          }
        }
        if (x.current) art += `<path d="${smooth(circlePts(0, 0, 21 * pop, 13 * pop, 14, 0.06, 91 + i), true)}" fill="${SUN}"/>`;
        if (x.next) {
          const turns = 1.12 * pa, n = Math.max(3, Math.round(18 * turns));
          art += `<path d="${smooth(circlePts(0, 0, 23, 14, n, 0.06, 101 + i, turns, -2.4), false)}" fill="none" stroke="${SUN}" stroke-width="2.2" stroke-linecap="round"/>`;
        }
        const z = bursting ? 6 : x.current ? 3 : 1;
        return `<div class="dwa-row" style="bottom:${f(52 + x.y - 12)}px;z-index:${z}"><svg width="80" height="80" viewBox="-40 -40 80 80">${art}</svg><span class="dwa-lbl" style="${lbl}">${esc(x.label)}</span></div>`;
      })
      .join("");

    let confetti = "";
    if (b && s.top && age < 2600) {
      const cols = [SUN, "#E8402E", PAPER, "#F0508A", "#2E8B57", "#4A8CFF"];
      const r2 = (i, j) => k.rnd(i, j);
      for (let i = 0; i < 56; i++) {
        const tt = Math.max(0, age - r2(i, 9) * 90);
        const x0 = 20 + r2(i, 1) * 124, y0 = 30;
        const vx = (r2(i, 2) - 0.5) * 0.34, vy = -0.22 - r2(i, 3) * 0.3, g = 0.00055;
        const drag = 1 - Math.min(0.55, tt / 3000);
        const xx = x0 + vx * tt * drag + Math.sin(tt * 0.006 + i) * 6 * Math.min(1, tt / 400);
        const yy = y0 + vy * tt + 0.5 * g * tt * tt;
        const rot = r2(i, 4) * 360 + tt * (0.25 + r2(i, 5) * 0.4) * (i % 2 ? 1 : -1);
        const flip = Math.cos(tt * (0.008 + r2(i, 6) * 0.01) + i).toFixed(3);
        const op = tt < 1700 ? 1 : Math.max(0, 1 - (tt - 1700) / 700);
        const w = 5 + Math.round(r2(i, 7) * 4), h = i % 3 === 0 ? w : w + 3;
        const rad = [8, 10, 11, 12].map((j) => Math.round(1 + r2(i, j) * 4) + "px").join(" ");
        confetti += `<span style="left:${xx.toFixed(1)}px;top:${yy.toFixed(1)}px;width:${w}px;height:${h}px;border-radius:${rad};background:${cols[i % cols.length]};box-shadow:inset 0 0 0 1px rgba(27,27,58,.35);opacity:${op.toFixed(3)};transform:rotate(${rot.toFixed(0)}deg) scaleX(${flip})"></span>`;
      }
    }

    const head = b && age < 520 ? 1 + 0.18 * Math.sin(Math.PI * (age / 520)) : 1;
    const foot = s.next
      ? `<span style="font-size:23px;font-weight:700;line-height:1">${esc(s.money(s.remaining))}</span><span style="font-size:${/^\d+(\.\d+)?%$/.test(s.next.label) ? 15 : 12}px;font-weight:700;line-height:1.1;white-space:nowrap">more for <span style="color:#C7281A">${esc(s.next.label)} off!</span></span>`
      : `<span style="font-size:13.5px;font-weight:700;line-height:1.15;color:#C7281A;white-space:nowrap">Best unlocked!</span><span style="font-size:13.5px;font-weight:700;line-height:1.15">Add more ${/\d/.test(s.current.label) ? `at ${esc(s.current.label)}\u00a0off` : "with free\u00a0shipping"}.</span>`;
    const svgH = bulbY + 36;

    // Too narrow for "Unlock free shipping": the host draws a truck for a bare "0%".
    const onlyShipping = !s.current && !s.tiers.some((x) => x.discount);
    const now = onlyShipping
      ? `<span style="font-size:22px;font-weight:700;line-height:1;color:${SUN}">Unlock <b>0%</b></span>`
      : `<span style="font-size:30px;font-weight:700;line-height:1;color:${SUN}">${esc(s.current ? s.current.label : "0%")}</span><span style="font-size:17px;font-weight:700;line-height:1">off</span>`;
    return `<div class="dwa-card">
<div class="dwa-confetti">${confetti}</div>
<div class="dwa-head">
  <div class="dwa-now" style="transform:scale(${head.toFixed(3)})">${now}</div>
  <span class="dwa-x" data-dwa-close><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="${PAPER}" stroke-width="2.4" stroke-linecap="round"><path d="M2.5 2.2 C5 5.2 8 8.4 11.6 11.8 M11.4 2.6 C8.6 5.4 5.6 8.6 2.4 11.4"/></svg></span>
</div>
<div class="dwa-tube" style="height:${svgH}px">
  <svg width="112" height="${svgH}" viewBox="0 0 112 ${svgH}">
    ${svg}
  </svg>
  ${rows}
</div>
<div class="dwa-foot"><div style="opacity:${footA.toFixed(3)};transform:translateY(${(6 * (1 - out3(footA))).toFixed(1)}px)">${foot}</div></div>
</div>`;
  }

  // Closed badge: the bulb with its face, inside a ring of one arc per tier
  // that fills in the heat colour; rays on a new tier.
  function mini(s, k) {
    const { f, clamp, out3, esc } = k;
    const b = s.burst, age = b ? b.age : 1e9;
    const bursting = (i) => !!(b && b.index === i && age < 1400);
    const cur = s.index, hot = cur >= 0 && bursting(cur);
    const { face, accent, bulbY } = scene(s, k);
    const n = s.tiers.length, rad = Math.PI / 180;
    const arc = (a0, a1, R) =>
      `M${f(38 + R * Math.cos(a0 * rad))} ${f(38 + R * Math.sin(a0 * rad))} A${R} ${R} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${f(38 + R * Math.cos(a1 * rad))} ${f(38 + R * Math.sin(a1 * rad))}`;
    let seg = "";
    s.tiers.forEach((x, j) => {
      const a0 = -90 + j * (360 / n) + 5, a1 = -90 + (j + 1) * (360 / n) - 5;
      const lo = j ? s.tiers[j - 1].threshold : 0, p = clamp((s.shown - lo) / (x.threshold - lo || 1));
      const w = bursting(j) ? 6 + 3 * Math.sin(Math.PI * clamp(age / 600)) : 6;
      seg += `<path d="${arc(a0, a1, 29)}" fill="none" stroke="${INK}" stroke-opacity="0.18" stroke-width="6" stroke-linecap="round"/>`;
      if (p > 0.01) seg += `<path d="${arc(a0, a0 + (a1 - a0) * p, 29)}" fill="none" stroke="${accent}" stroke-width="${f(w)}" stroke-linecap="round"/>`;
    });
    let rays = "";
    if (hot) {
      const cols = [PAPER, "#E8B04A", "#F0A8B8"];
      for (let j = 0; j < 10; j++) {
        const pr = clamp((age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    const pop = hot ? (1 + 0.25 * Math.sin(Math.PI * clamp(age / 520))) * 0.5 + 0.5 : 1;
    // "10% off"; free shipping stays bare so the host draws a truck.
    const raw = s.current ? s.current.label : "0%";
    const pct = s.current || s.tiers.some((x) => x.discount) ? /^[\d.]+%/.exec(raw) : null;
    const label = pct ? `${pct[0]} off` : raw;
    return `<span class="dwa-mbadge" style="transform:scale(${pop.toFixed(3)})">
<svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true">${seg}<g transform="translate(0.6 ${f(38 - bulbY * 0.585)}) scale(0.585)">${face}</g>${rays}</svg>
<span class="dwa-mlbl">${esc(label)}</span>
</span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "gn-crayon",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Gaegu:wght@400;700&display=swap",
      base: 34,
      span: 206,
      minGap: 24,
      idleMs: 120,
      render,
      mini,
      pill: (s) => ({ fill: k_mix(s.progress), text: INK }),
    });
  }
  const k_mix = (x) => window.DiscountWidgets.art.k.mix(HEAT, x);

  window.DiscountWidgets.register("gn-crayon", { mount });
})();
