/*
  Renderer: cl-fit ("The perfect fit", fashion).
  A woman on a bench holds out her foot. The high heel floats towards it as the
  cart fills and slides on at the top tier. Tier labels run along the bottom.
  Closed, the badge is a close-up of the foot and heel in a ring of tier segments.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#1A1A1A";
  const GOLD = "#B58E62";
  const HEAD = "'Jost',system-ui,sans-serif";

  const CSS = `
.dwa-cl-fit .dwa-card{position:relative;box-sizing:border-box;width:240px;padding:12px 14px;border-radius:24px;box-shadow:0 18px 40px rgba(30,22,10,.22);color:${INK};display:flex;flex-direction:column;gap:4px;font-family:'DM Sans',system-ui,sans-serif}
.dwa-cl-fit .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-cl-fit .dwa-head{display:flex;align-items:flex-start;justify-content:space-between;padding:2px 2px 6px;position:relative;z-index:2}
.dwa-cl-fit .dwa-now{font-family:${HEAD};font-weight:700;font-size:24px;line-height:1;transform-origin:left center;white-space:nowrap}
.dwa-cl-fit .dwa-pc{font-size:.68em;margin-left:.04em}
.dwa-cl-fit .dwa-x{width:28px;height:28px;margin:-4px -4px -4px 0;display:flex;align-items:center;justify-content:center;flex:none}
.dwa-cl-fit .dwa-x:hover{opacity:.7}
.dwa-cl-fit .dwa-view{position:relative;width:212px;height:206px}
.dwa-cl-fit .dwa-view>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-cl-fit .dwa-tier{position:absolute;top:178px;box-sizing:border-box;text-align:center;white-space:nowrap;font-family:${HEAD};font-weight:600;line-height:20px;border-radius:10px}
.dwa-cl-fit .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center;padding:0 2px}
.dwa-cl-fit .dwa-big{font-family:${HEAD};font-weight:700;font-size:19px;line-height:1.05;font-variant-numeric:tabular-nums}
.dwa-cl-fit .dwa-mini{color:${INK}}
.dwa-cl-fit .dwa-mbadge{position:relative;width:84px;height:84px;flex:none}
.dwa-cl-fit .dwa-mbadge>svg{position:absolute;left:0;top:0}
.dwa-cl-fit .dwa-mlbl{position:absolute;left:50%;top:69px;transform:translateX(-50%);min-width:34px;padding:2px 7px;box-sizing:border-box;border-radius:10px;background:${INK};color:#FFFFFF;text-align:center;white-space:nowrap;font-family:${HEAD};font-weight:700;font-size:12px;line-height:15px;box-shadow:0 0 0 2px #FBF8F3}
`;

  // The scene is painted to the card's edges and 22px past them, in stage units; it
  // hangs from the card's bottom edge. .dwa-bg parts go when the background is off.
  const layer = (art) => `<svg class="dwa-fill" viewBox="-36 -136 284 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${art}</svg>`;
  // A small shoe shop: a sage wall with a lit shelf, and a pale wooden floor.
  const SCENE = layer(`<defs><linearGradient id="dwaFitWall" gradientUnits="userSpaceOnUse" x1="0" y1="-55" x2="0" y2="156"><stop offset="0" stop-color="#CDDAD0"/><stop offset="1" stop-color="#E3EADF"/></linearGradient></defs><rect class="dwa-bg" x="-40" y="-190" width="292" height="470" fill="url(#dwaFitWall)"/><g class="dwa-bg"><path d="M112 156 V44 A44 44 0 0 1 200 44 V156 Z" fill="#F1F3E9"/><path d="M112 156 V44 A44 44 0 0 1 200 44 V156" fill="none" stroke="#B9C8BB" stroke-width="1.400"/>
<path d="M113 52 H199 M113 88 H199" stroke="#C6A880" stroke-width="2.600"/><path transform="translate(134 50.5) scale(1 1)" d="M-9 -9 C-10 -5 -9.500 -3 -8.500 0 H-7.500 L-6 -4 C-2 -3.500 0 0 4 0 H10 C11 -1 10 -2 8 -2.600 C3 -4 -4 -5 -9 -9 Z" fill="#C98E7E"/><path transform="translate(158 50.5) scale(1 1)" d="M-9 -9 C-10 -5 -9.500 -3 -8.500 0 H-7.500 L-6 -4 C-2 -3.500 0 0 4 0 H10 C11 -1 10 -2 8 -2.600 C3 -4 -4 -5 -9 -9 Z" fill="#A9B9A8"/><path transform="translate(181 50.5) scale(1 1)" d="M-9 -9 C-10 -5 -9.500 -3 -8.500 0 H-7.500 L-6 -4 C-2 -3.500 0 0 4 0 H10 C11 -1 10 -2 8 -2.600 C3 -4 -4 -5 -9 -9 Z" fill="#CDA66B"/><rect x="122" y="74" width="20" height="12.5" rx="1" fill="#E6CDB9"/><rect x="121" y="74" width="22" height="4" rx="1" fill="#D8B79F"/><rect x="146" y="78" width="18" height="8.5" rx="1" fill="#CBD7C8"/><rect x="145" y="78" width="20" height="4" rx="1" fill="#B4C5B3"/><rect x="170" y="70" width="18" height="16.5" rx="1" fill="#EBD9B4"/><rect x="169" y="70" width="20" height="4" rx="1" fill="#DBC38F"/>
<rect x="-40" y="150" width="292" height="8" fill="#F4F5EC"/><rect x="-40" y="158" width="292" height="140" fill="#EFDDC5"/><path d="M-40 158 H252" stroke="#CBAE88" stroke-width="1.400"/>
<path d="M-40 174 H252 M-40 204 H252 M84 158 V174 M172 158 V174" stroke="#DFC7A6" stroke-width="1"/></g>`);

  // Eased 0..1.
  const ez = (v) => {
    const c = Math.max(0, Math.min(1, v));
    return c * c * (3 - 2 * c);
  };

  // One pop for the tier that was just reached.
  function popOf(s, k, i) {
    const b = s.burst;
    if (!b || b.index !== i || b.age > 1300) return 1;
    const p = k.clamp(b.age / 520);
    return 1 + 0.4 * Math.sin(Math.PI * p) * (1 - 0.35 * p);
  }

  const number = (s, k) => {
    const label = s.current ? String(s.current.label) : "0%";
    // Only free shipping on offer: the host turns a plain "0%" into its texts.
    if (!s.current && !s.tiers.some((x) => x.discount)) return label;
    // Free shipping has no number; "10% + free shipping" keeps what follows the sign.
    const [n, after] = label.split("%");
    return after === undefined ? k.esc(label) : `${k.esc(n)}<span class="dwa-pc">%</span>${after}`;
  };

  // Where the heel, leg and head are for this cart. The heel starts `START` px away
  // from the foot; `rem` is the distance left.
  function pose(s, k, START = 63) {
    const f = k.f, t = s.reduceMotion ? 0 : s.t, fu = s.progress;
    const KX = 80, KY = 99;
    const rem = START * (1 - fu), on = ez((fu - 0.985) / 0.015);
    const q = (x, y) => f(KX + x) + " " + f(KY + y);
    const kick = Math.sin(t * 0.0025) * 2.5 * on;
    // The foot points down to let the heel on, then relaxes.
    const ptS = 9 * ez(rem / 13), ptF = ptS * (1 - ez((rem - 17) / 20));
    const legAt = (p) => "rotate(" + f(-12 - p * 0.5) + " 92 106)";
    const footAt = (p) => "translate(139.3 146) rotate(-22) scale(1.1) rotate(" + f(kick + 12 + p) + " -9.5 -20)";
    // A point of the foot, in leg coordinates, so the leg's outline follows the foot.
    const FP = (x, y) => {
      const r = ((kick + 12 + ptF) * Math.PI) / 180, a = (-22 * Math.PI) / 180, dx = x + 9.5, dy = y + 20;
      const x1 = 1.1 * (dx * Math.cos(r) - dy * Math.sin(r) - 9.5), y1 = 1.1 * (dx * Math.sin(r) + dy * Math.cos(r) - 20);
      return f(139.3 + x1 * Math.cos(a) - y1 * Math.sin(a)) + " " + f(146 + x1 * Math.sin(a) + y1 * Math.cos(a)) + " ";
    };
    const soft = ez((rem - 14) / 22), bob = Math.sin(t * 0.0019) * 2.4 * soft, tilt = Math.sin(t * 0.0019 - 0.9) * 2 * soft;
    return {
      flyX: f(208 - START * fu),
      fitO: ez((fu - 0.86) / 0.14).toFixed(2),
      legTf: legAt(ptF),
      footTf: footAt(ptF),
      flyTf: "translate(" + rem.toFixed(2) + " " + bob.toFixed(2) + ") " + legAt(ptS) + " " + footAt(ptS) + " rotate(" + (-20 * ez(rem / 14) + tilt).toFixed(2) + " 15 -2.5)",
      legD: "M99.6 103.6 C108 108.6 " + FP(-13.2, -26.8) + FP(-8, -21.6) + "C" + FP(-4.2, -17.8) + FP(0, -12) + FP(6, -8.4) + "C" + FP(9, -6.7) + FP(12, -5.3) + FP(15, -3.9) + "C" + FP(16.5, -3.1) + FP(16, -1.8) + FP(13.5, -1.8) + "L" + FP(3, -1.8) + "C" + FP(-2, -2.1) + FP(-6, -6.2) + FP(-10, -7.7) + "C" + FP(-12.6, -8.4) + FP(-14.9, -9.4) + FP(-15, -12) + "C" + FP(-15.1, -14.8) + FP(-15.4, -16.4) + FP(-17.4, -18.8) + "C" + FP(-22, -23.6) + "103 126 88 113 Z",
      thighD: "M18 86 L45.4 86 C52 86 " + q(-14, -10.5) + " " + q(-3, -10.5) + " C" + q(4, -10.4) + " " + q(9, -6.5) + " " + q(13, -2.5) + " L" + q(22.3, 5.2) + " L" + q(12, 19.6) + " L" + q(-5, 9.6) + " C" + q(-14, 8) + " 52 107 44 107 L22 107 C10 107 11 95 18 86 Z",
      thighH: "M46 91.5 C54 91 " + q(-16, -6) + " " + q(-5, -5.5),
      headTf: "translate(34 29.5) rotate(" + f(8 + 5 * fu + Math.sin(t * 0.0016)) + ") scale(1.1) translate(-51 -25.5)",
    };
  }

  const DEFS = `<defs>
<linearGradient id="dwa-cl-fit-Shoe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7A5240"/><stop offset="0.5" stop-color="#4A3024"/><stop offset="1" stop-color="#26160F"/></linearGradient>
<linearGradient id="dwa-cl-fit-Gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6E3A8"/><stop offset="0.5" stop-color="#C9A25A"/><stop offset="1" stop-color="#8F6B2E"/></linearGradient>
<linearGradient id="dwa-cl-fit-Skin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#DDB394"/><stop offset="0.45" stop-color="#F3D6BF"/><stop offset="1" stop-color="#E9C2A5"/></linearGradient>
<radialGradient id="dwa-cl-fit-Shadow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#2A1A10" stop-opacity="0.32"/><stop offset="1" stop-color="#2A1A10" stop-opacity="0"/></radialGradient>
<radialGradient id="dwa-cl-fit-Glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#F6DFA0" stop-opacity="0.9"/><stop offset="1" stop-color="#F6DFA0" stop-opacity="0"/></radialGradient>
<linearGradient id="dwa-cl-fit-Tr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A3A3F"/><stop offset="1" stop-color="#2E2327"/></linearGradient>
</defs>`;
  // The flying heel: the part behind the foot and the part over it.
  const SHOE_BACK = `<path d="M-15.6 -8.4 L-14.7 0 L-12.7 0 L-9.8 -7.3 C-11.5 -6.8 -13.6 -7 -15.6 -8.4 Z" fill="url(#dwa-cl-fit-Gold)" stroke="#1A1A1A" stroke-width="0.4" stroke-linejoin="round"/><path d="M6 -7.6 C2 -5.6 -4.5 -5.8 -8.5 -8.6 C-4 -9.3 2 -8.8 6 -7.6 Z" fill="#EBD3B8" stroke="#1A1A1A" stroke-width="0.35" stroke-linejoin="round"/>`;
  const SHOE_FRONT = `<path d="M-15 -15.5 C-16.3 -12.5 -16.2 -10 -15.6 -8.2 C-13.5 -7 -11.5 -7 -10 -7.4 C-6 -6 -2 -1.6 3 -1.3 L15.2 -1.3 C17.4 -1.3 18.2 -2 17.2 -2.9 C13.5 -5 10 -6.8 6 -7.6 C2 -5.6 -4.5 -5.8 -8.5 -8.6 C-11.5 -10.6 -13 -13.6 -15 -15.5 Z" fill="url(#dwa-cl-fit-Shoe)" stroke="#1A1A1A" stroke-width="0.45" stroke-linejoin="round"/><path d="M-10 -6.9 C-6 -5.4 -2 -0.8 3 -0.5 L15.6 -0.5" fill="none" stroke="url(#dwa-cl-fit-Gold)" stroke-width="0.9" stroke-linecap="round"/><path d="M-14.6 -13.4 C-15.3 -11.6 -15.2 -10 -14.8 -8.8 M9.5 -4.8 Q13 -3.6 15.8 -2.6" fill="none" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="0.6" stroke-linecap="round"/><path d="M8 -6.2 L5 -8.6 L5.4 -4.6 Z M8 -6.2 L11 -8.2 L10.4 -4.4 Z" fill="url(#dwa-cl-fit-Gold)" stroke="#1A1A1A" stroke-width="0.3" stroke-linejoin="round"/><circle cx="8" cy="-6.2" r="0.8" fill="#8F6B2E"/>`;

  const scene = (p) => `${DEFS}
<ellipse cx="56" cy="167" rx="62" ry="5" fill="url(#dwa-cl-fit-Shadow)"/>
<ellipse cx="${p.flyX}" cy="167.5" rx="24" ry="3" fill="url(#dwa-cl-fit-Shadow)" opacity="0.6"/>
<ellipse cx="142" cy="124" rx="42" ry="32" fill="url(#dwa-cl-fit-Glow)" opacity="${p.fitO}"/>
<path d="M12 110 L5 166 M48 110 L54 166" stroke="#B87F42" stroke-width="4.6" stroke-linecap="round"/><path d="M9 142 L51 142" stroke="#B87F42" stroke-width="2.8"/><path d="M12 110 L5 166 M48 110 L54 166" stroke="#E0B173" stroke-width="1.8" stroke-linecap="round"/>
<path d="M77 119 C75 129 69 134.5 67.8 141 C67.8 142.6 68.6 144.4 69.6 146 L61.4 146 C61.6 144 61.8 142.6 61.7 141 C61.6 133 64.4 126 65.6 116 Z" fill="#DDB596"/>
<g transform="translate(76 166) scale(1.1)"><path d="M-15.6 -8.4 L-14.7 0 L-12.7 0 L-9.8 -7.3 C-11.5 -6.8 -13.6 -7 -15.6 -8.4 Z" fill="url(#dwa-cl-fit-Gold)" stroke="#1A1A1A" stroke-width="0.4" stroke-linejoin="round"/><path d="M6 -7.6 C2 -5.6 -4.5 -5.8 -8.5 -8.6 C-4 -9.3 2 -8.8 6 -7.6 Z" fill="#EBD3B8" stroke="#1A1A1A" stroke-width="0.35" stroke-linejoin="round"/><path d="M-13 -22.6 C-12.9 -18 -14.8 -15 -14.8 -12 C-14.8 -9 -12.5 -8.2 -10 -7.8 C-6 -6.4 -2 -2.1 3 -1.8 L13.5 -1.8 C16 -1.8 16.5 -3.1 15 -3.9 C12 -5.3 9 -6.7 6 -8.4 C1 -11.2 -4.6 -15.4 -7.6 -21.6 Z" fill="#DDB596"/><path d="M-15 -15.5 C-16.3 -12.5 -16.2 -10 -15.6 -8.2 C-13.5 -7 -11.5 -7 -10 -7.4 C-6 -6 -2 -1.6 3 -1.3 L15.2 -1.3 C17.4 -1.3 18.2 -2 17.2 -2.9 C13.5 -5 10 -6.8 6 -7.6 C2 -5.6 -4.5 -5.8 -8.5 -8.6 C-11.5 -10.6 -13 -13.6 -15 -15.5 Z" fill="url(#dwa-cl-fit-Shoe)" stroke="#1A1A1A" stroke-width="0.45" stroke-linejoin="round"/><path d="M-10 -6.9 C-6 -5.4 -2 -0.8 3 -0.5 L15.6 -0.5" fill="none" stroke="url(#dwa-cl-fit-Gold)" stroke-width="0.9" stroke-linecap="round"/><path d="M-14.6 -13.4 C-15.3 -11.6 -15.2 -10 -14.8 -8.8 M9.5 -4.8 Q13 -3.6 15.8 -2.6" fill="none" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="0.6" stroke-linecap="round"/><path d="M8 -6.2 L5 -8.6 L5.4 -4.6 Z M8 -6.2 L11 -8.2 L10.4 -4.4 Z" fill="url(#dwa-cl-fit-Gold)" stroke="#1A1A1A" stroke-width="0.3" stroke-linejoin="round"/><circle cx="8" cy="-6.2" r="0.8" fill="#8F6B2E"/></g>
<path d="M56 98 L82 94 C86 98 85 106 79.4 123.6 L63.4 119.4 C65 112 63 108 56 106 Z" fill="#2A1F23"/>
<rect x="2" y="106" width="58" height="7.5" rx="3.7" fill="#D9A35F" stroke="#9A672F" stroke-width="0.8"/><path d="M7 108.3 L54 108.3" stroke="#F3D2A0" stroke-width="1.3" stroke-linecap="round"/>
<g transform="${p.flyTf}">${SHOE_BACK}</g>
<g transform="${p.legTf}"><path d="${p.legD}" fill="#EFCDB2"/><g transform="${p.footTf}"><path d="M14.2 -3.8 C15.4 -3.6 16 -2.9 15.8 -2.4 C15 -2.5 14.4 -3 14.2 -3.8 Z" fill="#9E2F3A"/></g></g>
<path d="M29.5 24 L38.5 27 C38 32 38.6 36 41 39 L26 41 C29 36 30 31 29.5 24 Z" fill="#E2B999"/>
<path d="M28 37 C21 39 17 47 17 57 C17 68 21 77 18 92 L46 92 C45 84 42 78 42.6 72 C43.2 67 46.4 63 46.4 57 C46.4 49 43 40 38.6 37 C35 39.4 31 39.4 28 37 Z" fill="#F1E7D8" stroke="#BFAE95" stroke-width="0.8" stroke-linejoin="round"/>
<path d="M27.6 37 C31 39.8 35.6 39.8 39 37" fill="none" stroke="#BFAE95" stroke-width="1.8" stroke-linecap="round"/>
<path d="${p.thighD}" fill="url(#dwa-cl-fit-Tr)"/><path d="${p.thighH}" fill="none" stroke="#FFFFFF" stroke-opacity="0.14" stroke-width="2.2" stroke-linecap="round"/>
<path d="M22.6 97 C25.6 97 27.4 99.4 28.6 101.6 C30.6 103 33.4 103.6 34.6 105 C34 106.4 30 106.6 26.6 106.2 C23 105.6 21.4 101 20.4 97.6 Z" fill="#EFCDB2"/>
<path d="M29.6 47 C25.6 56 22.4 65 22 73 C21.6 81 22 90 22.8 97.6" fill="none" stroke="#BFAE95" stroke-width="9.6" stroke-linejoin="round"/><path d="M29.8 46 C25.6 56 22.4 65 22 73 C21.6 81 22 90 22.8 97" fill="none" stroke="#FAF3E8" stroke-width="8.2" stroke-linecap="butt" stroke-linejoin="round"/><circle cx="29.6" cy="46" r="4.3" fill="#FAF3E8"/>
<g transform="${p.headTf}"><circle cx="39.5" cy="13" r="6" fill="#3A251B"/>
<path d="M46 13 C47 7.5 53 4.8 58 7 C61.4 8.6 62.4 11.6 62.4 14 C62.6 15.6 64.6 17.6 64.4 18.6 C64.2 19.4 63 19.4 62.8 19.8 C63.2 20.8 63 21.4 62.4 21.8 C62.8 22.6 62.4 23 62 23.6 C62 26 60 27.2 57 26.6 C52 27.6 46 24 46 13 Z" fill="#EFCDB2"/>
<path d="M61.6 12.4 C59 11.6 57 9.8 56 8.8 C55 13 53 16 51.6 21 C48.6 24.6 45 23.6 43.4 20 C41 13 44 5 51.6 3.4 C57.6 2.4 62 6 61.6 12.4 Z" fill="#4A3024"/>
<path d="M45.6 9 C48 6 52 5 55.6 5.6" fill="none" stroke="#8A6049" stroke-width="1.1" stroke-linecap="round"/>
<path d="M58.6 16 C59.6 16.8 60.8 16.8 61.6 16.2" fill="none" stroke="#3A251B" stroke-width="0.9" stroke-linecap="round"/><path d="M60.6 21.8 L62.6 21.6" stroke="#B4473F" stroke-width="1.1" stroke-linecap="round"/><circle cx="52.4" cy="20.6" r="1.1" fill="#D9B877" stroke="#8F6B2E" stroke-width="0.4"/>
</g>
<g transform="${p.flyTf}">${SHOE_FRONT}</g>`;

  // Top-tier confetti, launched across the card.
  function confetti(s, k) {
    if (!s.top || s.burst.age > 2600) return "";
    const age = s.burst.age, cols = [GOLD, INK, "#FFFFFF", "#E8D3A8", "#F0508A", "#4A8CFF"], r = k.rnd;
    let o = "";
    for (let i = 0; i < 50; i++) {
      const tt = Math.max(0, age - r(i, 9) * 90);
      const x = 10 + r(i, 1) * 220 + (r(i, 2) - 0.5) * 0.34 * tt;
      const y = 60 + (-0.22 - r(i, 3) * 0.3) * tt + 0.5 * 0.00055 * tt * tt;
      const rot = r(i, 4) * 360 + tt * 0.4 * (i % 2 ? 1 : -1);
      const op = tt < 1700 ? 1 : Math.max(0, 1 - (tt - 1700) / 700), w = 5 + Math.round(r(i, 7) * 4);
      o += `<span style="position:absolute;left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;width:${w}px;height:${w + 3}px;border-radius:2px;background:${cols[i % cols.length]};box-shadow:inset 0 0 0 1px rgba(0,0,0,.25);opacity:${op.toFixed(2)};transform:rotate(${rot.toFixed(0)}deg)"></span>`;
    }
    return o;
  }

  function render(s, k) {
    const { f, clamp, esc } = k, n = s.tiers.length, age = s.burst ? s.burst.age : 1e9;
    const head = age < 520 ? 1 + 0.18 * Math.sin(Math.PI * (age / 520)) : 1;

    // Labels sit evenly, however many tiers there are; many or long ones get smaller type.
    const step = n > 1 ? 168 / (n - 1) : 0, w = n > 1 ? Math.min(44, step + 2) : 44;
    const longest = Math.max(...s.tiers.map((x) => String(x.label).length));
    const size = Math.min(12, (w - 6) / (longest * 0.55));
    const tiers = s.tiers.map((x, i) => {
      const cx = n > 1 ? 22 + step * i : 190;
      const look = x.current ? `color:#FFFFFF;background:${INK}` : x.reached ? "color:#6E4E1C" : `opacity:${x.next ? 0.8 : 0.55}`;
      return `<span class="dwa-tier" style="left:${f(cx - w / 2)}px;width:${f(w)}px;font-size:${f(size)}px;transform:scale(${popOf(s, k, i).toFixed(3)});${look}">${esc(x.label)}</span>`;
    }).join("");

    const foot = s.next
      ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span style="font-size:11px;line-height:1.4">flies the shoe to <b>${esc(s.next.label)} off</b></span>`
      : `<span class="dwa-big" style="font-size:17px">Perfect fit. ${esc(s.current ? s.current.label : "")} off</span><span style="font-size:11px;line-height:1.4">best price unlocked</span>`;

    return `<div class="dwa-card dwa-clear">${SCENE}
<div class="dwa-confetti">${confetti(s, k)}</div>
<div class="dwa-head">
  <span class="dwa-now" style="transform:scale(${head.toFixed(3)})">${number(s, k)} off</span>
  <span class="dwa-x" data-dwa-close><svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"><path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5"/></svg></span>
</div>
<div class="dwa-view">
<svg width="212" height="206" viewBox="0 0 212 206" aria-hidden="true">
${scene(pose(s, k))}
</svg>
${tiers}
</div>
<div class="dwa-foot" style="opacity:${clamp((age - 120) / 480).toFixed(2)}">${foot}</div>
</div>`;
  }

  // Closed: a close-up of the card. The foot reaches out, the heel floats in
  // with the cart and slides on at the top tier, trailing gold sparkles. The
  // rim is a ring with one segment per tier.
  const STAR = "M0 -4 Q0.5 -0.5 4 0 Q0.5 0.5 0 4 Q-0.5 0.5 -4 0 Q-0.5 -0.5 0 -4 Z";
  const M_DEFS = DEFS.replace(/dwa-cl-fit-/g, "dwa-cl-fit-m"), M_BACK = SHOE_BACK.replace(/dwa-cl-fit-/g, "dwa-cl-fit-m"), M_FRONT = SHOE_FRONT.replace(/dwa-cl-fit-/g, "dwa-cl-fit-m");

  function mini(s, k) {
    const { f, clamp, out3, esc } = k, t = s.reduceMotion ? 0 : s.t, n = s.tiers.length, R = 36;
    const full = 360 / n, pad = n > 1 ? Math.min(4, full / 6) : 0;
    const age = s.burst ? s.burst.age : 1e9;
    const at = (deg) => [38 + R * Math.cos((deg * Math.PI) / 180), 38 + R * Math.sin((deg * Math.PI) / 180)];
    const arc = (a0, a1) => {
      a1 = Math.min(a1, a0 + 359.9);
      const [x0, y0] = at(a0), [x1, y1] = at(a1);
      return `M${f(x0)} ${f(y0)} A${R} ${R} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${f(x1)} ${f(y1)}`;
    };
    let ring = "";
    s.tiers.forEach((x, i) => {
      const from = i ? s.tiers[i - 1].threshold : 0;
      const p = clamp((s.shown - from) / (x.threshold - from || 1));
      const a0 = -90 + i * full + pad, a1 = a0 + full - 2 * pad;
      const hit = s.burst && s.burst.index === i ? 1.6 * Math.sin(Math.PI * clamp(age / 600)) : 0;
      ring += `<path d="${arc(a0, a1)}" stroke="#E2D5C6" stroke-width="3.4"/>`;
      if (p > 0.01) ring += `<path d="${arc(a0, a0 + (a1 - a0) * p)}" stroke="${GOLD}" stroke-width="${f(3.4 + hit)}"/>`;
    });

    const p = pose(s, k, 30), rem = 30 * (1 - s.progress);
    const star = (x, y, r, o) => `<path d="${STAR}" transform="translate(${f(x)} ${f(y)}) scale(${r.toFixed(2)})" fill="#C9A25A" fill-opacity="${o.toFixed(2)}"/>`;
    const tw = (i) => 0.5 + 0.5 * Math.sin(t * 0.004 + i * 2.1);
    let stars = "";
    // Sparkles over the heel, and around the foot once it is on.
    [[168, 122, 1.2], [180, 131, 0.8], [158, 113, 0.75]].forEach((q, i) => (stars += star(q[0] + rem * 0.55, q[1], q[2] * (0.6 + 0.5 * tw(i)), 0.45 + 0.55 * tw(i))));
    if (s.maxed) [[126, 158, 1.1], [176, 154, 1.2], [140, 106, 1]].forEach((q, i) => (stars += star(q[0], q[1], q[2] * (0.6 + 0.6 * tw(i + 4)), 0.5 + 0.5 * tw(i + 4))));
    if (age < 900) {
      const pr = out3(age / 900);
      for (let j = 0; j < 9; j++) {
        const a = (j / 9) * Math.PI * 2 + 0.3, r = 14 + 26 * pr;
        stars += star(152 + rem + Math.cos(a) * r, 140 + Math.sin(a) * r, 1.3 * (1 - pr) + 0.3, 1 - pr);
      }
    }
    const pop = s.burst ? popOf(s, k, s.burst.index) * 0.4 + 0.6 : 1;
    return `<span class="dwa-mbadge" style="transform:scale(${pop.toFixed(3)})"><svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true">${M_DEFS}
<clipPath id="dwa-cl-fit-mclip"><circle cx="38" cy="38" r="35"/></clipPath>
<radialGradient id="dwa-cl-fit-mbg" cx="0.5" cy="0.45" r="0.55"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#F3E8DD"/></radialGradient>
<circle cx="38" cy="38" r="36" fill="url(#dwa-cl-fit-mbg)"/>
<g clip-path="url(#dwa-cl-fit-mclip)"><g transform="translate(38 34) scale(0.82) translate(${f(-139 - rem * 0.42)} -129)">
<ellipse cx="146" cy="136" rx="40" ry="34" fill="url(#dwa-cl-fit-mGlow)" opacity="${p.fitO}"/>
<g transform="${p.flyTf}">${M_BACK}</g>
<g transform="${p.legTf}"><path d="${p.legD}" fill="#EFCDB2" stroke="#C99F80" stroke-width="0.9" stroke-linejoin="round"/></g>
<path d="${p.thighD}" fill="url(#dwa-cl-fit-mTr)"/>
<g transform="${p.flyTf}">${M_FRONT}</g>
${stars}</g></g>
<g fill="none" stroke-linecap="round">${ring}</g></svg><span class="dwa-mlbl">${s.current ? esc(s.current.label) : "0%"} off</span></span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "cl-fit",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;700&family=Jost:wght@600;700&display=swap",
      idleMs: 60, // the heel floats, so it needs more frames than most
      render,
      pill: () => ({ fill: GOLD, text: INK }),
      mini,
    });
  }

  window.DiscountWidgets.register("cl-fit", { mount });
})();
