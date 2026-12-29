/*
  Renderer: hg-tomato ("Ripen the tomatoes" theme of the Home & garden widget).
  A tomato plant in a terracotta pot. The plant grows with the
  cart, its tomatoes ripen from the bottom up, and a ladybug climbs the cane
  past one tick per tier. The garden behind it is painted to the card's edges,
  with the texts on top of it. The closed badge is the same plant in small.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#1F2A18";
  const BG = "#FBF5E6";
  const RED = "#A82A14";
  const SERIF = "'Fraunces',Georgia,serif";

  // The open card is 15% smaller than the host's usual .85, so its small texts are drawn larger.
  const CSS = `
.dwa-hg-tomato .dwa-card{zoom:.7225;position:relative;box-sizing:border-box;width:236px;padding:14px 16px 12px;border-radius:24px;box-shadow:0 18px 40px rgba(60,45,15,.28);color:${INK};display:flex;flex-direction:column;gap:6px;overflow:visible;font-family:'Work Sans',system-ui,sans-serif}
.dwa-hg-tomato .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-hg-tomato .dwa-confetti span{position:absolute}
.dwa-hg-tomato .dwa-scene{position:absolute;left:0;top:0;width:100%;height:100%;border-radius:24px;overflow:hidden}
.dwa-hg-tomato .dwa-head{display:flex;align-items:flex-start;justify-content:space-between;position:relative;z-index:2}
.dwa-hg-tomato .dwa-now{font-family:${SERIF};font-style:italic;font-weight:700;font-size:26px;line-height:.95;transform-origin:left center;white-space:nowrap}
.dwa-hg-tomato .dwa-x{width:28px;height:28px;margin:-4px -6px 0 0;display:flex;align-items:center;justify-content:center}
.dwa-hg-tomato .dwa-x:hover{opacity:.7}
.dwa-hg-tomato .dwa-stage{position:relative;width:208px;height:208px;margin:0 -2px}
.dwa-hg-tomato .dwa-stage>svg{position:absolute;left:0;top:0}
.dwa-hg-tomato .dwa-next{position:absolute;min-width:32px;height:18px;padding:0 5px;box-sizing:border-box;border-radius:8px;text-align:center;font-size:12px;line-height:18px;font-weight:700;color:${INK};background:#F7D774;box-shadow:0 1px 0 rgba(120,80,10,.25);white-space:nowrap}
.dwa-hg-tomato .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center}
.dwa-hg-tomato .dwa-big{font-family:${SERIF};font-style:italic;font-weight:700;font-size:20px;line-height:1;white-space:nowrap}
.dwa-hg-tomato .dwa-small{font-size:14px;line-height:1.35}
.dwa-hg-tomato .dwa-mbadge{position:relative;width:84px;height:84px;flex:none;display:block;color:${INK}}
.dwa-hg-tomato .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-hg-tomato .dwa-mlbl{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:${INK};color:#FFFFFF;text-align:center;font-family:${SERIF};font-size:13px;line-height:15px;transform:translateX(-50%);box-shadow:0 0 0 2px ${BG};white-space:nowrap}
`;

  // The plant drawing with {{holes}} for everything that moves.
  const PLANT = "<path d=\"M118 160 L141 12\" fill=\"none\" stroke=\"#B98F4A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M118 160 L141 12\" fill=\"none\" stroke=\"#E4C98A\" stroke-width=\"0.9\" stroke-linecap=\"round\"/>{{TICKS}}<g transform=\"{{swayTf}}\"><path d=\"M92 156 L90.5 140 L91 126 L93 110 L94.5 94 L94 78 L93 62 L93 46 L94.5 30 L95.5 22\" fill=\"none\" stroke=\"#2E5A2B\" stroke-width=\"4.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"{{stemDash}}\"/><path d=\"M92 156 L90.5 140 L91 126 L93 110 L94.5 94 L94 78 L93 62 L93 46 L94.5 30 L95.5 22\" fill=\"none\" stroke=\"#6CA653\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"{{stemDash}}\"/><g transform=\"{{ts.t0}}\"><path d=\"M66 142.5 Q66 134.5 90.8 131.5\" fill=\"none\" stroke=\"#3E7A36\" stroke-width=\"1.3\" stroke-linecap=\"round\"/></g><g transform=\"{{ts.t1}}\"><path d=\"M79 130.5 Q79 122.5 91.8 119.5\" fill=\"none\" stroke=\"#3E7A36\" stroke-width=\"1.3\" stroke-linecap=\"round\"/></g><g transform=\"{{ts.t2}}\"><path d=\"M117 127.8 Q117 119.8 92.2 116.8\" fill=\"none\" stroke=\"#3E7A36\" stroke-width=\"1.3\" stroke-linecap=\"round\"/></g><g transform=\"{{ts.t3}}\"><path d=\"M60 108 Q60 100 94.2 97\" fill=\"none\" stroke=\"#3E7A36\" stroke-width=\"1.3\" stroke-linecap=\"round\"/></g><g transform=\"{{ts.t4}}\"><path d=\"M74 99 Q74 91 94.3 88\" fill=\"none\" stroke=\"#3E7A36\" stroke-width=\"1.3\" stroke-linecap=\"round\"/></g><g transform=\"{{ts.t5}}\"><path d=\"M122 95.4 Q122 87.4 94.2 84.4\" fill=\"none\" stroke=\"#3E7A36\" stroke-width=\"1.3\" stroke-linecap=\"round\"/></g><g transform=\"{{ts.t6}}\"><path d=\"M108 78 Q108 70 93.3 67\" fill=\"none\" stroke=\"#3E7A36\" stroke-width=\"1.3\" stroke-linecap=\"round\"/></g><g transform=\"{{ts.t7}}\"><path d=\"M70 70.4 Q70 62.4 93 59.4\" fill=\"none\" stroke=\"#3E7A36\" stroke-width=\"1.3\" stroke-linecap=\"round\"/></g><g transform=\"{{ts.t8}}\"><path d=\"M84 53 Q84 45 93.4 42\" fill=\"none\" stroke=\"#3E7A36\" stroke-width=\"1.3\" stroke-linecap=\"round\"/></g><g transform=\"{{br.b0}}\"><path d=\"M90.7 142 Q78.7 140.5 67.9 134.6\" fill=\"none\" stroke=\"#3E7A36\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><g transform=\"translate(78.1 137.4) rotate(225) scale(0.5)\"><path d=\"M0 0 C4 -6 8 -3 10 -7 C13 -4 16 -8 19 -5 C22 -6 25 -2 28 0 C25 2 22 6 19 5 C16 8 13 4 10 7 C8 3 4 6 0 0 Z\" fill=\"#6CA653\" stroke=\"#2E5A2B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1 0 L25 0 M9 0 l3 -4 M9 0 l3 4 M17 0 l3 -3.4 M17 0 l3 3.4\" fill=\"none\" stroke=\"#2E5A2B\" stroke-opacity=\"0.55\" stroke-width=\"0.7\" stroke-linecap=\"round\"/></g><g transform=\"translate(78.1 137.4) rotate(110) scale(0.5)\"><path d=\"M0 0 C4 -6 8 -3 10 -7 C13 -4 16 -8 19 -5 C22 -6 25 -2 28 0 C25 2 22 6 19 5 C16 8 13 4 10 7 C8 3 4 6 0 0 Z\" fill=\"#4F8C42\" stroke=\"#2E5A2B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1 0 L25 0 M9 0 l3 -4 M9 0 l3 4 M17 0 l3 -3.4 M17 0 l3 3.4\" fill=\"none\" stroke=\"#2E5A2B\" stroke-opacity=\"0.55\" stroke-width=\"0.7\" stroke-linecap=\"round\"/></g><g transform=\"translate(67.9 134.6) rotate(170) scale(0.9)\"><path d=\"M0 0 C4 -6 8 -3 10 -7 C13 -4 16 -8 19 -5 C22 -6 25 -2 28 0 C25 2 22 6 19 5 C16 8 13 4 10 7 C8 3 4 6 0 0 Z\" fill=\"#5E9B4A\" stroke=\"#2E5A2B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1 0 L25 0 M9 0 l3 -4 M9 0 l3 4 M17 0 l3 -3.4 M17 0 l3 3.4\" fill=\"none\" stroke=\"#2E5A2B\" stroke-opacity=\"0.55\" stroke-width=\"0.7\" stroke-linecap=\"round\"/></g></g><g transform=\"{{br.b1}}\"><path d=\"M90.9 128 Q102.9 126.2 113.2 119\" fill=\"none\" stroke=\"#3E7A36\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><g transform=\"translate(103.2 122.4) rotate(-49) scale(0.5)\"><path d=\"M0 0 C4 -6 8 -3 10 -7 C13 -4 16 -8 19 -5 C22 -6 25 -2 28 0 C25 2 22 6 19 5 C16 8 13 4 10 7 C8 3 4 6 0 0 Z\" fill=\"#4F8C42\" stroke=\"#2E5A2B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1 0 L25 0 M9 0 l3 -4 M9 0 l3 4 M17 0 l3 -3.4 M17 0 l3 3.4\" fill=\"none\" stroke=\"#2E5A2B\" stroke-opacity=\"0.55\" stroke-width=\"0.7\" stroke-linecap=\"round\"/></g><g transform=\"translate(103.2 122.4) rotate(66) scale(0.5)\"><path d=\"M0 0 C4 -6 8 -3 10 -7 C13 -4 16 -8 19 -5 C22 -6 25 -2 28 0 C25 2 22 6 19 5 C16 8 13 4 10 7 C8 3 4 6 0 0 Z\" fill=\"#5E9B4A\" stroke=\"#2E5A2B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1 0 L25 0 M9 0 l3 -4 M9 0 l3 4 M17 0 l3 -3.4 M17 0 l3 3.4\" fill=\"none\" stroke=\"#2E5A2B\" stroke-opacity=\"0.55\" stroke-width=\"0.7\" stroke-linecap=\"round\"/></g><g transform=\"translate(113.2 119) rotate(6) scale(0.9)\"><path d=\"M0 0 C4 -6 8 -3 10 -7 C13 -4 16 -8 19 -5 C22 -6 25 -2 28 0 C25 2 22 6 19 5 C16 8 13 4 10 7 C8 3 4 6 0 0 Z\" fill=\"#6CA653\" stroke=\"#2E5A2B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1 0 L25 0 M9 0 l3 -4 M9 0 l3 4 M17 0 l3 -3.4 M17 0 l3 3.4\" fill=\"none\" stroke=\"#2E5A2B\" stroke-opacity=\"0.55\" stroke-width=\"0.7\" stroke-linecap=\"round\"/></g></g><g transform=\"{{br.b2}}\"><path d=\"M92.8 112 Q79.8 109.7 69.4 100.6\" fill=\"none\" stroke=\"#3E7A36\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><g transform=\"translate(79.9 104.9) rotate(233) scale(0.5)\"><path d=\"M0 0 C4 -6 8 -3 10 -7 C13 -4 16 -8 19 -5 C22 -6 25 -2 28 0 C25 2 22 6 19 5 C16 8 13 4 10 7 C8 3 4 6 0 0 Z\" fill=\"#5E9B4A\" stroke=\"#2E5A2B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1 0 L25 0 M9 0 l3 -4 M9 0 l3 4 M17 0 l3 -3.4 M17 0 l3 3.4\" fill=\"none\" stroke=\"#2E5A2B\" stroke-opacity=\"0.55\" stroke-width=\"0.7\" stroke-linecap=\"round\"/></g><g transform=\"translate(79.9 104.9) rotate(118) scale(0.5)\"><path d=\"M0 0 C4 -6 8 -3 10 -7 C13 -4 16 -8 19 -5 C22 -6 25 -2 28 0 C25 2 22 6 19 5 C16 8 13 4 10 7 C8 3 4 6 0 0 Z\" fill=\"#6CA653\" stroke=\"#2E5A2B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1 0 L25 0 M9 0 l3 -4 M9 0 l3 4 M17 0 l3 -3.4 M17 0 l3 3.4\" fill=\"none\" stroke=\"#2E5A2B\" stroke-opacity=\"0.55\" stroke-width=\"0.7\" stroke-linecap=\"round\"/></g><g transform=\"translate(69.4 100.6) rotate(178) scale(0.9)\"><path d=\"M0 0 C4 -6 8 -3 10 -7 C13 -4 16 -8 19 -5 C22 -6 25 -2 28 0 C25 2 22 6 19 5 C16 8 13 4 10 7 C8 3 4 6 0 0 Z\" fill=\"#4F8C42\" stroke=\"#2E5A2B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1 0 L25 0 M9 0 l3 -4 M9 0 l3 4 M17 0 l3 -3.4 M17 0 l3 3.4\" fill=\"none\" stroke=\"#2E5A2B\" stroke-opacity=\"0.55\" stroke-width=\"0.7\" stroke-linecap=\"round\"/></g></g><g transform=\"{{br.b3}}\"><path d=\"M94.3 96 Q106.3 93.7 115.5 84.7\" fill=\"none\" stroke=\"#3E7A36\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><g transform=\"translate(106 89) rotate(-55) scale(0.4)\"><path d=\"M0 0 C4 -6 8 -3 10 -7 C13 -4 16 -8 19 -5 C22 -6 25 -2 28 0 C25 2 22 6 19 5 C16 8 13 4 10 7 C8 3 4 6 0 0 Z\" fill=\"#6CA653\" stroke=\"#2E5A2B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1 0 L25 0 M9 0 l3 -4 M9 0 l3 4 M17 0 l3 -3.4 M17 0 l3 3.4\" fill=\"none\" stroke=\"#2E5A2B\" stroke-opacity=\"0.55\" stroke-width=\"0.7\" stroke-linecap=\"round\"/></g><g transform=\"translate(106 89) rotate(60) scale(0.4)\"><path d=\"M0 0 C4 -6 8 -3 10 -7 C13 -4 16 -8 19 -5 C22 -6 25 -2 28 0 C25 2 22 6 19 5 C16 8 13 4 10 7 C8 3 4 6 0 0 Z\" fill=\"#4F8C42\" stroke=\"#2E5A2B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1 0 L25 0 M9 0 l3 -4 M9 0 l3 4 M17 0 l3 -3.4 M17 0 l3 3.4\" fill=\"none\" stroke=\"#2E5A2B\" stroke-opacity=\"0.55\" stroke-width=\"0.7\" stroke-linecap=\"round\"/></g><g transform=\"translate(115.5 84.7) rotate(0) scale(0.8)\"><path d=\"M0 0 C4 -6 8 -3 10 -7 C13 -4 16 -8 19 -5 C22 -6 25 -2 28 0 C25 2 22 6 19 5 C16 8 13 4 10 7 C8 3 4 6 0 0 Z\" fill=\"#5E9B4A\" stroke=\"#2E5A2B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1 0 L25 0 M9 0 l3 -4 M9 0 l3 4 M17 0 l3 -3.4 M17 0 l3 3.4\" fill=\"none\" stroke=\"#2E5A2B\" stroke-opacity=\"0.55\" stroke-width=\"0.7\" stroke-linecap=\"round\"/></g></g><g transform=\"{{br.b4}}\"><path d=\"M94.1 80 Q83.1 77.7 75.4 68.3\" fill=\"none\" stroke=\"#3E7A36\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><g transform=\"translate(83.8 72.8) rotate(239) scale(0.4)\"><path d=\"M0 0 C4 -6 8 -3 10 -7 C13 -4 16 -8 19 -5 C22 -6 25 -2 28 0 C25 2 22 6 19 5 C16 8 13 4 10 7 C8 3 4 6 0 0 Z\" fill=\"#4F8C42\" stroke=\"#2E5A2B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1 0 L25 0 M9 0 l3 -4 M9 0 l3 4 M17 0 l3 -3.4 M17 0 l3 3.4\" fill=\"none\" stroke=\"#2E5A2B\" stroke-opacity=\"0.55\" stroke-width=\"0.7\" stroke-linecap=\"round\"/></g><g transform=\"translate(83.8 72.8) rotate(124) scale(0.4)\"><path d=\"M0 0 C4 -6 8 -3 10 -7 C13 -4 16 -8 19 -5 C22 -6 25 -2 28 0 C25 2 22 6 19 5 C16 8 13 4 10 7 C8 3 4 6 0 0 Z\" fill=\"#5E9B4A\" stroke=\"#2E5A2B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1 0 L25 0 M9 0 l3 -4 M9 0 l3 4 M17 0 l3 -3.4 M17 0 l3 3.4\" fill=\"none\" stroke=\"#2E5A2B\" stroke-opacity=\"0.55\" stroke-width=\"0.7\" stroke-linecap=\"round\"/></g><g transform=\"translate(75.4 68.3) rotate(184) scale(0.8)\"><path d=\"M0 0 C4 -6 8 -3 10 -7 C13 -4 16 -8 19 -5 C22 -6 25 -2 28 0 C25 2 22 6 19 5 C16 8 13 4 10 7 C8 3 4 6 0 0 Z\" fill=\"#6CA653\" stroke=\"#2E5A2B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1 0 L25 0 M9 0 l3 -4 M9 0 l3 4 M17 0 l3 -3.4 M17 0 l3 3.4\" fill=\"none\" stroke=\"#2E5A2B\" stroke-opacity=\"0.55\" stroke-width=\"0.7\" stroke-linecap=\"round\"/></g></g><g transform=\"{{br.b5}}\"><path d=\"M93.1 64 Q103.1 61.8 109.7 52.8\" fill=\"none\" stroke=\"#3E7A36\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><g transform=\"translate(102.2 57.1) rotate(-61) scale(0.4)\"><path d=\"M0 0 C4 -6 8 -3 10 -7 C13 -4 16 -8 19 -5 C22 -6 25 -2 28 0 C25 2 22 6 19 5 C16 8 13 4 10 7 C8 3 4 6 0 0 Z\" fill=\"#5E9B4A\" stroke=\"#2E5A2B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1 0 L25 0 M9 0 l3 -4 M9 0 l3 4 M17 0 l3 -3.4 M17 0 l3 3.4\" fill=\"none\" stroke=\"#2E5A2B\" stroke-opacity=\"0.55\" stroke-width=\"0.7\" stroke-linecap=\"round\"/></g><g transform=\"translate(102.2 57.1) rotate(54) scale(0.4)\"><path d=\"M0 0 C4 -6 8 -3 10 -7 C13 -4 16 -8 19 -5 C22 -6 25 -2 28 0 C25 2 22 6 19 5 C16 8 13 4 10 7 C8 3 4 6 0 0 Z\" fill=\"#6CA653\" stroke=\"#2E5A2B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1 0 L25 0 M9 0 l3 -4 M9 0 l3 4 M17 0 l3 -3.4 M17 0 l3 3.4\" fill=\"none\" stroke=\"#2E5A2B\" stroke-opacity=\"0.55\" stroke-width=\"0.7\" stroke-linecap=\"round\"/></g><g transform=\"translate(109.7 52.8) rotate(-6) scale(0.7)\"><path d=\"M0 0 C4 -6 8 -3 10 -7 C13 -4 16 -8 19 -5 C22 -6 25 -2 28 0 C25 2 22 6 19 5 C16 8 13 4 10 7 C8 3 4 6 0 0 Z\" fill=\"#4F8C42\" stroke=\"#2E5A2B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1 0 L25 0 M9 0 l3 -4 M9 0 l3 4 M17 0 l3 -3.4 M17 0 l3 3.4\" fill=\"none\" stroke=\"#2E5A2B\" stroke-opacity=\"0.55\" stroke-width=\"0.7\" stroke-linecap=\"round\"/></g></g><g transform=\"{{br.b6}}\"><path d=\"M93 48 Q84.5 45.9 79.6 37.5\" fill=\"none\" stroke=\"#3E7A36\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><g transform=\"translate(85.6 41.5) rotate(245) scale(0.3)\"><path d=\"M0 0 C4 -6 8 -3 10 -7 C13 -4 16 -8 19 -5 C22 -6 25 -2 28 0 C25 2 22 6 19 5 C16 8 13 4 10 7 C8 3 4 6 0 0 Z\" fill=\"#6CA653\" stroke=\"#2E5A2B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1 0 L25 0 M9 0 l3 -4 M9 0 l3 4 M17 0 l3 -3.4 M17 0 l3 3.4\" fill=\"none\" stroke=\"#2E5A2B\" stroke-opacity=\"0.55\" stroke-width=\"0.7\" stroke-linecap=\"round\"/></g><g transform=\"translate(85.6 41.5) rotate(130) scale(0.3)\"><path d=\"M0 0 C4 -6 8 -3 10 -7 C13 -4 16 -8 19 -5 C22 -6 25 -2 28 0 C25 2 22 6 19 5 C16 8 13 4 10 7 C8 3 4 6 0 0 Z\" fill=\"#4F8C42\" stroke=\"#2E5A2B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1 0 L25 0 M9 0 l3 -4 M9 0 l3 4 M17 0 l3 -3.4 M17 0 l3 3.4\" fill=\"none\" stroke=\"#2E5A2B\" stroke-opacity=\"0.55\" stroke-width=\"0.7\" stroke-linecap=\"round\"/></g><g transform=\"translate(79.6 37.5) rotate(190) scale(0.6)\"><path d=\"M0 0 C4 -6 8 -3 10 -7 C13 -4 16 -8 19 -5 C22 -6 25 -2 28 0 C25 2 22 6 19 5 C16 8 13 4 10 7 C8 3 4 6 0 0 Z\" fill=\"#5E9B4A\" stroke=\"#2E5A2B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1 0 L25 0 M9 0 l3 -4 M9 0 l3 4 M17 0 l3 -3.4 M17 0 l3 3.4\" fill=\"none\" stroke=\"#2E5A2B\" stroke-opacity=\"0.55\" stroke-width=\"0.7\" stroke-linecap=\"round\"/></g></g><g transform=\"{{br.b7}}\"><path d=\"M94.1 34 Q100.6 32.2 103.5 25\" fill=\"none\" stroke=\"#3E7A36\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><g transform=\"translate(99.3 28.4) rotate(-71) scale(0.3)\"><path d=\"M0 0 C4 -6 8 -3 10 -7 C13 -4 16 -8 19 -5 C22 -6 25 -2 28 0 C25 2 22 6 19 5 C16 8 13 4 10 7 C8 3 4 6 0 0 Z\" fill=\"#4F8C42\" stroke=\"#2E5A2B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1 0 L25 0 M9 0 l3 -4 M9 0 l3 4 M17 0 l3 -3.4 M17 0 l3 3.4\" fill=\"none\" stroke=\"#2E5A2B\" stroke-opacity=\"0.55\" stroke-width=\"0.7\" stroke-linecap=\"round\"/></g><g transform=\"translate(99.3 28.4) rotate(44) scale(0.3)\"><path d=\"M0 0 C4 -6 8 -3 10 -7 C13 -4 16 -8 19 -5 C22 -6 25 -2 28 0 C25 2 22 6 19 5 C16 8 13 4 10 7 C8 3 4 6 0 0 Z\" fill=\"#5E9B4A\" stroke=\"#2E5A2B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1 0 L25 0 M9 0 l3 -4 M9 0 l3 4 M17 0 l3 -3.4 M17 0 l3 3.4\" fill=\"none\" stroke=\"#2E5A2B\" stroke-opacity=\"0.55\" stroke-width=\"0.7\" stroke-linecap=\"round\"/></g><g transform=\"translate(103.5 25) rotate(-16) scale(0.5)\"><path d=\"M0 0 C4 -6 8 -3 10 -7 C13 -4 16 -8 19 -5 C22 -6 25 -2 28 0 C25 2 22 6 19 5 C16 8 13 4 10 7 C8 3 4 6 0 0 Z\" fill=\"#6CA653\" stroke=\"#2E5A2B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1 0 L25 0 M9 0 l3 -4 M9 0 l3 4 M17 0 l3 -3.4 M17 0 l3 3.4\" fill=\"none\" stroke=\"#2E5A2B\" stroke-opacity=\"0.55\" stroke-width=\"0.7\" stroke-linecap=\"round\"/></g></g><g transform=\"{{br.top}}\"><g transform=\"translate(95.5 22) rotate(-80) scale(0.5)\"><path d=\"M0 0 C4 -6 8 -3 10 -7 C13 -4 16 -8 19 -5 C22 -6 25 -2 28 0 C25 2 22 6 19 5 C16 8 13 4 10 7 C8 3 4 6 0 0 Z\" fill=\"#6CA653\" stroke=\"#2E5A2B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1 0 L25 0 M9 0 l3 -4 M9 0 l3 4 M17 0 l3 -3.4 M17 0 l3 3.4\" fill=\"none\" stroke=\"#2E5A2B\" stroke-opacity=\"0.55\" stroke-width=\"0.7\" stroke-linecap=\"round\"/></g><g transform=\"translate(95.5 23) rotate(-130) scale(0.4)\"><path d=\"M0 0 C4 -6 8 -3 10 -7 C13 -4 16 -8 19 -5 C22 -6 25 -2 28 0 C25 2 22 6 19 5 C16 8 13 4 10 7 C8 3 4 6 0 0 Z\" fill=\"#5E9B4A\" stroke=\"#2E5A2B\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M1 0 L25 0 M9 0 l3 -4 M9 0 l3 4 M17 0 l3 -3.4 M17 0 l3 3.4\" fill=\"none\" stroke=\"#2E5A2B\" stroke-opacity=\"0.55\" stroke-width=\"0.7\" stroke-linecap=\"round\"/></g></g><path d=\"M118 44 l2.6 -4 l1.4 4.4 l4.4 -1.2 l-2.8 3.6 l3.6 2.6 l-4.6 0.2 l-0.6 4.4 l-2.4 -3.8 l-4 1.8 l2.2 -3.9 l-3.6 -2.5 Z M72 38 l2.2 -3.4 l1.2 3.8 l3.8 -1 l-2.4 3 l3 2.2 l-3.9 0.2 l-0.5 3.7 l-2 -3.2 l-3.4 1.5 l1.9 -3.3 l-3 -2.1 Z\" fill=\"#F4D03F\" stroke=\"#B8901C\" stroke-width=\"0.7\" stroke-linejoin=\"round\" opacity=\"{{flO}}\"/>{{TOMS}}</g><g transform=\"{{bugTf}}\"><path d=\"M-3 -2.5 l-2 -1.6 M-3 2.5 l-2 1.6 M0 -3 l0 -2 M0 3 l0 2 M2.6 -2.6 l1.6 -1.6 M2.6 2.6 l1.6 1.6\" fill=\"none\" stroke=\"#22201C\" stroke-width=\"0.7\" stroke-linecap=\"round\"/><ellipse cx=\"0\" cy=\"0\" rx=\"4.6\" ry=\"3.7\" fill=\"#E0402E\" stroke=\"#22201C\" stroke-width=\"0.9\"/><path d=\"M-4.6 0 L3.4 0\" stroke=\"#22201C\" stroke-width=\"0.7\"/><circle cx=\"4.4\" cy=\"0\" r=\"1.9\" fill=\"#22201C\"/><circle cx=\"-1.6\" cy=\"-1.7\" r=\"0.9\" fill=\"#22201C\"/><circle cx=\"-1.6\" cy=\"1.7\" r=\"0.9\" fill=\"#22201C\"/><circle cx=\"1.4\" cy=\"-1.8\" r=\"0.8\" fill=\"#22201C\"/><circle cx=\"1.4\" cy=\"1.8\" r=\"0.8\" fill=\"#22201C\"/></g><path d=\"M62 160 Q92 166 122 160 L122 157 Q92 152 62 157 Z\" fill=\"#5A3A26\"/><path d=\"M58 156 L126 156 Q128 156 128 158 L128 163 Q128 165 126 165 L58 165 Q56 165 56 163 L56 158 Q56 156 58 156 Z\" fill=\"#C9603A\" stroke=\"#3A2A22\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M61 165 L123 165 L116 194 Q115 197 112 197 L72 197 Q69 197 68 194 Z\" fill=\"#B9522F\" stroke=\"#3A2A22\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M66 170 L71 192\" fill=\"none\" stroke=\"#E59A70\" stroke-opacity=\"0.8\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M108 168 L104 194 M113 168 L110 190\" fill=\"none\" stroke=\"#7E3219\" stroke-opacity=\"0.5\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><path d=\"M60 197 L124 197 Q126 197 125.5 199 L124.5 201 Q124 202.5 122 202.5 L62 202.5 Q60 202.5 59.5 201 L58.5 199 Q58 197 60 197 Z\" fill=\"#C9603A\" stroke=\"#3A2A22\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/>";

  const r2 = (i, j) => {
    const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
    return v - Math.floor(v);
  };
  const f1 = (v) => v.toFixed(1);
  // The garden, 236 x 314, drawn once: sky, sun, hills, fence and a wooden table.
  // It hangs from the card's bottom edge, where the pot stands.
  const SCENE = (() => {
    let fence = "";
    for (let i = 0; i < 11; i++) {
      const x = -4 + i * 23, y = 176 + (r2(i, 3) - 0.5) * 5;
      fence += `<path d="M${x} 246 V${f1(y + 8)} L${x + 7.5} ${f1(y)} L${x + 15} ${f1(y + 8)} V246 Z" fill="#FFFBEF"/><path d="M${x + 11.5} 246 V${f1(y + 5)} L${x + 15} ${f1(y + 8)} V246 Z" fill="#EADFC4"/>`;
    }
    return `<svg class="dwa-scene dwa-bg" viewBox="0 0 236 314" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="dwaTomSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C6E4E6"/><stop offset=".62" stop-color="#FBF0CB"/></linearGradient></defs>
<rect y="-60" width="236" height="374" fill="url(#dwaTomSky)"/>
<circle cx="48" cy="96" r="36" fill="#FFF3B8" opacity=".6"/><circle cx="48" cy="96" r="22" fill="#FFE27A"/>
<path d="M150 74 q2 -11 13 -10 q6 -11 18 -6 q11 -2 13 8 q10 0 10 8 Z M-10 58 q4 -8 12 -7 q8 -8 17 0 q9 0 9 7 Z" fill="#FFF" opacity=".75"/>
<path d="M0 178 C40 142 88 146 128 170 C164 146 204 142 236 160 V250 H0 Z" fill="#CFE3AE"/><path d="M0 202 C46 176 96 184 140 196 C176 178 212 180 236 188 V250 H0 Z" fill="#B4D38F"/>
<path d="M0 196 H236 V203 H0 Z M0 222 H236 V229 H0 Z" fill="#F1E7CD"/>${fence}
<rect y="238" width="236" height="76" fill="#EBC993"/><path d="M0 238 H236 V241.5 H0 Z" fill="#F7DFB4"/><path d="M8 248 q22 1.5 48 0 M172 246.5 q26 -1.5 52 0 M186 254 q14 1 32 0 M196 296 q16 1.5 34 0 M150 306 q26 -1.5 58 0" fill="none" stroke="#D9B47C" stroke-width="1.2" stroke-linecap="round"/></svg>`;
  })();
  const SHADOW = `<ellipse cx="100" cy="202" rx="50" ry="4.6" fill="#7A4A1E" fill-opacity="0.28"/>`;

  // Tomatoes [x, y, r], stem points, branch and truss attach points.
  const TOM = [[66, 150, 7.5], [79, 137, 6.5], [117, 135, 7.2], [60, 115, 7], [74, 105, 6], [122, 102, 6.6], [108, 84, 6], [70, 76, 5.6], [84, 58, 5]];
  const RC = [[141, 178, 85], [233, 200, 74], [238, 138, 58], [224, 64, 46]];
  const SP = [[92, 156], [90.5, 140], [91, 126], [93, 110], [94.5, 94], [94, 78], [93, 62], [93, 46], [94.5, 30], [95.5, 22]];
  const BRY = [[90.6875, 142], [90.92857142857143, 128], [92.75, 112], [94.3125, 96], [94.0625, 80], [93.125, 64], [93.0, 48], [94.125, 34]];
  const TAT = [[90.8, 131.5], [91.8, 119.5], [92.2, 116.8], [94.2, 97], [94.3, 88], [94.2, 84.4], [93.3, 67], [93.0, 59.4], [93.4, 42]];
  const SL = [0];
  for (let i = 1; i < SP.length; i++) SL.push(SL[i - 1] + Math.hypot(SP[i][0] - SP[i - 1][0], SP[i][1] - SP[i - 1][1]));
  const lenAtY = (y) => {
    for (let i = 1; i < SP.length; i++) if (y >= SP[i][1]) return SL[i - 1] + ((SL[i] - SL[i - 1]) * (SP[i - 1][1] - y)) / (SP[i - 1][1] - SP[i][1]);
    return SL[SL.length - 1];
  };
  // The cane: u 0..1 from the pot to its tip. Tier ticks sit between U0 and U1.
  const U0 = 0.07, CANE = 148, SPAN = CANE * 0.86;
  const cane = (u) => [118 + 23 * u, 160 - CANE * u];
  const uOf = (y) => U0 + y / CANE;

  const finalOf = (s, k) => {
    const age = s.burst ? s.burst.age : 1e9;
    const isFinal = !!(s.burst && s.top && age < 1400);
    return { age, isFinal, pop: isFinal ? 1 + 0.1 * Math.sin(Math.PI * k.clamp(age / 560)) : 1 };
  };

  // The plant group's inner markup (card and badge share it).
  function plant(s, k, pop) {
    const { clamp } = k;
    const f = f1, t = s.t, fr = s.progress, next = s.next;
    // Growth runs over the first 55% of progress, ripening follows and ends near 95%.
    const grow = 0.1 + 0.9 * clamp(fr / 0.55), front = SL[SL.length - 1] * grow;
    const app = (y, span) => {
      const v = clamp((front - lenAtY(y)) / (span || 16));
      return v * v * (3 - 2 * v);
    };
    const sc = (p, m) => "translate(" + p[0] + " " + p[1] + ") scale(" + Math.max(0.001, m).toFixed(3) + ") translate(" + -p[0] + " " + -p[1] + ")";
    const vals = {};
    BRY.forEach((p, i) => { vals["br.b" + i] = sc(p, app(p[1])); });
    vals["br.top"] = sc([95.5, 24], app(26, 6));
    TAT.forEach((p, i) => { vals["ts.t" + i] = sc(p, app(p[1] - 4, 10)); });
    vals.stemDash = f(front) + " 400";
    vals.flO = clamp((grow - 0.8) / 0.15).toFixed(2);
    vals.swayTf = "rotate(" + f(Math.sin(t * 0.0012) * 0.9) + " 92 156)";
    let toms = "";
    TOM.forEach((q, i) => {
      const a0 = app(TAT[i][1] - 10, 14), r = clamp((fr - (0.3 + (i / TOM.length) * 0.5)) / 0.2), e = r * r * (3 - 2 * r);
      const wob = Math.sin(t * 0.0021 + i * 1.3) * (next ? 2.5 : 7);
      const v = clamp(e) * 3, ci = Math.min(2, Math.floor(v)), cw = v - ci;
      const col = "rgb(" + RC[ci].map((c, j) => Math.round(c + (RC[ci + 1][j] - c) * cw)).join(",") + ")";
      toms += `<g transform="translate(${q[0]} ${q[1]}) rotate(${f(wob)} 0 ${f(-q[2] - 6)}) scale(${Math.max(0.001, (q[2] / 6) * a0 * (0.72 + 0.28 * e)).toFixed(3)})"><circle cx="0" cy="0" r="6" fill="${col}" stroke="#3A2A22" stroke-width="1"/><path d="M-2 4.4 Q2.6 4.8 4.6 1.4" fill="none" stroke="#3A2A22" stroke-opacity="0.22" stroke-width="1.4" stroke-linecap="round"/><path d="M-3.6 -1.2 Q-3.2 -3.8 -0.8 -4.3" fill="none" stroke="#FFFFFF" stroke-opacity="0.85" stroke-width="1.3" stroke-linecap="round"/><path d="M0 -5.4 l-3.4 -0.6 M0 -5.4 l3.4 -0.6 M0 -5.4 l-1.8 2 M0 -5.4 l1.8 2 M0 -5.4 l0 -2.4" fill="none" stroke="#2E5A2B" stroke-width="1.3" stroke-linecap="round"/></g>`;
    });
    vals.TOMS = toms;
    let ticks = "";
    s.tiers.forEach((x) => {
      const p = cane(uOf(x.y)), L = x.next ? 6 : 4;
      ticks += `<path d="M${f(p[0] - L)} ${f(p[1] - L * 0.155)} L${f(p[0] + L)} ${f(p[1] + L * 0.155)}" fill="none" stroke="${x.reached ? "#E0402E" : x.next ? "#22201C" : "#8E6A2E"}" stroke-width="${x.next ? 2 : 1.5}" stroke-linecap="round"/>`;
    });
    vals.TICKS = ticks;
    const bp = cane(uOf(s.y(s.shown))), step = Math.sin((s.shown / (s.max || 1)) * 350) * 1.2;
    vals.bugTf = "translate(" + f(bp[0]) + " " + f(bp[1]) + ") rotate(" + f(-81.2 + step * 2) + ") scale(" + pop.toFixed(3) + ")";
    return PLANT.replace(/\{\{([\w.]+)\}\}/g, (m, key) => vals[key]);
  }

  function confettiAt(s, k, x0a, x0w, y0, n, cols) {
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

  function render(s, k) {
    const { clamp, out3, esc } = k;
    const b = s.burst;
    const { age, isFinal, pop } = finalOf(s, k);
    const footA = b ? clamp((age - 120) / 480) : 1;
    const head = isFinal ? 1 + 0.15 * Math.sin(Math.PI * clamp(age / 560)) : 1;
    let nextTxt = "";
    if (s.next) {
      const np = cane(uOf(s.tiers[s.index + 1].y));
      nextTxt = `<span class="dwa-next" style="left:${f1(np[0] + 10)}px;top:${f1(np[1] - 9)}px">${esc(s.next.label)}</span>`;
    }
    const confetti = confettiAt(s, k, 10, 216, 90, 60, ["#E0402E", "#EE8A3A", "#F4D03F", "#6CA653", "#C9603A", BG]);
    const foot = s.next
      ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span class="dwa-small">to ripen to <b style="color:${RED}">${esc(s.next.label)} off</b></span>`
      : `<span class="dwa-big" style="font-size:17px;line-height:1.05;color:${RED}">All ripe. Maxed out</span><span class="dwa-small" style="font-size:13px;line-height:1.5">best price unlocked</span>`;

    return `<div class="dwa-card dwa-clear">${SCENE}
<div class="dwa-confetti">${confetti}</div>
<div class="dwa-head">
  <div style="display:flex;flex-direction:column;gap:2px"><span class="dwa-now" style="transform:scale(${head.toFixed(3)})">${esc(s.current ? s.current.label : "0%")} off</span></div>
  <span class="dwa-x" data-dwa-close><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5"/></svg></span>
</div>
<div class="dwa-stage">
  <svg width="208" height="208" viewBox="0 0 208 208" aria-hidden="true" style="overflow:visible">${SHADOW}<g transform="translate(92 200) scale(${pop.toFixed(4)}) translate(-92 -200)">${plant(s, k, pop)}</g></svg>
  ${nextTxt}
</div>
<div class="dwa-foot" style="opacity:${footA.toFixed(3)};transform:translateY(${(6 * (1 - out3(footA))).toFixed(1)}px)">${foot}</div>
</div>`;
  }

  // Closed badge (no chip, no backdrop): the same plant in small, with the
  // current label on a dark pill. The host wraps it in the dwa-mini button.
  function mini(s, k) {
    const { clamp, out3, esc } = k;
    const { age, isFinal, pop } = finalOf(s, k);
    let rays = "";
    if (isFinal) {
      const cols = ["#E0402E", "#F4D03F", "#6CA653"];
      for (let j = 0; j < 10; j++) {
        const pr = clamp((age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f1(38 + Math.cos(a) * d0)} ${f1(38 + Math.sin(a) * d0)} L${f1(38 + Math.cos(a) * (d0 + L))} ${f1(38 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    return `<span class="dwa-mbadge">
<svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true"><g transform="translate(42 70) scale(${(0.36 * pop).toFixed(4)}) translate(-96 -202)">${plant(s, k, pop)}</g></svg>
<svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true" style="pointer-events:none">${rays}</svg>
<span class="dwa-mlbl">${esc(s.current ? s.current.label : "0%")} off</span>
</span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "hg-tomato",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&family=Work+Sans:wght@400;600&display=swap",
      base: 0,
      span: SPAN,
      minGap: 18,
      idleMs: 120,
      render,
      mini,
      pill: () => ({ fill: "#E0402E", text: INK }),
    });
  }

  window.DiscountWidgets.register("hg-tomato", { mount });
})();
