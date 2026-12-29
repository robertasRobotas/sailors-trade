/*
  Renderer: gn-pop-table ("Table widget: pop").
  A hand-drawn price table: one row per tier ("$X ... Y% off").
  Reached rows get a scribbled check and a thin strike-through, the current
  tier's label sits on a wobbly blob and the next one gets a circle that fills up.
  Lines jitter like ink. The closed badge is a red disc with the current
  discount inside a circle that fills up to the next goal.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const T = {
    name: "gn-pop-table",
    fonts: "https://fonts.googleapis.com/css2?family=Gochi+Hand&display=swap",
    font: "'Gochi Hand',system-ui,sans-serif",
    card: "border-radius:26px;background-color:#D7302A;background-image:radial-gradient(rgba(255,230,0,0.2) 1.2px,transparent 1.6px);background-size:7px 7px;background-position:0 0;border:3px solid #1A1060",
    svgFilter: "drop-shadow(2.5px 2.5px 0 #1A1060)",
    ink: "#1A1060",
    paper: "#FFF6E0",
    paperRGB: "255,246,224",
    acc: "#FFE600",
    head: [30, 17],
    text: [17, 18],
    pill: 16,
    note: "background:#FFE600;color:#1A1060;border-radius:4px;transform:rotate(2deg);box-shadow:3px 3px 0 #1A1060",
    foot: [22, 14, 20, 14],
    footAcc: "#2B1BD9",
    jit: 0.9,
    sunTop: ["#FFE600", "#E8402E", "#FFF6E0", "#F0508A"],
    sun: ["#FFE600", "#FFF6E0", "#E8402E"],
    conf: ["#FFE600", "#E8402E", "#FFF6E0", "#F0508A", "#2E8B57", "#4A8CFF"],
    confEdge: "rgba(26,16,96,0.35)",
    miniRays: ["#222222", "#E8B04A", "#F0A8B8"],
    pill2: { fill: "#D7302A", text: "#1A1060" },
  };

  const N = T.name;
  const CSS = `
/* The open card is drawn at 90%; 47px here is the host's 42px badge centre. */
.dwa-${N} .dwa-body{zoom:.9;transform-origin:calc(100% - 47px) calc(100% - 47px)}
.dwa-${N}.dw-left .dwa-body{transform-origin:47px calc(100% - 47px)}
.dwa-${N} .dwa-card{position:relative;box-sizing:border-box;${T.card};box-shadow:0 18px 40px rgba(20,30,90,0.28);color:${T.paper};width:210px;padding:10px 14px 16px;display:flex;flex-direction:column;gap:4px;font-family:${T.font};font-synthesis:none}
.dwa-${N} .dwa-card svg{filter:${T.svgFilter}}
.dwa-${N} .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:20}
.dwa-${N} .dwa-confetti span{position:absolute}
.dwa-${N} .dwa-head{display:flex;align-items:center;gap:8px}
.dwa-${N} .dwa-now{display:flex;align-items:baseline;gap:4px;padding-left:4px;transform-origin:left center;white-space:nowrap}
.dwa-${N} .dwa-big{font-size:${T.head[0]}px;font-weight:700;line-height:1;color:${T.acc}}
.dwa-${N} .dwa-off{font-size:${T.head[1]}px;font-weight:700;line-height:1}
.dwa-${N} .dwa-x{margin-left:auto;width:32px;height:32px;border-radius:16px;display:flex;align-items:center;justify-content:center}
.dwa-${N} .dwa-x:hover{background:rgba(255,255,255,.12)}
.dwa-${N} .dwa-rows{display:flex;flex-direction:column;gap:2px}
.dwa-${N} .dwa-row{position:relative;height:32px;display:flex;align-items:center;gap:8px;padding:0 2px}
.dwa-${N} .dwa-strike{position:absolute;left:28px;top:0;overflow:visible;pointer-events:none}
.dwa-${N} .dwa-pw{position:relative;margin-left:auto;width:62px;height:26px;display:flex;align-items:center;justify-content:center}
.dwa-${N} .dwa-pw>svg{position:absolute;left:-9px;top:-27px;overflow:visible;pointer-events:none}
.dwa-${N} .dwa-note{width:100%;box-sizing:border-box;height:60px;margin-top:6px;padding:6px 8px;${T.note};display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.dwa-${N} .dwa-foot{display:flex;flex-direction:column;align-items:center}
.dwa-${N} .dwa-mbadge{position:relative;width:84px;height:84px;flex:none}
.dwa-${N} .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-${N} .dwa-mlbl{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:${T.font};font-synthesis:none;font-weight:700;line-height:1;white-space:nowrap;color:${T.acc};transform:rotate(-4deg)}
.dwa-${N} .dwa-mpct{text-shadow:1.5px 1.5px 0 ${T.ink}}
.dwa-${N} .dwa-moff{margin-top:-2px;font-size:15px;color:${T.paper};text-shadow:1px 1px 0 ${T.ink}}
/* The badge is round: pull the small x in from the corner to its edge. */
.dwa.dwa-${N} .dw-dismiss{top:-1px;right:-1px}
.dwa.dwa-${N}.dw-left .dw-dismiss{right:auto;left:-1px}
`;

  // The design's drawing kit: ink jitter re-rolls every 120ms.
  function kit(s, k) {
    const { f, clamp, out3 } = k;
    const n = s.tiers.length;
    const calm = !(s.burst && s.burst.age < 1300);
    const seed = Math.floor(s.t / (calm ? 380 : 120)) % 4;
    const jit = (i, j, a) => (k.rnd(i, j, seed) - 0.5) * 2 * a * T.jit;
    const circlePts = (cx, cy, rx, ry, m, amp, j, turns, start) => {
      const pts = [];
      for (let i = 0; i < m; i++) {
        const a = (start || 0) + (i / m) * Math.PI * 2 * (turns || 1), w = 1 + jit(i, j, amp);
        pts.push([cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w]);
      }
      return pts;
    };
    const b = s.burst, age = b ? b.age : 1e9;
    const pa = b ? clamp((age - 260) / 520) : 1;
    const bursting = (i) => !!(b && b.index === i && age < 1300);
    const popOf = (i) => {
      if (!bursting(i)) return 1;
      const p = clamp(age / 520);
      return 1 + 0.4 * Math.sin(Math.PI * p) * (1 - 0.35 * p);
    };
    const sunBurst = (i, scale) => {
      if (!bursting(i)) return "";
      const ps = clamp(age / 700), es = out3(ps), top = i === n - 1;
      const m0 = top ? 14 : 11, R = (top ? 34 : 27) * scale * (0.5 + 0.7 * es), r2 = R * 0.62;
      const sp = [];
      for (let q = 0; q < m0 * 2; q++) {
        const a = (q / (m0 * 2)) * Math.PI * 2 + age * 0.0012, rr = (q % 2 ? r2 : R) * (1 + jit(q, 120, 0.08));
        sp.push(f(Math.cos(a) * rr * 1.15) + " " + f(Math.sin(a) * rr * 0.8));
      }
      const sunOp = ps < 0.15 ? ps / 0.15 : 1 - Math.max(0, ps - 0.45) / 0.55;
      let o = `<path d="M${sp.join(" L")} Z" fill="${T.acc}" fill-opacity="${sunOp.toFixed(3)}"/>`;
      const cols = top ? T.sunTop : T.sun, m = top ? 12 : 9;
      for (let q = 0; q < m; q++) {
        const pr = clamp((age - (q % 3) * 40) / 650), a = (q / m) * Math.PI * 2 + 0.3, d0 = (24 + 18 * out3(pr)) * scale, len = (8 * (1 - pr) + 2) * scale;
        const x0 = Math.cos(a) * d0 * 1.1, y0 = Math.sin(a) * d0 * 0.8, x1 = Math.cos(a) * (d0 + len) * 1.1, y1 = Math.sin(a) * (d0 + len) * 0.8;
        o += `<path d="M${f(x0)} ${f(y0)} Q${f((x0 + x1) / 2 + jit(q, 130, 2))} ${f((y0 + y1) / 2 + jit(q, 131, 2))} ${f(x1)} ${f(y1)}" stroke="${cols[q % cols.length]}" stroke-width="2.6" stroke-linecap="round" fill="none" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(3)}"/>`;
      }
      return o;
    };
    // Circle around the next reward: a faint loop, inked in clockwise from the
    // top as the cart moves from the last goal (or 0) to this one.
    const goalCircle = (i, rx, ry, j) => {
      const lo = i ? s.tiers[i - 1].threshold : 0;
      const p = clamp((s.shown - lo) / (s.tiers[i].threshold - lo || 1));
      const d = k.smooth(circlePts(0, 0, rx, ry, 18, 0.06, j, 1, -Math.PI / 2), true);
      const line = `<path d="${d}" fill="none" stroke="${T.acc}" stroke-linecap="round"`;
      return `${line} stroke-width="1.8" stroke-opacity="${(0.35 * pa).toFixed(3)}"/>` +
        (p > 0.01 ? `${line} stroke-width="2.8" pathLength="100" stroke-dasharray="${f(p * 100)} 200"/>` : "");
    };
    return { f, clamp, out3, n, b, age, pa, jit, circlePts, bursting, popOf, sunBurst, goalCircle };
  }

  // Top-tier confetti spans (relative to the card).
  function confettiAt(s, k, x0a, x0w, y0, cnt) {
    const b = s.burst, age = b ? b.age : 1e9;
    if (!(b && s.top && age < 2600)) return "";
    const r2 = (i, j) => k.rnd(i, j);
    let o = "";
    for (let i = 0; i < cnt; i++) {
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
      o += `<span style="left:${xx.toFixed(1)}px;top:${yy.toFixed(1)}px;width:${w}px;height:${h}px;border-radius:${rad};background:${T.conf[i % T.conf.length]};box-shadow:inset 0 0 0 1px ${T.confEdge};opacity:${op.toFixed(3)};transform:rotate(${rot.toFixed(0)}deg) scaleX(${flip})"></span>`;
    }
    return o;
  }

  function render(s, k) {
    const K = kit(s, k);
    const { f, clamp, out3, b, age, pa, jit, circlePts, bursting, popOf, sunBurst, goalCircle } = K;
    const esc = k.esc;
    const footA = b ? clamp((age - 120) / 480) : 1;
    const P = T.paperRGB;

    let rows = "";
    s.tiers.forEach((x, i) => {
      const isR = x.reached, isN = x.next, isC = x.current, pop = popOf(i), id = i + 1;
      const sp = bursting(i) ? clamp((age - 120) / 380) : 1;
      let strike = "";
      if (isR && sp > 0) {
        const pts = [];
        for (let q = 0; q <= 7; q++) pts.push([(q / 7) * 66 * sp, 17 - q * 0.35 + jit(q, 200 + id, 1)]);
        strike = k.smooth(pts, false);
      }
      const check = isR ? `M${f(3 + jit(1, 210, 0.5))} ${f(10 + jit(2, 210, 0.5))} Q7 14 ${f(8 + jit(3, 210, 0.4))} ${f(16 + jit(4, 210, 0.4))} Q11 8 ${f(18 + jit(5, 210, 0.5))} ${f(2 + jit(6, 210, 0.5))}` : "";
      const ring = isR ? "" : k.smooth(circlePts(10, 10, 7, 7, 9, 0.08, 220 + id), true);
      let ts = `font-size:${T.text[0]}px;font-weight:700;color:rgba(${P},0.72);white-space:nowrap`;
      if (isR) ts = `font-size:${T.text[0]}px;font-weight:700;color:rgba(${P},0.6);white-space:nowrap`;
      if (isN) ts = `font-size:${T.text[1]}px;font-weight:700;color:${T.acc};white-space:nowrap`;
      const pb = `position:relative;font-size:${T.pill}px;font-weight:700;line-height:26px;white-space:nowrap;`;
      let ps = pb + `color:rgba(${P},0.72)`;
      if (isR) ps = pb + `color:${T.paper}`;
      if (isC) ps = pb + `color:${T.ink};transform:scale(${pop.toFixed(3)})`;
      if (isN) ps = pb + `color:${T.acc};opacity:${(0.5 + 0.5 * pa).toFixed(3)}`;
      // The design's labels are "1%".."7%"; longer ones get a wider blob and scribble.
      // Free shipping is a truck here, "10% off + free shipping" just "10% off".
      const percent = x.discount ? `${x.discount}%` : "";
      const wide = 1 + 0.12 * Math.max(0, (percent || "10%").length - 2);
      const blob = isC ? `<path d="${k.smooth(circlePts(0, 0, 27 * pop * wide, 13 * pop, 14, 0.06, 90 + id), true)}" fill="${T.acc}"/>` : "";
      const scrib = isN ? goalCircle(i, 30 * wide, 15, 100 + id) : "";
      rows += `<div class="dwa-row" style="z-index:${bursting(i) ? 6 : 1}">
<svg width="20" height="20" viewBox="0 0 20 20" style="flex:none;overflow:visible"><path d="${ring}" fill="none" stroke="${isN ? T.acc : `rgba(${P},0.6)`}" stroke-width="1.8"/><path d="${check}" fill="none" stroke="${T.acc}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
<span style="${ts}">${esc(s.moneyShort(x.threshold))}</span>
<svg class="dwa-strike" width="110" height="32" viewBox="0 0 110 32"><path d="${strike}" fill="none" stroke="${T.acc}" stroke-width="0.6" stroke-linecap="round"/></svg>
<span class="dwa-pw"><svg width="80" height="80" viewBox="-40 -40 80 80">${sunBurst(i, 1)}${blob}${scrib}</svg><span style="${ps}">${esc(percent ? `${percent} off` : x.label)}</span></span>
</div>`;
    });

    const head = b && age < 520 ? 1 + 0.18 * Math.sin(Math.PI * (age / 520)) : 1;
    const now = `<span class="dwa-big">${esc(s.current ? s.current.label : "0%")}</span><span class="dwa-off">off</span>`;
    const foot = s.next
      ? `<span style="font-size:${T.foot[0]}px;font-weight:700;line-height:1">${esc(s.money(s.remaining))}</span><span style="font-size:${T.foot[1]}px;font-weight:700;line-height:1.1;white-space:nowrap">more for <span style="color:${T.footAcc}">${esc(s.next.label)} off!</span></span>`
      : `<span style="font-size:${T.foot[2]}px;font-weight:700;line-height:1;color:${T.footAcc}">Best unlocked!</span><span style="font-size:${T.foot[3]}px;font-weight:700;line-height:1.1;text-align:center">Add more ${/\d/.test(s.current.label) ? `at ${esc(s.current.label)}\u00a0off` : "with free\u00a0shipping"}.</span>`;

    return `<div class="dwa-card">
<div class="dwa-confetti">${confettiAt(s, k, 20, 210, 30, 64)}</div>
<div class="dwa-head">
  <div class="dwa-now" style="transform:scale(${head.toFixed(3)})">${now}</div>
  <span class="dwa-x" data-dwa-close><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="${T.paper}" stroke-width="2.4" stroke-linecap="round"><path d="M2.5 2.2 C5 5.2 8 8.4 11.6 11.8 M11.4 2.6 C8.6 5.4 5.6 8.6 2.4 11.4"/></svg></span>
</div>
<div class="dwa-rows">${rows}</div>
<div class="dwa-note"><div class="dwa-foot" style="opacity:${footA.toFixed(3)};transform:translateY(${(6 * (1 - out3(footA))).toFixed(1)}px)">${foot}</div></div>
</div>`;
  }

  // Closed badge: a wobbly red disc with the current discount inside the open
  // card's goal circle; rays on a new tier.
  function mini(s, k) {
    const K = kit(s, k);
    const { f, clamp, out3, age, n, circlePts } = K;
    const cur = s.index, b = s.burst;
    const bursting = (i) => !!(b && b.index === i && age < 1400);
    const hot = cur >= 0 && bursting(cur);
    const pop = hot ? (1 + 0.25 * Math.sin(Math.PI * clamp(age / 520))) * 0.5 + 0.5 : 1;
    // Same circle as in the open card: how far the cart is to the next goal.
    const i = s.next ? cur + 1 : n - 1, lo = i ? s.tiers[i - 1].threshold : 0;
    const p = s.next ? clamp((s.shown - lo) / (s.tiers[i].threshold - lo || 1)) : 1;
    const w = hot ? 4.5 + 2 * Math.sin(Math.PI * clamp(age / 600)) : 4.5;
    const loop = `<path d="${k.smooth(circlePts(38, 38, 28.5, 28.5, 20, 0.02, 71, 1, -Math.PI / 2), true)}" fill="none" stroke-linecap="round"`;
    const ring = `${loop} stroke="${T.paper}" stroke-opacity="0.28" stroke-width="4.5"/>` +
      (p > 0.01 ? `${loop} stroke="${T.acc}" stroke-width="${f(w)}" pathLength="100" stroke-dasharray="${f(p * 100)} 200"/>` : "");
    let rays = "";
    if (hot) {
      for (let j = 0; j < 10; j++) {
        const pr = clamp((age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${T.miniRays[j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    // "5%" over "off"; free shipping stays bare so the host draws a truck.
    const raw = s.current ? s.current.label : "0%";
    const pct = s.current || s.tiers.some((x) => x.discount) ? /^[\d.]+%/.exec(raw) : null;
    const size = pct && pct[0].length > 3 ? 20 : 27;
    const label = `<span class="dwa-mpct" style="font-size:${size}px">${k.esc(pct ? pct[0] : raw)}</span>` +
      (pct ? '<span class="dwa-moff">off</span>' : "");
    return `<span class="dwa-mbadge" style="transform:scale(${pop.toFixed(3)})">
<svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true"><path d="${k.smooth(circlePts(38, 38, 35, 35, 20, 0.02, 61), true)}" fill="${T.pill2.fill}" stroke="${T.ink}" stroke-width="3" stroke-linejoin="round"/>${ring}${rays}</svg>
<span class="dwa-mlbl">${label}</span>
</span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: N,
      css: CSS,
      fonts: T.fonts,
      base: 0,
      span: 100,
      minGap: 1,
      // Ink lines re-jitter every 120ms.
      idleMs: 120,
      render,
      mini,
      pill: () => ({ fill: T.pill2.fill, text: T.pill2.text }),
    });
  }

  window.DiscountWidgets.register(N, { mount });
})();
