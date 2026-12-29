/*
  Renderer: cl-thermo ("Zipper thermometer" theme of the Fashion widget).
  One black zipper on a pale jacket painted to the card edges. The slider climbs with the cart:
  teeth below it are locked, teeth and tapes above it splay open, and the
  pull tab sways (and swings hard on the top tier). Tier ticks sit beside the
  zipper, with a dashed guide and a yellow pill on the next one. Closed, the
  same zipper, squeezed, becomes the badge.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#1A1A1A";
  const ACC = "#F7C948";
  const PANEL = "#ECEAE1";
  const CX = 92, Y0 = 188, Y1 = 40; // zipper track: x, slider y at $0 and at the top tier

  const CSS = `
.dwa-cl-thermo .dwa-card{position:relative;box-sizing:border-box;width:236px;padding:14px 16px 12px;border-radius:24px;box-shadow:0 18px 40px rgba(30,30,30,.28);color:${INK};display:flex;flex-direction:column;gap:6px;overflow:visible;font-family:'Work Sans',system-ui,sans-serif}
.dwa-cl-thermo .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-cl-thermo .dwa-head{display:flex;align-items:flex-start;justify-content:space-between;position:relative;z-index:2}
.dwa-cl-thermo .dwa-head>div{display:flex;flex-direction:column;gap:2px}
.dwa-cl-thermo .dwa-now{font-family:'Fraunces',Georgia,serif;font-style:italic;font-weight:700;font-size:26px;line-height:.95;transform-origin:left center;white-space:nowrap}
.dwa-cl-thermo .dwa-x{width:28px;height:28px;margin:-4px -6px 0 0;display:flex;align-items:center;justify-content:center;flex:none}
.dwa-cl-thermo .dwa-x:hover{opacity:.7}
.dwa-cl-thermo .dwa-stage{position:relative;width:208px;height:224px;margin:0 -2px}
.dwa-cl-thermo .dwa-next{position:absolute;left:166px;min-width:30px;height:16px;padding:0 5px;box-sizing:border-box;border-radius:8px;text-align:center;white-space:nowrap;font-size:10.5px;line-height:16px;font-weight:700;color:${INK};background:${ACC}}
.dwa-cl-thermo .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center}
.dwa-cl-thermo .dwa-big{font-family:'Fraunces',Georgia,serif;font-style:italic;font-weight:700;font-size:20px;line-height:1;font-variant-numeric:tabular-nums}
.dwa-cl-thermo .dwa-max{font-family:'Fraunces',Georgia,serif;font-style:italic;font-weight:700;font-size:17px;line-height:1.05;color:${INK}}
.dwa-cl-thermo .dwa-mini{color:#1F2A18;font-family:'Work Sans',system-ui,sans-serif}
.dwa-cl-thermo .dwa-mbadge{position:relative;width:84px;height:84px;flex:none}
.dwa-cl-thermo .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-cl-thermo .dwa-mlbl{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:${ACC};color:${INK};text-align:center;white-space:nowrap;font-family:'Fraunces',Georgia,serif;font-style:italic;font-weight:700;font-size:13px;line-height:15px;transform:translateX(-50%);box-shadow:0 0 0 2px #FBF5E6}
`;

  // The scene is painted to the card's edges and 22px past them, in stage units; it
  // hangs from the card's bottom edge. .dwa-bg parts go when the background is off.
  const layer = (art) => `<svg class="dwa-fill" viewBox="-36 -116 280 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${art}</svg>`;
  // A jacket: woven cloth all over, a stitched collar behind the discount and a hem
  // behind the last lines. The zipper runs between the two.
  const CLOTH = `<defs><clipPath id="dwa-cl-thermo-run"><rect x="-40" y="0" width="292" height="224"/></clipPath><pattern id="dwaZipWeave" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 1 H4 M1 0 V4" stroke="#CFCBBB" stroke-opacity=".4" stroke-width=".7"/></pattern></defs>
<g class="dwa-bg"><rect x="-40" y="-190" width="292" height="500" fill="${PANEL}"/><rect x="-40" y="-190" width="292" height="500" fill="url(#dwaZipWeave)"/></g>`;
  const TRIM = `<g class="dwa-bg"><path d="M-40 -190 H252 V0 H-40 Z" fill="#F7F5EE"/><path d="M-40 0 H252" stroke="#C4C0B2" stroke-width="1.200"/><path d="M-40 -4 H252" stroke="#B5B1A3" stroke-width="1" stroke-dasharray="4 3"/>
<path d="M-40 226 H252 V310 H-40 Z" fill="#F7F5EE"/><path d="M-40 226 H252" stroke="#C4C0B2" stroke-width="1.200"/><path d="M-40 230 H252" stroke="#B5B1A3" stroke-width="1" stroke-dasharray="4 3"/></g>`;

  // The top-tier moment: the only one-off animation in this design.
  function finale(s, k) {
    const b = s.burst, age = b ? b.age : 1e9;
    const isFinal = !!(b && b.index === s.tiers.length - 1 && age < 1400);
    const pop = isFinal ? 1 + 0.1 * Math.sin(Math.PI * k.clamp(age / 560)) : 1;
    return { b, age, isFinal, pop };
  }

  // The zipper (tapes, teeth, stop, slider) in stage units (208 x 224).
  // `between` is drawn under the slider; `edge` is the slider's outline colour.
  function zipper(s, k, edge, between) {
    const { f, clamp } = k, t = s.t;
    const { age, isFinal, pop } = finale(s, k);
    const ys = Y0 - s.y(s.shown), open = ys - 13;
    const dx = (y) => (y >= open ? 0 : 40 * (1 - Math.exp(-(open - y) / 34)));
    const ang = (y) => (y >= open ? 0 : (Math.atan((40 / 34) * Math.exp(-(open - y) / 34)) * 180) / Math.PI);
    const tooth = (tf) => `<rect x="-5.2" y="-1.9" width="10.4" height="3.8" rx="1.5" fill="${INK}" transform="${tf}"/>`;
    let teeth = "";
    for (let i = 0; i < 34; i++) {
      const y = 203 - i * 6;
      if (y > ys - 14 && y < ys + 12) continue;
      if (y >= open) {
        teeth += tooth("translate(" + f(CX - 2.6) + " " + f(y) + ")") + tooth("translate(" + f(CX + 2.6) + " " + f(y - 3) + ")");
      } else {
        const d = dx(y), a = ang(y), wob = Math.sin(t * 0.002 + i * 0.5) * 0.5 * Math.min(1, (open - y) / 30);
        teeth += tooth("translate(" + f(CX - 4 - d + wob) + " " + f(y) + ") rotate(" + f(a) + ")") + tooth("translate(" + f(CX + 4 + d - wob) + " " + f(y - 3) + ") rotate(" + f(-a) + ")");
      }
    }
    const tape = (sgn) => {
      let d = "M" + f(CX + sgn * 7) + " 214 L" + f(CX + sgn * 7) + " " + f(open);
      for (let y = open - 4; y > -12; y -= 6) d += " L" + f(CX + sgn * (7 + dx(y) + 2)) + " " + f(y);
      return d;
    };
    const tapeL = tape(-1), tapeR = tape(1);
    const sway = Math.sin(t * 0.0022) * 5 + (isFinal ? Math.sin(age * 0.02) * 26 * (1 - clamp(age / 1400)) : 0);
    return `<path d="${tapeL}" fill="none" stroke="#D9D6CA" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
<path d="${tapeR}" fill="none" stroke="#D9D6CA" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
<path d="${tapeL}" fill="none" stroke="#C4C0B2" stroke-width="0.8" stroke-dasharray="2.4 2.4" transform="translate(-4.6 0)"/>
<path d="${tapeR}" fill="none" stroke="#C4C0B2" stroke-width="0.8" stroke-dasharray="2.4 2.4" transform="translate(4.6 0)"/>
${teeth}
<rect x="82" y="206" width="20" height="11" rx="2.5" fill="${INK}"/>
${between || ""}
<g transform="translate(${CX} ${f(ys)}) scale(${pop.toFixed(4)})">
<g transform="rotate(${f(sway)} 0 3)">
<path d="M-4 3 L4 3 L7.4 28 Q7.6 39 0 39 Q-7.6 39 -7.4 28 Z" fill="${INK}" stroke="${edge}" stroke-width="1.4"/>
<ellipse cx="0" cy="30.5" rx="3.6" ry="4.2" fill="${edge}"/>
</g>
<path d="M-12 -11 Q-13 -16 -7.5 -16 L7.5 -16 Q13 -16 12 -11 L8 8 Q7 13 0 13 Q-7 13 -8 8 Z" fill="${INK}" stroke="${edge}" stroke-width="1.4"/>
<path d="M0 -16 L0 -9" fill="none" stroke="${edge}" stroke-width="2.2"/>
<rect x="-2.6" y="-8" width="5.2" height="14" rx="2.6" fill="none" stroke="${edge}" stroke-width="1.5"/>
</g>`;
  }

  // Top-tier confetti: n pieces launched from x0a..x0a+x0w at y0.
  function confettiAt(s, k, x0a, x0w, y0, n, cols) {
    const b = s.burst, age = b ? b.age : 1e9;
    if (!(b && b.index === s.tiers.length - 1 && age < 2600)) return "";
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
      o += `<span style="position:absolute;left:${xx.toFixed(1)}px;top:${yy.toFixed(1)}px;width:${w}px;height:${h}px;border-radius:${rad};background:${cols[i % cols.length]};box-shadow:inset 0 0 0 1px rgba(26,26,26,.5);opacity:${op.toFixed(3)};transform:rotate(${rot.toFixed(0)}deg) scaleX(${flip})"></span>`;
    }
    return o;
  }

  function render(s, k) {
    const { f, clamp, out3, esc } = k;
    const { b, age, isFinal } = finale(s, k);
    const footA = b ? clamp((age - 120) / 480) : 1;
    const sy = (v) => Y0 - s.y(v);

    let marks = "";
    s.tiers.forEach((x) => {
      const ty = sy(x.threshold);
      marks += `<path d="M${x.next ? 150 : 154} ${f(ty)} L162 ${f(ty)}" fill="none" stroke="${x.reached || x.next ? INK : "#98937F"}" stroke-width="${x.reached ? 2.6 : x.next ? 1.8 : 1.3}" stroke-linecap="round"/>`;
    });
    if (s.next) {
      const ny = f(sy(s.next.threshold));
      marks += `<path d="M108 ${ny} L147 ${ny}" fill="none" stroke="${INK}" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="2 3"/>`;
    }
    const nextPill = s.next ? `<span class="dwa-next" style="top:${f(sy(s.next.threshold) - 8)}px">${esc(s.next.label)}</span>` : "";

    const head = isFinal ? 1 + 0.15 * Math.sin(Math.PI * clamp(age / 560)) : 1;
    const foot = s.next
      ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span style="font-size:12px;line-height:1.4">to zip up to <b style="color:${INK};background:${ACC};padding:0 4px;border-radius:4px">${esc(s.next.label)} off</b></span>`
      : `<span class="dwa-max">All zipped up. Maxed out</span><span style="font-size:11px;line-height:1.5">best price unlocked</span>`;

    return `<div class="dwa-card dwa-clear">${layer(`${CLOTH}<g clip-path="url(#dwa-cl-thermo-run)">${zipper(s, k, PANEL, marks)}</g>${TRIM}`)}
<div class="dwa-confetti">${confettiAt(s, k, 10, 216, 90, 60, [INK, ACC, PANEL, INK, ACC, "#FBF5E6"])}</div>
<div class="dwa-head">
  <div><span class="dwa-now" style="transform:scale(${head.toFixed(3)})">${esc(s.current ? s.current.label : "0%")} off</span></div>
  <span class="dwa-x" data-dwa-close><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#1F2A18" stroke-width="2" stroke-linecap="round"><path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5"/></svg></span>
</div>
<div class="dwa-stage">
  ${nextPill}
</div>
<div class="dwa-foot" style="opacity:${footA.toFixed(3)};transform:translateY(${(6 * (1 - out3(footA))).toFixed(1)}px)">${foot}</div>
</div>`;
  }

  // Closed state (no chip): the same zipper squeezed into the badge, with
  // rays on the top tier. The host wraps it in the dwa-mini button.
  function mini(s, k) {
    const { f, clamp, out3, esc } = k;
    const { age, isFinal } = finale(s, k);
    let rays = "";
    if (isFinal) {
      const cols = [INK, "#E8B04A", "#F0A8B8"];
      for (let j = 0; j < 10; j++) {
        const pr = clamp((age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    return `<span class="dwa-mbadge"><svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true"><g transform="translate(-4 -3) scale(0.5 0.34)">${zipper(s, k, "#FFFFFF")}</g></svg><svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true" style="pointer-events:none">${rays}</svg><span class="dwa-mlbl">${esc(s.current ? s.current.label : "0%")} off</span></span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "cl-thermo",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&family=Work+Sans:wght@400;600&display=swap",
      base: 0,
      span: Y0 - Y1,
      minGap: (Y0 - Y1) / 7,
      // The pull tab sways and the open teeth wobble continuously.
      idleMs: 120,
      render,
      mini,
      pill: () => ({ fill: ACC, text: INK }),
    });
  }

  window.DiscountWidgets.register("cl-thermo", { mount });
})();
