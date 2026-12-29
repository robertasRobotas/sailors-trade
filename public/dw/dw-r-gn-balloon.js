/*
  Renderer: gn-balloon ("Hot air balloon" widget).
  A painted hot air balloon inflates and climbs an arched sky as the cart
  grows; hills, meadow and clouds sink away below (parallax), birds show up
  high in the sky and an altitude scale on the right marks the tiers, with
  the next tier labelled. The top tier pops the balloon with confetti.
  The closed badge is a small balloon over a meadow with the current label.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#1F2A18";
  const PAPER = "#FBF5E6";
  const RED = "#D9452E";
  const SERIF = "'Fraunces',Georgia,serif";
  const AX = 84, GROUND = 186, TOPY = 98, SPAN = GROUND - TOPY;

  const CSS = `
.dwa-gn-balloon .dwa-card{position:relative;box-sizing:border-box;width:236px;padding:14px 16px 12px;border-radius:24px;box-shadow:0 18px 40px rgba(60,45,15,.28);color:${INK};display:flex;flex-direction:column;gap:6px;overflow:visible;font-family:'Work Sans',system-ui,sans-serif}
.dwa-gn-balloon .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-gn-balloon .dwa-confetti span{position:absolute}
.dwa-gn-balloon .dwa-head{display:flex;align-items:flex-start;justify-content:space-between;position:relative;z-index:2}
.dwa-gn-balloon .dwa-now{font-family:${SERIF};font-style:italic;font-weight:700;font-size:26px;line-height:.95;transform-origin:left center;white-space:nowrap}
.dwa-gn-balloon .dwa-x{width:28px;height:28px;margin:-4px -6px 0 0;display:flex;align-items:center;justify-content:center}
.dwa-gn-balloon .dwa-x:hover{opacity:.7}
.dwa-gn-balloon .dwa-stage{position:relative;width:208px;height:204px;margin:0 -2px}
/* Background off: the land is cut to the drawing's own box, not the card. */
[data-dw-root][data-nobg] .dwa-gn-balloon .dwa-land{clip-path:url(#dwa-gn-balloon-land)}
.dwa-gn-balloon .dwa-next{position:absolute;left:178px;min-width:28px;height:16px;padding:0 4px;box-sizing:border-box;border-radius:8px;text-align:center;font-size:10px;line-height:16px;font-weight:700;color:${INK};background:#F7D774;box-shadow:0 1px 0 rgba(120,80,10,.25);white-space:nowrap}
.dwa-gn-balloon .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center}
.dwa-gn-balloon .dwa-big{font-family:${SERIF};font-style:italic;font-weight:700;font-size:20px;line-height:1;white-space:nowrap}
.dwa-gn-balloon .dwa-mbadge{position:relative;width:84px;height:84px;flex:none;color:${INK}}
.dwa-gn-balloon .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-gn-balloon .dwa-mlbl{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:#C73E28;color:#FFFFFF;text-align:center;font-family:${SERIF};font-style:italic;font-weight:700;font-size:13px;line-height:15px;transform:translateX(-50%);box-shadow:0 0 0 2px ${PAPER};white-space:nowrap}
`;

  const r2 = (i, j) => {
    const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
    return v - Math.floor(v);
  };

  // Top-tier confetti: n pieces launched from x0a..x0a+x0w at y0.
  function confettiAt(s, x0a, x0w, y0, n, cols) {
    const b = s.burst, age = b ? b.age : 1e9;
    if (!(b && s.top && age < 2600)) return "";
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

  // Balloon art, built once. Local coords: envelope centre at 0,0, mouth at
  // y 36, basket bottom at y 57.
  const BAL = (function () {
    const W = (y) => (y < -1 ? 28 * Math.sqrt(Math.max(0, 1 - Math.pow((y + 1) / 27, 2))) : 7 + 21 * Math.cos((((y + 1) / 37) * Math.PI) / 2));
    const YS = [];
    for (let y = -28; y <= 36; y += 4) YS.push(y);
    const g1 = (v) => v.toFixed(1), pth = (pts) => pts.map((p) => g1(p[0]) + " " + g1(p[1])).join(" L");
    const edge = (q) => YS.map((y) => [q * W(y), y]);
    const strip = (k0, k1) => "M" + pth(edge(k0)) + " L" + pth(edge(k1).reverse()) + " Z";
    const KS = [-1, -0.809, -0.309, 0.309, 0.809, 1], GC = [RED, "#FBEFD8", "#E2533A", "#FBEFD8", "#C93D28"];
    const KK = [];
    for (let q = -1; q <= 1.001; q += 0.125) KK.push(q);
    const row = (y0, sag) => KK.map((q) => { const y = y0 + sag * (1 - q * q); return [q * W(y), y]; });
    const band = (y0, y1, sag, c) => ({ d: "M" + pth(row(y0, sag)) + " L" + pth(row(y1, sag).reverse()) + " Z", c });
    const sc = [];
    for (let i = 0; i < 5; i++) {
      const x0 = KS[i] * W(9), x1 = KS[i + 1] * W(9), mx = (x0 + x1) / 2, yy = 7.4 + 5 * (1 - Math.pow(mx / 28, 2));
      sc.push("M" + g1(x0) + " " + g1(yy - 0.4) + " Q" + g1(mx) + " " + g1(yy + 7) + " " + g1(x1) + " " + g1(yy - 0.4) + " Z");
    }
    const fills = GC.map((c, i) => ({ d: strip(KS[i], KS[i + 1]), c })).concat([
      band(-28, -21.5, 2, "#3E6FA3"), band(-4, 5, 5, "#3E6FA3"), band(5, 7.6, 5, "#F2C14E"), { d: sc.join(" "), c: "#F2C14E" }, band(29, 36, 1.6, "#3E6FA3"),
    ]);
    const seams = KS.slice(1, 5).map((q) => "M" + pth(edge(q))).join(" ");
    return fills.map((q) => `<path d="${q.d}" fill="${q.c}"/>`).join("") +
      `<path d="${strip(0.45, 1)}" fill="#5A2A1A" fill-opacity="0.15"/><path d="${strip(-0.86, -0.58)}" fill="#FFFFFF" fill-opacity="0.26"/><path d="${seams}" fill="none" stroke="#8E3B2C" stroke-opacity="0.32" stroke-width="0.5"/><path d="${strip(-1, 1)}" fill="none" stroke="#8E3B2C" stroke-opacity="0.6" stroke-width="0.9" stroke-linejoin="round"/>`;
  })();

  const CLOUD = "M-14 4 C-19 4 -19 -3 -13 -3 C-13 -9 -4 -10 -2 -5 C1 -9 9 -8 9 -3 C15 -4 16 4 11 4 Z";

  // The scene is painted to the card's edges and 22px past them, in stage units; it
  // hangs from the card's bottom edge. .dwa-bg parts go when the background is off.
  const layer = (art) => `<svg class="dwa-fill" viewBox="-36 -136 280 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${art}</svg>`;
  // Shared motion: fr is the climbed fraction of the altitude scale.
  function motion(s, k) {
    const { f, clamp, out3 } = k;
    const t = s.t, b = s.burst, age = b ? b.age : 1e9;
    const fr = clamp(s.y(s.shown) / SPAN);
    const isFinal = !!(b && s.top && age < 1400);
    const finalPop = isFinal ? 1 + 0.1 * Math.sin(Math.PI * clamp(age / 560)) : 1;
    const bob = Math.sin(t * 0.0021) * 1.3, drift = Math.sin(t * 0.0013) * 1.6, tilt = Math.sin(t * 0.0013 + 0.9) * 2.2;
    const infl = clamp(fr / 0.1), ix = 0.74 + 0.26 * out3(infl), iy = 0.9 + 0.1 * out3(infl);
    const lift = infl < 1 ? 0 : 1;
    const fl = s.next ? 0.55 + 0.45 * Math.sin(t * 0.021) * Math.sin(t * 0.0037) : 0.25 + 0.15 * Math.sin(t * 0.02);
    const tip = 41 - 5.5 * Math.max(0.1, fl);
    const balloon = (tf) => `<g transform="${tf}">
<g transform="translate(0 36) scale(${ix.toFixed(3)} ${iy.toFixed(3)}) translate(0 -36)">${BAL}</g>
<path d="M-7 36 L-6 47 M7 36 L6 47 M-2.6 36 L-2.6 47 M2.6 36 L2.6 47" fill="none" stroke="#7A5A3A" stroke-width="0.7" stroke-linecap="round"/>
<path d="M0 ${f(tip)} Q2.8 43 0 46 Q-2.8 43 0 ${f(tip)} Z" fill="#F2A22E"/>
<path d="M0 ${f(tip + 2.4)} Q1.3 44 0 46 Q-1.3 44 0 ${f(tip + 2.4)} Z" fill="#FBE08A"/>
<path d="M-7 47 L7 47 L6 56.6 Q0 58.4 -6 56.6 Z" fill="#C08A4E"/>
<path d="M-6.6 50.2 L6.6 50.2 M-6.3 53.6 L6.3 53.6 M-3.2 47 L-2.8 57.4 M0 47 L0 57.8 M3.2 47 L2.8 57.4" fill="none" stroke="#8A5A2B" stroke-opacity="0.75" stroke-width="0.7"/>
<path d="M-7.6 47 L7.6 47" fill="none" stroke="#7A4A22" stroke-width="2" stroke-linecap="round"/>
<ellipse cx="-8.2" cy="51.6" rx="1.7" ry="2.2" fill="#EAD9AE" stroke="#8A5A2B" stroke-width="0.5"/>
<ellipse cx="8.2" cy="52.4" rx="1.7" ry="2.2" fill="#EAD9AE" stroke="#8A5A2B" stroke-width="0.5"/>
</g>`;
    return { t, b, age, fr, isFinal, finalPop, bob, drift, tilt, lift, cs: Math.sin(t * 0.0004) * 6, balloon };
  }

  function render(s, k) {
    const { f, clamp, out3, esc } = k;
    const m = motion(s, k);
    const { t, b, age, fr, isFinal, finalPop, bob, drift, tilt, lift, cs } = m;
    const footA = b ? clamp((age - 120) / 480) : 1;
    const yB = GROUND - s.y(s.shown) + bob * lift * (0.4 + 0.6 * fr);
    const balTf = `translate(${f(AX + drift * fr)} ${f(yB)}) rotate(${f(tilt * (0.3 + 0.7 * fr))}) scale(${finalPop.toFixed(4)}) translate(0 -57)`;
    let clouds = "";
    [[44 + cs, 58 + 40 * fr, 1], [122 - cs, 94 + 46 * fr, 0.8], [92 + cs * 0.6, 30 + 34 * fr, 0.62]].forEach((q) => {
      clouds += `<g transform="translate(${f(q[0])} ${f(q[1])}) scale(${q[2]})"><path class="dwa-cloud" d="${CLOUD}" fill="#FFFFFF" fill-opacity="0.95"/><path d="M-12 4 C-4 2 4 2 10 4 Z" fill="#B9CFE2" fill-opacity="0.5"/></g>`;
    });
    const farTf = `translate(${f(30 + Math.sin(t * 0.0006) * 2)} ${f(118 - 22 * fr + Math.sin(t * 0.0015) * 1.2)})`;
    const bo = clamp((fr - 0.55) / 0.2);
    let birds = "";
    if (bo > 0) {
      [[40, 44, 0], [52, 37, 1], [128, 78, 2]].forEach((q) => {
        const x = q[0] + Math.sin(t * 0.0007 + q[2]) * 5, y = q[1] + Math.cos(t * 0.0009 + q[2]) * 2, w = 2 + 1.6 * Math.sin(t * 0.012 + q[2] * 2);
        birds += `<path d="M${f(x - 4)} ${f(y - w)} Q${f(x - 2)} ${f(y - w - 1.5)} ${f(x)} ${f(y)} Q${f(x + 2)} ${f(y - w - 1.5)} ${f(x + 4)} ${f(y - w)}" fill="none" stroke="#4A5568" stroke-opacity="${(0.75 * bo).toFixed(2)}" stroke-width="1" stroke-linecap="round"/>`;
      });
    }
    let ticks = "";
    s.tiers.forEach((x) => {
      const ty = f(GROUND - x.y);
      ticks += `<path class="dwa-bg" d="M${x.next ? 168 : 171} ${ty} L176 ${ty}" fill="none" stroke="#FFFDF4" stroke-opacity=".8" stroke-width="${x.next ? 4 : 3.4}" stroke-linecap="round"/><path d="M${x.next ? 168 : 171} ${ty} L176 ${ty}" fill="none" stroke="${x.reached ? RED : x.next ? INK : "#6F8594"}" stroke-width="${x.next ? 1.8 : 1.3}" stroke-linecap="round"/>`;
    });
    const py = GROUND - s.y(s.shown);
    const nextIdx = s.tiers.findIndex((x) => x.next);
    const wide = s.next && String(s.next.label).length > 3;
    const nextLbl = s.next && nextIdx >= 0 ? `<span class="dwa-next" style="top:${f(GROUND - s.tiers[nextIdx].y - 8)}px${wide ? ";left:176px;padding:0 2px" : ""}">${esc(s.next.label)}</span>` : "";
    const confetti = confettiAt(s, 10, 216, 90, 60, [RED, "#3E6FA3", "#F2C14E", "#7FAE7A", "#F4A46A", PAPER]);
    const head = isFinal ? 1 + 0.15 * Math.sin(Math.PI * clamp(age / 560)) : 1;
    const foot = s.next
      ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span style="font-size:12px;line-height:1.4">to rise to <b style="color:#A32D1A">${esc(s.next.label)} off</b></span>`
      : `<span class="dwa-big" style="font-size:17px;line-height:1.05;color:#A32D1A">Top of the sky. Maxed out</span><span style="font-size:11px;line-height:1.5">best price unlocked</span>`;
    return `<div class="dwa-card dwa-clear">${layer(`<defs><clipPath id="dwa-gn-balloon-land"><rect x="8" y="0" width="152" height="204" rx="0"/></clipPath></defs><defs><linearGradient id="dwaBalSky" gradientUnits="userSpaceOnUse" x1="0" y1="-45" x2="0" y2="150"><stop offset="0" stop-color="#A6D0EE"/><stop offset="0.7" stop-color="#DDEEF3"/><stop offset="1" stop-color="#FBEBCB"/></linearGradient></defs><rect class="dwa-bg" x="-40" y="-190" width="292" height="470" fill="url(#dwaBalSky)"/><g class="dwa-bg"><g transform="translate(${f(190 - cs)} 26) scale(.85)"><path d="${CLOUD}" fill="#FFF" fill-opacity=".85"/></g><g transform="translate(${f(2 + cs)} 12) scale(.7)"><path d="${CLOUD}" fill="#FFF" fill-opacity=".8"/></g></g>
<circle cx="124" cy="50" r="9" fill="#FBE3A0" fill-opacity="0.9"/><circle cx="124" cy="50" r="13" fill="#FBE3A0" fill-opacity="0.3"/>
${clouds}
<g transform="${farTf}"><ellipse cx="0" cy="0" rx="4.4" ry="5" fill="#E9B44C"/><path d="M-4.2 -1 Q0 1 4.2 -1 L3.9 1.2 Q0 3 -3.9 1.2 Z" fill="#C7553B"/><path d="M-1.6 4.6 L-1 7.4 M1.6 4.6 L1 7.4" stroke="#7A5A3A" stroke-width="0.4"/><rect x="-1.2" y="7.2" width="2.4" height="2" fill="#8A5A2B"/></g>
<g class="dwa-land"><g transform="translate(0 ${f(7 * fr)})">
<path d="M-40 146 L-22 130 L-8 142 L0 138 L8 150 L28 131 L44 143 L66 121 L86 141 L106 126 L128 144 L146 132 L160 141 L178 126 L196 142 L214 131 L230 143 L248 134 L248 280 L-40 280 Z" fill="#A7B6C8" fill-opacity="0.85"/>
<path d="M66 121 L59 131 L65 129 L69 133 L73 129 Z M106 126 L100 134 L105 132 L110 135 L113 133 Z M-22 130 L-28 136 L-22 135 L-17 137 Z M178 126 L171 134 L177 132 L182 135 L186 133 Z M28 131 L23 138 L28 136 L32 139 Z" fill="#FFFFFF" fill-opacity="0.75"/>
</g>
<g transform="translate(0 ${f(13 * fr)})">
<path d="M-40 172 C-22 174 -6 172 8 164 C40 146 70 150 96 160 C120 168 142 158 160 151 C178 144 214 146 248 160 L248 280 L-40 280 Z" fill="#7FAE7A"/>
<path d="M-40 178 C-22 180 -6 178 8 170 C40 154 70 158 96 167 C120 174 142 165 160 158 C178 151 214 153 248 167 L248 280 L-40 280 Z" fill="#6A9E6C" fill-opacity="0.6"/>
<path d="M20 160 L24 145 L28 160 Z M29 157 L33.5 140 L38 157 Z M38 155 L42 142 L46 155 Z M126 166 L130 151 L134 166 Z M135 163 L139.5 146 L144 163 Z M145 160 L149 147 L153 160 Z" fill="#3F6B57"/>
<path d="M24 150 L24 160 M33.5 146 L33.5 157 M42 147 L42 155 M130 156 L130 166 M139.5 152 L139.5 163 M149 152 L149 160" stroke="#2C4F40" stroke-opacity="0.6" stroke-width="0.6"/>
</g>
<g transform="translate(0 ${f(20 * fr)})">
<path d="M-40 193 C-22 194 -6 190 8 186 C40 176 80 180 110 184 C132 187 148 182 160 178 C178 172 214 176 248 184 L248 290 L-40 290 Z" fill="#CBD27A"/>
<path d="M-40 203 C-22 204 -6 200 8 197 C50 188 110 195 160 190 C186 187 214 190 248 196 L248 290 L-40 290 Z" fill="#A9BF63"/>
<path d="M22 190 l1 -4 l1.2 4 M30 188 l1 -4 l1.2 4 M132 190 l1 -4 l1.2 4 M144 187 l1 -4 l1.2 4 M58 193 l1 -3 l1 3" fill="none" stroke="#6E9A52" stroke-width="0.8" stroke-linecap="round"/>
<circle cx="26" cy="184.5" r="1.6" fill="#E8604A"/><circle cx="137" cy="184.5" r="1.6" fill="#F4C84A"/><circle cx="148" cy="182" r="1.4" fill="#E8604A"/>
<ellipse cx="84" cy="187" rx="${f(12 * (1 - 0.75 * fr))}" ry="2.4" fill="#3F5A2A" fill-opacity="${(0.24 * (1 - fr)).toFixed(3)}"/>
</g></g>
<path class="dwa-bg" d="M-40 212 C20 200 80 202 130 207 C176 211 214 206 248 200 V300 H-40 Z" fill="#DEE7AC"/>
${birds}
${m.balloon(balTf)}
${ticks}
<path d="M162 ${f(py - 3.2)} L167 ${f(py)} L162 ${f(py + 3.2)} Z" fill="${RED}"/>`)}
<div class="dwa-confetti">${confetti}</div>
<div class="dwa-head">
  <div style="display:flex;flex-direction:column;gap:2px"><span class="dwa-now" style="transform:scale(${head.toFixed(3)})">${esc(s.current ? s.current.label : "0%")} off</span></div>
  <span class="dwa-x" data-dwa-close><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5"/></svg></span>
</div>
<div class="dwa-stage">
  ${nextLbl}
</div>
<div class="dwa-foot" style="opacity:${footA.toFixed(3)};transform:translateY(${(6 * (1 - out3(footA))).toFixed(1)}px)">${foot}</div>
</div>`;
  }

  // Closed badge (no chip): a small balloon over a meadow, two clouds, the
  // current label pill, and rays on the top tier. The host wraps it in the
  // dwa-mini button.
  function mini(s, k) {
    const { f, clamp, out3, esc } = k;
    const m = motion(s, k);
    const { age, fr, isFinal, finalPop, bob, drift, tilt, lift, cs } = m;
    const mBalTf = `translate(${f(38 + drift * 0.5 * fr)} ${f(68 - 22 * fr + bob * 0.6 * lift)}) rotate(${f(tilt * (0.3 + 0.7 * fr))}) scale(${(0.62 * finalPop).toFixed(4)}) translate(0 -57)`;
    let rays = "";
    if (isFinal) {
      const cols = [RED, "#F2C14E", "#3E6FA3"];
      for (let j = 0; j < 10; j++) {
        const pr = clamp((age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    return `<span class="dwa-mbadge">
<svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true">
<g transform="translate(${f(64 + cs * 0.4)} ${f(20 + 26 * fr)}) scale(0.66)"><path d="${CLOUD}" fill="#DDEAF4"/></g>
<g transform="translate(${f(16 - cs * 0.4)} ${f(40 + 22 * fr)}) scale(0.46)"><path d="${CLOUD}" fill="#E6F0F7"/></g>
<path d="M4 71 C20 59 62 59 80 71 C62 76 22 76 4 71 Z" fill="#CBD27A"/>
<path d="M12 72 C30 66 56 67 74 72 C56 76 28 76 12 72 Z" fill="#A9BF63"/>
${m.balloon(mBalTf)}
</svg>
<svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true" style="pointer-events:none">${rays}</svg>
<span class="dwa-mlbl">${esc(s.current ? s.current.label : "0%")} off</span>
</span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "gn-balloon",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&family=Work+Sans:wght@400;600&display=swap",
      base: 0,
      span: SPAN,
      minGap: SPAN / 7,
      // The balloon bobs, the burner flickers and the clouds drift.
      idleMs: 120,
      render,
      mini,
      pill: () => ({ fill: RED, text: INK }),
    });
  }

  window.DiscountWidgets.register("gn-balloon", { mount });
})();
