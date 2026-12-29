/*
  Renderer: wh-flex ("Build the bicep" theme of the Whey & protein widget).
  A flexed arm swells, its bicep peaking and the forearm thickening as the
  cart grows, over a segmented progress bar with one segment per tier.
  Closed, a small copy of the same arm sits in the round badge.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#1D1A18";
  const RED = "#E2452B";
  const BG = "#F6F4F1";
  const HEAT = [[0, [74, 140, 255]], [0.35, [150, 96, 240]], [0.65, [240, 80, 138]], [0.85, [240, 80, 50]], [1, [226, 46, 34]]];
  const BAR = 130; // bar width in px; also the host span

  const CSS = `
.dwa-wh-flex .dwa-card{position:relative;box-sizing:border-box;width:240px;padding:12px 14px 12px;display:flex;flex-direction:column;gap:4px;border-radius:24px;box-shadow:0 18px 40px rgba(0,0,0,.16);color:${INK};font-family:'DM Sans',system-ui,sans-serif}
.dwa-wh-flex .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-wh-flex .dwa-confetti span{position:absolute}
.dwa-wh-flex .dwa-head{display:flex;align-items:flex-start;justify-content:space-between;padding:2px 2px 0;position:relative;z-index:2}
.dwa-wh-flex .dwa-now{font-family:Anton,system-ui,sans-serif;font-weight:400;letter-spacing:.5px;font-size:30px;line-height:1.08;color:${INK};transform-origin:left center;white-space:nowrap}
.dwa-wh-flex .dwa-sub{margin-top:3px;font-size:10px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;opacity:.75}
.dwa-wh-flex .dwa-x{width:26px;height:26px;margin:-2px -2px 0 0;display:flex;align-items:center;justify-content:center}
.dwa-wh-flex .dwa-x:hover{opacity:.7}
.dwa-wh-flex .dwa-stage{position:relative;width:212px;height:206px}
.dwa-wh-flex .dwa-stage>svg{position:absolute;left:0;top:0;overflow:visible}
/* Background off: the land is cut to the drawing's own box, not the card. */
[data-dw-root][data-nobg] .dwa-wh-flex .dwa-land{clip-path:url(#dwa-wh-flex-land)}
.dwa-wh-flex .dwa-lbl{position:absolute;white-space:nowrap;width:30px;text-align:center;font-family:Anton,system-ui,sans-serif;font-weight:400;letter-spacing:.5px;font-size:12px;line-height:18px}
.dwa-wh-flex .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center;padding:0 2px}
.dwa-wh-flex .dwa-big{font-family:Anton,system-ui,sans-serif;font-weight:700;letter-spacing:.5px;font-size:19px;line-height:1.05;font-variant-numeric:tabular-nums}
.dwa-wh-flex .dwa-max{font-family:Anton,system-ui,sans-serif;font-weight:700;letter-spacing:.5px;font-size:16px;line-height:1.1;color:#B5301A}
.dwa-wh-flex .dwa-mbadge{position:relative;width:84px;height:84px;flex:none}
.dwa-wh-flex .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-wh-flex .dwa-mconf{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none}
.dwa-wh-flex .dwa-mconf span{position:absolute}
.dwa-wh-flex .dwa-mlbl{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:${RED};color:${BG};text-align:center;white-space:nowrap;font-family:Anton,system-ui,sans-serif;font-weight:400;letter-spacing:.5px;font-size:13px;line-height:15px;box-shadow:0 0 0 2px ${BG}}
`;

  // The scene is painted to the card's edges and 22px past them, in stage units; it
  // hangs from the card's bottom edge. .dwa-bg parts go when the background is off.
  const layer = (art) => `<svg class="dwa-fill" viewBox="-36 -136 284 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${art}</svg>`;
  // Falling confetti spans for a top-tier burst (positions relative to the parent).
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

  // Progress through tier i's own band (previous threshold -> this one).
  const tierP = (s, i) => {
    const lo = i ? s.tiers[i - 1].threshold : 0, hi = s.tiers[i].threshold;
    return hi > lo ? Math.max(0, Math.min(1, (s.shown - lo) / (hi - lo))) : s.shown >= hi ? 1 : 0;
  };

  // The arm scene (stage background, arm, tier bar, sparkle) in stage units
  // (212 x 206). `id` prefixes the clip paths so card and badge don't clash.
  // wide = the open card: the room runs to the card's edges and the arm comes in
  // from the left edge.
  function scene(s, k, id, wide) {
    const f = k.f, clamp = k.clamp, n = s.tiers.length;
    const b = s.burst, age = b ? b.age : 1e9;
    const kk = clamp(s.y(s.shown) / BAR);
    const nn = (v) => v.toFixed(1), F = 0.05 + 0.95 * kk, H2 = kk, L2v = 0.02 + 0.98 * kk;
    // The forearm starts slim, like the upper arm, and fills out as the cart grows.
    // IN moves its inner edge, SL its outer edge.
    const SL = Math.pow(1 - kk, 1.4), IN = 0.3 + 0.7 * F + 0.5 * SL;
    const arm = 'M211.8 39.1 C196.8 54.4 195.9 61.9 188.4 83.0 C191.0 92.1 193.5 99.9 197.5 108.1 C202.7 108.4 208.3 108.5 212.8 108.5 C206.7 98.3 204.6 89.2 208.1 73.2 C212.4 92.3 221.0 103.2 229.3 107.6 C232.4 107.2 235.3 106.9 238.1 106.4 C231.8 96.1 229.6 87.0 233.2 70.8 C237.1 88.1 244.5 98.7 252.0 103.8 C256.7 102.7 261.3 101.5 266.0 100.2 C260.5 90.5 258.6 81.5 262.0 66.3 C265.4 81.2 271.3 91.1 277.7 96.8 C282.8 95.2 287.0 93.9 291.6 92.5 C290.9 86.7 291.2 80.3 292.6 73.3 L294.5 64.5 L312.1 68.3 L310.3 77.1 C306.6 94.1 311.6 101.5 317.6 105.8 C323.5 110.0 332.2 109.2 333.6 108.4 L341.2 103.5 L350.9 118.7 C' + nn(338.45+(8.58)*IN) + ' 121.0' + ' ' + nn(338.79+(4.19)*IN) + ' 124.1' + ' ' + nn(338.97+(0.09)*IN) + ' 125.7' + ' C' + nn(342.02+(15.69)*IN) + ' 153.4' + ' ' + nn(345.74+(25.50)*IN) + ' 187.2' + ' ' + nn(349.28+(14.54)*IN) + ' 219.3' + ' C' + nn(350.32+(11.13)*IN) + ' 228.7' + ' ' + nn(351.29+(6.50)*IN) + ' 237.5' + ' ' + nn(352.03+(0.08)*IN) + ' 244.3' + ' C364.8 ' + nn(289.52+(-33.13)*F) + ' 373.3 ' + nn(288.67+(-22.39)*F) + ' 383.1 ' + nn(287.69+(-8.93)*F) + ' C379.4 ' + nn(288.06+(-11.69)*F) + ' 375.5 ' + nn(288.45+(-14.54)*F) + ' 371.4 ' + nn(288.86+(-17.47)*F) + ' C360.0 ' + nn(290.00+(-25.62)*F) + ' 347.6 ' + nn(291.24+(-34.07)*F) + ' 336.5 ' + nn(292.35+(-40.77)*F) + ' C320.5 ' + nn(293.95+(-50.17)*F) + ' 305.1 ' + nn(295.49+(-62.11)*F) + ' 288.7 ' + nn(297.13+(-66.07)*F) + ' C266.2 ' + nn(299.38+(-71.29)*F) + ' 242.5 ' + nn(301.75+(-65.90)*F) + ' 215.4 ' + nn(304.46+(-52.34)*F) + ' C223.3 ' + nn(303.67+(-42.83)*F) + ' 228.7 ' + nn(303.13+(-35.54)*F) + ' 235.7 ' + nn(302.43+(-26.02)*F) + ' C228.7 ' + nn(303.13+(-31.06)*F) + ' 221.1 ' + nn(303.89+(-36.56)*F) + ' 212.6 ' + nn(304.74+(-42.57)*F) + ' C180.0 ' + nn(308.00+(-63.30)*F) + ' 147.2 ' + nn(311.28+(-97.33)*F) + ' 112.1 ' + nn(314.79+(-102.60)*F) + ' C81.6 ' + nn(317.84+(-106.75)*F) + ' 52.2 ' + nn(320.78+(-93.64)*F) + ' 22.4 ' + nn(323.75+(-73.00)*F) + ' L18.0 ' + nn(324.20+(-69.91)*F) + ' L18.0 ' + nn(382.00+(112.00)*L2v) + ' L50.0 ' + nn(378.51+(115.49)*L2v) + ' C95.1 ' + nn(373.57+(102.99)*L2v) + ' 130.2 ' + nn(369.73+(66.61)*L2v) + ' 147.0 ' + nn(367.90+(31.58)*L2v) + ' L147.2 ' + nn(367.88+(31.04)*L2v) + ' L147.6 ' + nn(367.84+(30.56)*L2v) + ' C157.0 ' + nn(366.81+(16.34)*L2v) + ' 158.7 ' + nn(366.62+(2.09)*L2v) + ' 164.4 ' + nn(366.00+(-12.34)*L2v) + ' C170.0 ' + nn(365.39+(-26.77)*L2v) + ' 181.3 ' + nn(364.16+(-40.21)*L2v) + ' 206.2 ' + nn(361.43+(-46.52)*L2v) + ' C210.6 ' + nn(360.95+(-48.20)*L2v) + ' 211.3 ' + nn(360.87+(-47.38)*L2v) + ' 214.9 ' + nn(360.48+(-44.18)*L2v) + ' C245.3 ' + nn(357.15+(-16.84)*L2v) + ' 272.2 ' + nn(354.22+(-5.90)*L2v) + ' 298.1 ' + nn(351.39+(-2.73)*L2v) + ' C330.7 ' + nn(347.82+(-0.73)*L2v) + ' 356.6 ' + nn(345.00+(-6.23)*L2v) + ' 383.8 ' + nn(342.02+(-12.75)*L2v) + ' C379.8 ' + nn(342.46+(-9.65)*L2v) + ' 375.0 ' + nn(342.98+(-6.50)*L2v) + ' 369.8 ' + nn(343.55+(-3.52)*L2v) + ' C354.5 ' + nn(345.23+(5.25)*L2v) + ' 335.6 ' + nn(347.29+(12.67)*L2v) + ' 323.5 ' + nn(348.61+(16.22)*L2v) + ' C308.8 ' + nn(350.22+(16.62)*L2v) + ' 295.1 ' + nn(351.71+(15.54)*L2v) + ' 281.5 ' + nn(353.20+(12.25)*L2v) + ' C271.6 ' + nn(354.29+(23.25)*L2v) + ' 256.0 ' + nn(355.99+(29.82)*L2v) + ' 244.2 ' + nn(357.28+(34.84)*L2v) + ' C308.1 ' + nn(350.29+(55.85)*L2v) + ' 360.1 ' + nn(344.62+(48.42)*L2v) + ' 411.6 ' + nn(338.99+(30.24)*L2v) + ' C402.1 ' + nn(340.03+(27.38)*L2v) + ' 392.6 ' + nn(341.06+(24.47)*L2v) + ' 383.6 ' + nn(342.05+(21.76)*L2v) + ' C' + nn(415.22-(1-F)*15.46-SL*5) + ' 359.4' + ' ' + nn(448.57-(1-F)*24.80-SL*10) + ' 360.0' + ' ' + nn(478.29-(1-F)*33.12-SL*14) + ' 360.3' + ' C' + nn(482.37-(1-F)*34.26-SL*14) + ' 360.3' + ' ' + nn(485.50-(1-F)*35.14-SL*14) + ' 359.8' + ' ' + nn(486.99-(1-F)*35.56-SL*14) + ' 359.4' + ' C' + nn(501.15-(1-F)*39.52-SL*19) + ' 308.3' + ' ' + nn(482.89-(1-F)*34.41-SL*24) + ' 261.5' + ' ' + nn(452.69-(1-F)*25.95-SL*24) + ' 214.2' + ' C' + nn(422.43-(1-F)*17.48-SL*20) + ' 166.8' + ' ' + nn(380.51-(1-F)*5.74-SL*9) + ' 120.1' + ' ' + nn(350.80-(1-F)*0.00) + ' 71.1' + ' C329.7 53.9 302.2 39.7 273.3 25.0 C252.9 29.2 232.2 34.3 211.8 39.1 Z M297.2 109.5 C285.5 113.1 273.5 117.0 263.4 119.6 C265.9 124.5 267.1 130.2 266.8 135.8 C277.8 136.6 287.8 133.7 295.7 129.4 C300.6 126.7 304.5 123.4 307.1 120.4 C303.3 117.7 299.9 114.0 297.2 109.5 Z M243.0 124.2 C231.2 125.4 218.4 126.6 207.9 126.5 C210.3 131.3 211.7 138.6 216.5 141.3 C227.6 142.5 237.1 143.3 246.4 139.6 C251.8 136.4 248.2 124.5 243.0 124.2 Z M' + nn(206+(2.02)*H2) + ' ' + nn(361.4535519125683+(-27.87)*H2) + ' C' + nn(206+(-15.57)*H2) + ' ' + nn(361.4535519125683+(-20.64)*H2) + ' ' + nn(206+(-20.56)*H2) + ' ' + nn(361.4535519125683+(-12.73)*H2) + ' ' + nn(206+(-24.79)*H2) + ' ' + nn(361.4535519125683+(-1.47)*H2) + ' C' + nn(206+(-28.79)*H2) + ' ' + nn(361.4535519125683+(9.19)*H2) + ' ' + nn(206+(-31.02)*H2) + ' ' + nn(361.4535519125683+(23.61)*H2) + ' ' + nn(206+(-39.27)*H2) + ' ' + nn(361.4535519125683+(39.55)*H2) + ' C' + nn(206+(-6.98)*H2) + ' ' + nn(361.4535519125683+(33.17)*H2) + ' ' + nn(206+(30.36)*H2) + ' ' + nn(361.4535519125683+(18.32)*H2) + ' ' + nn(206+(54.58)*H2) + ' ' + nn(361.4535519125683+(-0.54)*H2) + ' C' + nn(206+(37.57)*H2) + ' ' + nn(361.4535519125683+(-5.64)*H2) + ' ' + nn(206+(20.03)*H2) + ' ' + nn(361.4535519125683+(-14.39)*H2) + ' ' + nn(206+(2.03)*H2) + ' ' + nn(361.4535519125683+(-27.87)*H2) + ' Z M217.3 ' + nn(360.21+(44.75)*L2v) + ' C198.6 ' + nn(362.26+(49.94)*L2v) + ' 176.5 ' + nn(364.68+(56.43)*L2v) + ' 157.6 ' + nn(366.74+(52.29)*L2v) + ' C143.8 ' + nn(368.25+(78.43)*L2v) + ' 124.0 ' + nn(370.41+(103.62)*L2v) + ' 91.8 ' + nn(373.94+(120.06)*L2v) + ' L176.4 ' + nn(364.68+(129.32)*L2v) + ' C198.0 ' + nn(362.33+(101.87)*L2v) + ' 214.5 ' + nn(360.52+(76.90)*L2v) + ' 217.3 ' + nn(360.21+(44.75)*L2v) + 'Z';
    const outer = 'M383.6 ' + nn(342.05+(21.76)*L2v) + ' ' + 'C' + nn(415.22-(1-F)*15.46-SL*5) + ' 359.4' + ' ' + nn(448.57-(1-F)*24.80-SL*10) + ' 360.0' + ' ' + nn(478.29-(1-F)*33.12-SL*14) + ' 360.3' + ' C' + nn(482.37-(1-F)*34.26-SL*14) + ' 360.3' + ' ' + nn(485.50-(1-F)*35.14-SL*14) + ' 359.8' + ' ' + nn(486.99-(1-F)*35.56-SL*14) + ' 359.4' + ' C' + nn(501.15-(1-F)*39.52-SL*19) + ' 308.3' + ' ' + nn(482.89-(1-F)*34.41-SL*24) + ' 261.5' + ' ' + nn(452.69-(1-F)*25.95-SL*24) + ' 214.2' + ' C' + nn(422.43-(1-F)*17.48-SL*20) + ' 166.8' + ' ' + nn(380.51-(1-F)*5.74-SL*9) + ' 120.1' + ' ' + nn(350.80-(1-F)*0.00) + ' 71.1' + ' C329.7 53.9 302.2 39.7 273.3 25.0 C252.9 29.2 232.2 34.3 211.8 39.1 M211.8 39.1 C196.8 54.4 195.9 61.9 188.4 83.0 C191.0 92.1 193.5 99.9 197.5 108.1 C202.7 108.4 208.3 108.5 212.8 108.5 C206.7 98.3 204.6 89.2 208.1 73.2 C212.4 92.3 221.0 103.2 229.3 107.6 C232.4 107.2 235.3 106.9 238.1 106.4 C231.8 96.1 229.6 87.0 233.2 70.8 C237.1 88.1 244.5 98.7 252.0 103.8 C256.7 102.7 261.3 101.5 266.0 100.2 C260.5 90.5 258.6 81.5 262.0 66.3 C265.4 81.2 271.3 91.1 277.7 96.8 C282.8 95.2 287.0 93.9 291.6 92.5 C290.9 86.7 291.2 80.3 292.6 73.3 L294.5 64.5 L312.1 68.3 L310.3 77.1 C306.6 94.1 311.6 101.5 317.6 105.8 C323.5 110.0 332.2 109.2 333.6 108.4 L341.2 103.5 L350.9 118.7 C' + nn(338.45+(8.58)*IN) + ' 121.0' + ' ' + nn(338.79+(4.19)*IN) + ' 124.1' + ' ' + nn(338.97+(0.09)*IN) + ' 125.7' + ' C' + nn(342.02+(15.69)*IN) + ' 153.4' + ' ' + nn(345.74+(25.50)*IN) + ' 187.2' + ' ' + nn(349.28+(14.54)*IN) + ' 219.3' + ' C' + nn(350.32+(11.13)*IN) + ' 228.7' + ' ' + nn(351.29+(6.50)*IN) + ' 237.5' + ' ' + nn(352.03+(0.08)*IN) + ' 244.3' + ' C364.8 ' + nn(289.52+(-33.13)*F) + ' 373.3 ' + nn(288.67+(-22.39)*F) + ' 383.1 ' + nn(287.69+(-8.93)*F) + ' C379.4 ' + nn(288.06+(-11.69)*F) + ' 375.5 ' + nn(288.45+(-14.54)*F) + ' 371.4 ' + nn(288.86+(-17.47)*F) + ' C360.0 ' + nn(290.00+(-25.62)*F) + ' 347.6 ' + nn(291.24+(-34.07)*F) + ' 336.5 ' + nn(292.35+(-40.77)*F) + ' C320.5 ' + nn(293.95+(-50.17)*F) + ' 305.1 ' + nn(295.49+(-62.11)*F) + ' 288.7 ' + nn(297.13+(-66.07)*F) + ' C266.2 ' + nn(299.38+(-71.29)*F) + ' 242.5 ' + nn(301.75+(-65.90)*F) + ' 215.4 ' + nn(304.46+(-52.34)*F) + ' C223.3 ' + nn(303.67+(-42.83)*F) + ' 228.7 ' + nn(303.13+(-35.54)*F) + ' 235.7 ' + nn(302.43+(-26.02)*F) + ' C228.7 ' + nn(303.13+(-31.06)*F) + ' 221.1 ' + nn(303.89+(-36.56)*F) + ' 212.6 ' + nn(304.74+(-42.57)*F) + ' C180.0 ' + nn(308.00+(-63.30)*F) + ' 147.2 ' + nn(311.28+(-97.33)*F) + ' 112.1 ' + nn(314.79+(-102.60)*F) + ' C81.6 ' + nn(317.84+(-106.75)*F) + ' 52.2 ' + nn(320.78+(-93.64)*F) + ' 22.4 ' + nn(323.75+(-73.00)*F) + ' L18.0 ' + nn(324.20+(-69.91)*F) + '' + ' ' + 'M297.2 109.5 C285.5 113.1 273.5 117.0 263.4 119.6 C265.9 124.5 267.1 130.2 266.8 135.8 C277.8 136.6 287.8 133.7 295.7 129.4 C300.6 126.7 304.5 123.4 307.1 120.4 C303.3 117.7 299.9 114.0 297.2 109.5 Z M243.0 124.2 C231.2 125.4 218.4 126.6 207.9 126.5 C210.3 131.3 211.7 138.6 216.5 141.3 C227.6 142.5 237.1 143.3 246.4 139.6 C251.8 136.4 248.2 124.5 243.0 124.2 Z';
    const und = 'M' + '18 ' + nn(382.00+(-42.00)*L2v) + ' ' + 'L' + '18 ' + nn(382.00+(112.00)*L2v) + ' ' + 'L' + '176 ' + nn(364.73+(129.27)*L2v) + ' ' + 'C' + '198 ' + nn(362.33+(101.67)*L2v) + ' ' + '215 ' + nn(360.47+(76.53)*L2v) + ' ' + '217 ' + nn(360.25+(44.75)*L2v) + ' ' + 'L' + '244 ' + nn(357.30+(34.70)*L2v) + ' ' + 'C' + '308 ' + nn(350.31+(55.69)*L2v) + ' ' + '360 ' + nn(344.62+(48.38)*L2v) + ' ' + '412 ' + nn(338.94+(30.06)*L2v) + ' ' + 'L' + '384 ' + nn(342.00+(-13.00)*L2v) + ' ' + 'L' + '206 ' + nn(361.45+(-46.45)*L2v) + ' Z';
    const sm = (p) => { p = clamp(p); return p * p * (3 - 2 * p); };
    const SWd = BAR / n, SX = (j) => 41 + j * SWd;
    const seg = (j) => "M" + f(SX(j)) + " 156 L" + f(SX(j) + SWd - 2.6) + " 156 L" + f(SX(j) + SWd - 2.6) + " 164 L" + f(SX(j)) + " 164 Z";
    const op = (j) => { const p = tierP(s, j); return p <= 0 ? 0 : p >= 1 ? 1 : 0.3 + 0.5 * sm(p); };
    const full = s.maxed;
    const popTop = b && b.index === n - 1 && age < 1300 ? Math.sin(Math.PI * clamp(age / 600)) : 0;
    const ss = full ? 1 + 0.3 * popTop : 0;
    let bar = "";
    for (let j = 0; j < n; j++) {
      const p = tierP(s, j);
      bar += `<path d="${seg(j)}" fill="none" stroke="#9C8A80" stroke-width="1" stroke-opacity="${p >= 1 ? 0 : 0.9}" stroke-dasharray="2 1.6" stroke-linejoin="round" stroke-linecap="round"/>`;
    }
    for (let j = 0; j < n; j++) {
      const o = f(op(j));
      bar += `<path d="${seg(j)}" fill="${k.mix(HEAT, (j + 1) / n)}" fill-opacity="${o}" stroke="#FFFFFF" stroke-width="1" stroke-opacity="${o}" stroke-linejoin="round" stroke-linecap="round"/>`;
    }
    const hy = nn(314 - 39 * kk), dy = nn(318 - 33 * kk);
    const room = wide
      ? `<defs><clipPath id="dwa-wh-flex-land"><rect x="0" y="2" width="212" height="170" rx="10"/></clipPath></defs><g class="dwa-land"><rect x="-40" y="-190" width="292" height="350" fill="#F4E9DB"/><circle cx="96" cy="78" r="76" fill="#EBDAC5"/>`
      : `<rect x="0" y="16" width="212" height="156" rx="10" fill="#F4EEE6"/><circle cx="90" cy="80" r="60" fill="#EBE1D4"/>`;
    const floor = wide
      ? `<rect x="-40" y="150" width="292" height="22" fill="#3B2A22"/></g><rect class="dwa-bg" x="-40" y="172" width="292" height="130" fill="#EAD9C4"/>`
      : `<path d="M0 150 L212 150 L212 162 Q212 172 202 172 L10 172 Q0 172 0 162 Z" fill="#3B2A22"/>`;
    return `${room}<defs><clipPath id="${id}S">${wide ? '<rect x="-40" y="-60" width="292" height="210"/>' : '<rect x="0" y="16" width="212" height="134" rx="10"/>'}</clipPath><clipPath id="${id}C"><path d="${arm}"/></clipPath></defs>
<g clip-path="url(#${id}S)"><g transform="${wide ? "translate(-42.7 -5.4) scale(0.37)" : "translate(-9 9.3) scale(0.335)"}">
<path d="${und}" fill="#CF8E72" stroke="#2A1912" stroke-width="18" stroke-linejoin="round"/>
<path d="${arm}" fill="none" stroke="#2A1912" stroke-width="18" stroke-linejoin="round"/><path d="${outer}" fill="none" stroke="#2A1912" stroke-width="18" stroke-linejoin="round"/>
<path d="${arm}" fill="#EDB194"/>
<g clip-path="url(#${id}C)">
<path d="M0 360 C120 330 250 380 330 360 C380 350 430 360 512 330 L512 512 L0 512 Z" fill="#CF8E72"/>
<path d="M330 150 C370 210 420 260 470 350 L512 340 L512 100 L380 90 Z" fill="#D99A7E"/>
<ellipse cx="250" cy="${hy}" rx="${nn(45 + 25 * kk)}" ry="${nn(10 + 8 * kk)}" transform="rotate(8 250 ${hy})" fill="#F9D3BC"/>
<ellipse cx="80" cy="${dy}" rx="40" ry="${nn(8 + 4 * kk)}" transform="rotate(-25 80 ${dy})" fill="#F9D3BC"/>
<ellipse cx="250" cy="90" rx="45" ry="10" fill="#F9D3BC" opacity="0.8"/></g></g></g>
${floor}${bar}<path transform="translate(188 40) scale(${f(ss)})" d="M0 -10 L2.4 -2.4 L10 0 L2.4 2.4 L0 10 L-2.4 2.4 L-10 0 L-2.4 -2.4 Z M-6 26 L-4.6 30 L-0.6 31.4 L-4.6 32.8 L-6 36.8 L-7.4 32.8 L-11.4 31.4 L-7.4 30 Z" fill="#F2C14E" fill-opacity="${full ? 1 : 0}" stroke="${INK}" stroke-width="1" stroke-opacity="${full ? 1 : 0}" stroke-linejoin="round" stroke-linecap="round"/>`;
  }

  function render(s, k) {
    const { f, clamp, out3, esc } = k;
    const n = s.tiers.length;
    const b = s.burst, age = b ? b.age : 1e9;
    const pa = b ? clamp((age - 260) / 520) : 1;
    const footA = b ? clamp((age - 120) / 480) : 1;
    const bursting = (i) => !!(b && b.index === i && age < 1300);
    const popOf = (i) => {
      if (!bursting(i)) return 1;
      const p = clamp(age / 520);
      return 1 + 0.4 * Math.sin(Math.PI * p) * (1 - 0.35 * p);
    };
    const sparks = (i, cx, cy, m, r0, r1, cols) => {
      if (!bursting(i)) return "";
      let o = "";
      for (let j = 0; j < m; j++) {
        const pr = clamp((age - (j % 2) * 40) / 560), a = (j / m) * Math.PI * 2 + 0.3, d0 = r0 + (r1 - r0) * out3(pr), L = 6 * (1 - pr) + 1.5;
        o += `<path d="M${f(cx + Math.cos(a) * d0)} ${f(cy + Math.sin(a) * d0)} L${f(cx + Math.cos(a) * (d0 + L))} ${f(cy + Math.sin(a) * (d0 + L))}" stroke="${cols[j % cols.length]}" stroke-width="2" stroke-linecap="round" fill="none" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(3)}"/>`;
      }
      return o;
    };
    const SWd = BAR / n;
    // Spread labels wider when there are few tiers; labels never touch.
    const SP = n > 1 ? Math.min(40, 176 / (n - 1)) : 0;
    const LW = n > 1 ? Math.min(36, SP - 3) : 36, LF = SP < 32 ? 11 : 12;
    let rays = "", labels = "";
    s.tiers.forEach((x, j) => {
      // Burst sparks rise from the tier's bar segment; labels sit in a centred row.
      rays += sparks(j, 41 + j * SWd + SWd / 2, 150, 8, 14, 26, [RED, "#FFC93C", INK]);
      const lx = 106 + (j - (n - 1) / 2) * SP;
      let st = `left:${f(lx - LW / 2)}px;width:${f(LW)}px;font-size:${LF}px;top:180px;transform-origin:center;transform:scale(${popOf(j).toFixed(3)});`;
      if (x.current) st += `color:${BG};background:${RED};border-radius:9px`;
      else if (x.reached) st += `color:${INK}`;
      else st += `color:${INK};opacity:${x.next ? (0.75 + 0.25 * pa).toFixed(2) : 0.55}`;
      labels += `<span class="dwa-lbl" style="${st}">${esc(x.label)}</span>`;
    });

    const confetti = confettiAt(s, k, 10, 224, 60, 55, [RED, "#FFC93C", INK, "#7FC8F8", "#F0508A"]);
    const head = b && age < 520 ? 1 + 0.18 * Math.sin(Math.PI * (age / 520)) : 1;
    const topLabel = s.tiers[n - 1].label;
    const headText = s.current ? `${esc(s.current.label)} off` : `Unlock ${esc(s.tiers[0].label)} off`;
    const foot = s.next
      ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span style="font-size:11px;line-height:1.4">more muscle at <b style="color:#B5301A">${esc(s.next.label)}</b></span>`
      : `<span class="dwa-max">Beast mode! ${esc(topLabel)} off</span><span style="font-size:10px;line-height:1.5">best price unlocked</span>`;

    return `<div class="dwa-card dwa-clear">${layer(scene(s, k, "dwa-wh-flex-", true))}
<div class="dwa-confetti">${confetti}</div>
<div class="dwa-head">
  <div style="display:flex;flex-direction:column"><span class="dwa-now" style="font-size:${s.current ? 30 : 18.6}px;transform:scale(${head.toFixed(3)})">${headText}</span><span class="dwa-sub">More muscle per tier</span></div>
  <span class="dwa-x" data-dwa-close><svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"><path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5"/></svg></span>
</div>
<div class="dwa-stage">
  <svg width="212" height="206" viewBox="0 0 212 206">
    ${rays}
  </svg>
  ${labels}
</div>
<div class="dwa-foot" style="opacity:${footA.toFixed(3)};transform:translateY(${(6 * (1 - out3(footA))).toFixed(1)}px)">${foot}</div>
</div>`;
  }

  // Closed state (no chip): a round badge with a progress ring holding a small copy of the arm scene.
  function mini(s, k) {
    const { f, clamp, out3, esc } = k;
    const b = s.burst, age = b ? b.age : 1e9;
    const cur = s.current ? s.index : -1;
    const bursting = cur >= 0 && !!(b && b.index === cur && age < 1300);
    const pop = bursting ? 1 + 0.4 * Math.sin(Math.PI * clamp(age / 520)) * (1 - 0.35 * clamp(age / 520)) : 1;
    let rays = "";
    if (bursting) {
      const cols = [RED, "#E8B04A", "#F0A8B8"];
      for (let j = 0; j < 10; j++) {
        const pr = clamp((age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    const head = b && age < 520 ? 1 + 0.18 * Math.sin(Math.PI * (age / 520)) : 1;
    // Progress ring: starts at the top and closes at the top tier, in the bar's colours.
    const C = 2 * Math.PI * 36, p = clamp(s.y(s.shown) / BAR);
    const ring = `<circle cx="38" cy="38" r="36" fill="none" stroke="#DDD5CB" stroke-width="4"/>` + (p > 0.005
      ? `<circle cx="38" cy="38" r="36" fill="none" stroke="${k.mix(HEAT, p)}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${(C * p).toFixed(1)} ${(C + 1).toFixed(1)}" transform="rotate(-90 38 38)"/>` : "");
    return `<span class="dwa-mbadge" style="transform:scale(${(bursting ? pop * 0.5 + 0.5 : 1).toFixed(3)})">
<svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true">
  <circle cx="38" cy="38" r="36" fill="${BG}"/>
  <clipPath id="dwa-wh-flex-mcc"><circle cx="38" cy="38" r="34"/></clipPath>
  <g clip-path="url(#dwa-wh-flex-mcc)"><rect x="0" y="0" width="76" height="76" fill="#EAE5DE" fill-opacity="0.35"/><g transform="translate(38 36) scale(0.42) translate(-84 -86)">${scene(s, k, "dwa-wh-flex-m")}</g></g>
  ${ring}
  ${rays}
</svg>
<span class="dwa-mconf">${confettiAt(s, k, 14, 48, 20, 26, [RED, "#E8B04A", "#F0A8B8", "#7FB3C8"])}</span>
<span class="dwa-mlbl" style="transform:translateX(-50%) scale(${head.toFixed(3)})">${esc(s.current ? s.current.label : "0%")} off</span>
</span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "wh-flex",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Anton&family=DM+Sans:wght@500;700&display=swap",
      base: 0,
      span: BAR,
      minGap: 18,
      idleMs: 0,
      render,
      mini,
      pill: () => ({ fill: RED, text: "#B5301A" }),
    });
  }

  window.DiscountWidgets.register("wh-flex", { mount });
})();
