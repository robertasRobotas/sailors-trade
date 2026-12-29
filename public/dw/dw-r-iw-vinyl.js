/*
  Renderer: iw-vinyl ("Vinyl record" icon widget).
  A black record with an orange label spins under a tonearm; the needle moves
  one groove towards the centre per tier, onto the label for the last one, and the record spins faster as the
  cart grows. Reached grooves turn cream, the next one is a pulsing dashed
  orange ring. Tier labels sit in a row under the record; the current one is an
  orange pill.
  The mini badge is the same record and tonearm, scaled down.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#23243A";
  const BLK = "#141414";
  const ACC = "#E8541F";
  const BG = "#FBF4E4";
  const CRM = "#F3EAD6";
  // Groove radii: first tier at R0 - gap, top tier at R1. The needle rests at REST
  // and ends at END, on the orange label (the arm reaches no further than 21).
  const REST = 86, R0 = 78, R1 = 36, END = 22;
  const FR = "'Fraunces',Georgia,serif";

  const CSS = `
.dwa-iw-vinyl .dwa-card{position:relative;box-sizing:border-box;width:240px;padding:12px 14px 12px;display:flex;flex-direction:column;gap:4px;border-radius:24px;box-shadow:0 2px 0 rgba(75,69,53,.06),0 22px 44px rgba(75,69,53,.16);color:${INK};font-family:'DM Sans',system-ui,sans-serif}
.dwa-iw-vinyl .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-iw-vinyl .dwa-confetti span{position:absolute}
.dwa-iw-vinyl .dwa-head{position:relative;z-index:2;display:flex;align-items:flex-start;justify-content:space-between;padding:2px 2px 0}
.dwa-iw-vinyl .dwa-now{font-family:${FR};font-weight:700;font-size:30px;line-height:1.08;transform-origin:left center;white-space:nowrap}
.dwa-iw-vinyl .dwa-sub{margin-top:3px;font-size:10px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;opacity:.75;white-space:nowrap}
.dwa-iw-vinyl .dwa-x{width:26px;height:26px;margin:-2px -2px 0 0;display:flex;align-items:center;justify-content:center;flex:none}
.dwa-iw-vinyl .dwa-x:hover{opacity:.7}
.dwa-iw-vinyl .dwa-stage{position:relative;width:212px;height:206px}
.dwa-iw-vinyl .dwa-stage>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-iw-vinyl .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center;padding:0 2px}
.dwa-iw-vinyl .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-iw-vinyl .dwa-mconf{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none}
.dwa-iw-vinyl .dwa-mconf span{position:absolute}
.dwa-iw-vinyl .dwa-now.is-zero{font-size:18.6px}
/* Background off: the land is cut to the drawing's own box, not the card. */
[data-dw-root][data-nobg] .dwa-iw-vinyl .dwa-land{clip-path:url(#dwa-iw-vinyl-land)}
/* Text on the painted card; without it, dark. */
.dwa-iw-vinyl .dwa-foot :is(b,.dwa-max){color:#96300A}
[data-dw-root][data-nobg] .dwa-iw-vinyl :is(.dwa-card,.dwa-lbl:not(.is-cur),.dwa-foot){color:${INK}}
[data-dw-root][data-nobg] .dwa-iw-vinyl .dwa-foot :is(b,.dwa-max){color:${ACC}}
.dwa-iw-vinyl .dwa-lbl{position:absolute;top:180px;min-width:30px;padding:0 3px;box-sizing:border-box;text-align:center;white-space:nowrap;font-family:${FR};font-weight:700;font-size:12px;line-height:18px;border-radius:9px;transform-origin:center}
.dwa-iw-vinyl .dwa-lbl.is-sm{font-size:10px;min-width:22px;padding:0 2px}
.dwa-iw-vinyl .dwa-lbl.is-cur{color:${BG};background:${ACC}}
.dwa-iw-vinyl .dwa-big{font-family:${FR};font-weight:700;font-size:19px;line-height:1.05;font-variant-numeric:tabular-nums}
.dwa-iw-vinyl .dwa-max{font-family:${FR};font-weight:700;font-size:16px;line-height:1.1}
.dwa-iw-vinyl .dwa-mbadge{position:relative;width:84px;height:84px;flex:none}
.dwa-iw-vinyl .dwa-mlbl{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:${ACC};color:${BG};text-align:center;white-space:nowrap;font-family:${FR};font-weight:700;font-size:13px;line-height:15px;box-shadow:0 0 0 2px ${BG}}
`;

  // The scene is painted to the card's edges and 22px past them, in stage units; it
  // hangs from the card's bottom edge. .dwa-bg parts go when the background is off.
  const layer = (art) => `<svg class="dwa-fill" viewBox="-36 -136 284 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${art}</svg>`;

  // Falling confetti spans for a top-tier burst.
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
      const cw = 5 + Math.round(r2(i, 7) * 4), ch = i % 3 === 0 ? cw : cw + 3;
      const rad = [8, 10, 11, 12].map((j) => Math.round(1 + r2(i, j) * 4) + "px").join(" ");
      o += `<span style="left:${xx.toFixed(1)}px;top:${yy.toFixed(1)}px;width:${cw}px;height:${ch}px;border-radius:${rad};background:${cols[i % cols.length]};box-shadow:inset 0 0 0 1px rgba(27,27,58,.35);opacity:${op.toFixed(3)};transform:rotate(${rot.toFixed(0)}deg) scaleX(${flip})"></span>`;
    }
    return o;
  }

  // The needle's distance from the centre: from the rim, groove by groove, onto
  // the label, eased (smoothstep) between tiers.
  function needleRadius(s) {
    const n = s.tiers.length;
    let a0 = 0, r0 = REST;
    for (let i = 0; i < n; i++) {
      const a1 = s.tiers[i].threshold, r1 = i === n - 1 ? END : R0 - s.tiers[i].y;
      if (s.shown < a1) {
        const c = Math.max(0, Math.min(1, (s.shown - a0) / (a1 - a0 || 1)));
        return r0 + (r1 - r0) * c * c * (3 - 2 * c);
      }
      a0 = a1;
      r0 = r1;
    }
    return r0;
  }

  // The record spins faster as the cart grows, so the angle is accumulated.
  let spin = 0, lastT = 0;

  // Record, grooves, label and tonearm (design coordinates, centre 92,88).
  function record(s, k) {
    const { f } = k;
    const t = s.t, n = s.tiers.length;
    const qPu = 0.5 + 0.5 * Math.sin(t * 0.004);
    const rn = needleRadius(s);
    const p = (REST - rn) / (REST - END);
    if (t > lastT) { spin = (spin + Math.min(200, t - lastT) * (0.05 + 0.1 * p)) % 360; lastT = t; }
    const Px = 192, Py = 20, Cx = 92, Cy = 88, L = 100, d = Math.hypot(Cx - Px, Cy - Py);
    const a = (d * d + L * L - rn * rn) / (2 * d), h = Math.sqrt(Math.max(0, L * L - a * a));
    const bx = Px + (a * (Cx - Px)) / d, by = Py + (a * (Cy - Py)) / d;
    const n1 = [bx - (h * (Cy - Py)) / d, by + (h * (Cx - Px)) / d], n2 = [bx + (h * (Cy - Py)) / d, by - (h * (Cx - Px)) / d];
    const nd = n1[1] > n2[1] ? n1 : n2, ang = Math.atan2(nd[1] - Py, nd[0] - Px);
    const pt = (deg, r) => f(92 + Math.cos((deg * Math.PI) / 180) * r) + " " + f(88 + Math.sin((deg * Math.PI) / 180) * r);
    const ndS = f(nd[0]) + " " + f(nd[1]);
    let grooves = "";
    for (let i = 0; i < n; i++) {
      const x = s.tiers[i];
      grooves += `<circle cx="92" cy="88" r="${f(R0 - x.y)}" fill="none" stroke="${x.reached ? CRM : x.next ? ACC : "#55504A"}" stroke-width="${x.reached || x.next ? 1.7 : 1}"${x.next ? ' stroke-dasharray="4 3"' : ""} opacity="${x.reached ? 0.95 : x.next ? (0.6 + 0.4 * qPu).toFixed(2) : 0.9}"/>`;
    }
    return `<circle cx="92" cy="88" r="80" fill="${BLK}"/>
<path d="M92 88 L${pt(-62, 80)} A80 80 0 0 1 ${pt(-38, 80)} Z M92 88 L${pt(118, 80)} A80 80 0 0 1 ${pt(142, 80)} Z" fill="#FFFFFF" opacity="0.07"/>
${grooves}
<g transform="rotate(${f(spin)} 92 88)"><circle cx="92" cy="88" r="27" fill="${ACC}"/><g transform="translate(92 88) scale(0.95)"><ellipse cx="-6.5" cy="-6" rx="3.9" ry="4.3" fill="none" stroke="${CRM}" stroke-width="3.2"/><ellipse cx="6.5" cy="6.2" rx="3.9" ry="4.3" fill="none" stroke="${CRM}" stroke-width="3.2"/><path d="M8 -10.5 Q1 0 -8 10.5" fill="none" stroke="${CRM}" stroke-width="3.4" stroke-linecap="round"/></g><circle cx="92" cy="66" r="1.8" fill="${CRM}"/></g>
<circle cx="92" cy="88" r="2.4" fill="${BLK}"/>
<path d="M${f(Px - Math.cos(ang) * 16)} ${f(Py - Math.sin(ang) * 16)} L192 20 L${ndS}" fill="none" stroke="${BLK}" stroke-width="8" stroke-linecap="round"/>
<path d="M192 20 L${ndS}" fill="none" stroke="${CRM}" stroke-width="4.4" stroke-linecap="round"/>
<g transform="translate(${ndS}) rotate(${f((ang * 180) / Math.PI - 90)})"><rect x="-7" y="-10" width="14" height="20" rx="3" fill="${CRM}" stroke="${BLK}" stroke-width="2"/><path d="M-7 3 H7" stroke="${BLK}" stroke-width="1.6"/></g>
<circle cx="192" cy="20" r="10" fill="${BLK}"/><circle cx="192" cy="20" r="4" fill="${CRM}"/>`;
  }

  // Rings of warm colour around the record, out to the card's edges.
  const SCENE = layer(`<g class="dwa-bg"><rect x="-40" y="-190" width="292" height="500" fill="#EFB765"/><circle cx="92" cy="88" r="152" fill="#F3C67F"/><circle cx="92" cy="88" r="124" fill="#F6D499"/><circle cx="92" cy="88" r="98" fill="#F9E2B6"/></g>`);

  const popOf = (s, k, i) => {
    const b = s.burst;
    if (b && b.index === i && b.age < 1300) { const p = k.clamp(b.age / 520); return 1 + 0.4 * Math.sin(Math.PI * p) * (1 - 0.35 * p); }
    return 1;
  };
  const headScale = (s) => (s.burst && s.burst.age < 520 ? 1 + 0.18 * Math.sin(Math.PI * (s.burst.age / 520)) : 1).toFixed(3);

  function render(s, k) {
    const { f, clamp, out3, esc } = k;
    const b = s.burst, age = b ? b.age : 1e9;
    const pa = b ? clamp((age - 260) / 520) : 1;
    const footA = b ? clamp((age - 120) / 480) : 1;
    const n = s.tiers.length;

    let rays = "", labels = "";
    const sm = n > 5 ? " is-sm" : "";
    s.tiers.forEach((x, i) => {
      if (b && b.index === i && age < 1300) {
        const cols = [ACC, "#FFC93C", INK];
        for (let j = 0; j < 8; j++) {
          const pr = clamp((age - (j % 2) * 40) / 560), a = (j / 8) * Math.PI * 2 + 0.3, d0 = 14 + 12 * out3(pr), L = 6 * (1 - pr) + 1.5;
          rays += `<path d="M${f(106 + Math.cos(a) * d0)} ${f(84 + Math.sin(a) * d0)} L${f(106 + Math.cos(a) * (d0 + L))} ${f(84 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" fill="none" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(3)}"/>`;
        }
      }
      // Labels spread evenly over the design's row (x 22..190).
      const lx = n === 1 ? 106 : 22 + (i * (n > 5 ? 164 : 168)) / (n - 1);
      const op = x.reached ? "" : `;opacity:${x.next ? (0.75 + 0.25 * pa).toFixed(2) : 0.72}`;
      labels += `<span class="dwa-lbl${sm}${x.current ? " is-cur" : ""}" style="left:${f(lx)}px;transform:translateX(-50%) scale(${popOf(s, k, i).toFixed(3)})${op}">${esc(x.label)}</span>`;
    });

    const headText = s.current ? `${s.current.label} off` : `Unlock ${s.tiers[0].label} off`;
    const foot = s.next
      ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span style="font-size:11px;line-height:1.4">next track at <b>${esc(s.next.label)}</b></span>`
      : `<span class="dwa-max">Last track! Best price</span><span style="font-size:10px;line-height:1.5">best price unlocked</span>`;

    return `<div class="dwa-card dwa-clear">${SCENE}
<div class="dwa-confetti">${confettiAt(s, k, 10, 224, 60, 55, [ACC, "#FFC93C", INK, "#7FC8F8", "#F0508A"])}</div>
<div class="dwa-head">
  <div style="display:flex;flex-direction:column"><span class="dwa-now${s.current ? "" : " is-zero"}" style="transform:scale(${headScale(s)})">${esc(headText)}</span><span class="dwa-sub">Next track per tier</span></div>
  <span class="dwa-x" data-dwa-close><svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5"/></svg></span>
</div>
<div class="dwa-stage">
  <svg width="212" height="206" viewBox="0 0 212 206" aria-hidden="true">
    ${record(s, k)}
    ${rays}
  </svg>
  ${labels}
</div>
<div class="dwa-foot" style="opacity:${footA.toFixed(3)};transform:translateY(${(6 * (1 - out3(footA))).toFixed(1)}px)">${foot}</div>
</div>`;
  }

  // Closed state: the same record and tonearm, scaled down, current label under it.
  function mini(s, k) {
    const { f, clamp, out3, esc } = k;
    const b = s.burst, age = b ? b.age : 1e9;
    const bursting = !!(b && s.current && b.index === s.index && age < 1300);
    let rays = "";
    if (bursting) {
      const cols = [ACC, "#E8B04A", "#F0A8B8"];
      for (let j = 0; j < 10; j++) {
        const pr = clamp((age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    const pop = bursting ? popOf(s, k, s.index) * 0.5 + 0.5 : 1;
    return `<span class="dwa-mbadge" style="transform:scale(${pop.toFixed(3)})">
<svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true">
  <g transform="translate(38 34) scale(0.37) translate(-106 -88)">${record(s, k)}</g>
  ${rays}
</svg>
<span class="dwa-mconf">${confettiAt(s, k, 14, 48, 20, 26, [ACC, "#E8B04A", "#F0A8B8", "#7FB3C8"])}</span>
<span class="dwa-mlbl" style="transform:translateX(-50%) scale(${headScale(s)})">${esc(s.current ? s.current.label : "0%")} off</span>
</span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "iw-vinyl",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=DM+Sans:wght@500;700&display=swap",
      base: 0,
      span: R0 - R1,
      minGap: 6,
      idleMs: 120,
      render,
      mini,
      pill: () => ({ fill: ACC, text: INK }),
    });
  }

  window.DiscountWidgets.register("iw-vinyl", { mount });
})();
