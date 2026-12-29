/*
  Renderer: hg-stake ("Garden thermometer" theme of the Home & garden widget).
  A watercolour meadow that fills in with the cart: grass rises, ten flowers
  grow and bloom one after another, and a tall blue flower spike is the gauge.
  Its tip climbs past one tick per tier; a butterfly joins half-way.
  The closed badge is the same meadow in small.
  The background is painted to the card's edges, with the texts on top of it.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#1F2A18";
  const BG = "#FBF5E6";
  const BLUE = "#3B5BA8";
  const SERIF = "'Fraunces',Georgia,serif";

  const CSS = `
.dwa-hg-stake .dwa-card{position:relative;box-sizing:border-box;width:236px;padding:14px 16px 12px;border-radius:24px;box-shadow:0 18px 40px rgba(60,45,15,.28);color:${INK};display:flex;flex-direction:column;gap:6px;overflow:visible;font-family:'Work Sans',system-ui,sans-serif}
.dwa-hg-stake .dwa-confetti{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:30}
.dwa-hg-stake .dwa-confetti span{position:absolute}
.dwa-hg-stake .dwa-scene{position:absolute;left:0;top:0;width:100%;height:100%;border-radius:24px;overflow:hidden}
.dwa-hg-stake .dwa-head{display:flex;align-items:flex-start;justify-content:space-between;position:relative;z-index:2}
.dwa-hg-stake .dwa-now{font-family:${SERIF};font-style:italic;font-weight:700;font-size:26px;line-height:.95;transform-origin:left center;white-space:nowrap}
.dwa-hg-stake .dwa-x{width:28px;height:28px;margin:-4px -6px 0 0;display:flex;align-items:center;justify-content:center}
.dwa-hg-stake .dwa-x:hover{opacity:.7}
.dwa-hg-stake .dwa-stage{position:relative;width:208px;height:208px;margin:0 -2px}
.dwa-hg-stake .dwa-stage>svg{position:absolute;left:0;top:0}
.dwa-hg-stake .dwa-next{position:absolute;left:177px;min-width:28px;height:16px;padding:0 4px;box-sizing:border-box;border-radius:8px;text-align:center;font-size:10px;line-height:16px;font-weight:700;color:#FFFFFF;background:${BLUE};white-space:nowrap}
.dwa-hg-stake .dwa-foot{position:relative;height:40px;display:flex;flex-direction:column;justify-content:center}
.dwa-hg-stake .dwa-big{font-family:${SERIF};font-style:italic;font-weight:700;font-size:20px;line-height:1;white-space:nowrap}
.dwa-hg-stake .dwa-small{font-size:12px;line-height:1.4}
.dwa-hg-stake .dwa-mbadge{position:relative;width:84px;height:84px;flex:none;display:block;color:${INK}}
.dwa-hg-stake .dwa-mbadge>svg{position:absolute;left:0;top:0;overflow:visible}
.dwa-hg-stake .dwa-mlbl{position:absolute;left:50%;top:70px;min-width:34px;padding:2px 6px;box-sizing:border-box;border-radius:10px;background:${BLUE};color:#FFFFFF;text-align:center;font-family:${SERIF};font-size:13px;line-height:15px;transform:translateX(-50%);box-shadow:0 0 0 2px ${BG};white-space:nowrap}
`;

  // Grass, the ten flowers and the gauge spike, with {{holes}} for what moves.
  const MEADOW = "<g transform=\"{{grassTf}}\"><path d=\"M4 200 Q6 180 2 168 Q9 182 8 200 Z M16 200 Q20 176 28 164 Q22 184 21 200 Z M30 200 Q30 184 24 174 Q34 184 34 200 Z M46 200 Q50 180 46 166 Q54 182 51 200 Z M62 200 Q66 182 74 172 Q68 186 67 200 Z M78 200 Q78 184 72 176 Q82 186 82 200 Z M92 200 Q96 178 92 166 Q100 182 97 200 Z M108 200 Q112 184 120 174 Q114 188 113 200 Z M124 200 Q124 182 118 172 Q129 184 128 200 Z M140 200 Q144 180 150 170 Q146 186 145 200 Z M158 200 Q158 186 152 178 Q163 186 162 200 Z\" fill=\"#9DB98A\"/><path d=\"M10 200 Q14 186 10 176 Q17 188 15 200 Z M38 200 Q42 188 48 180 Q44 190 43 200 Z M56 200 Q56 188 52 182 Q60 190 60 200 Z M86 200 Q90 186 86 178 Q93 188 91 200 Z M102 200 Q106 190 112 184 Q108 192 107 200 Z M132 200 Q136 186 132 178 Q139 188 137 200 Z M148 200 Q148 190 144 184 Q152 192 152 200 Z\" fill=\"#6E9A63\"/></g><path d=\"{{st.s0}}\" fill=\"none\" stroke=\"#6E9A63\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"{{lf.l0}}\" fill=\"#6E9A63\"/><g transform=\"{{hd.h0}}\"><ellipse cx=\"0\" cy=\"-5\" rx=\"1.7\" ry=\"4.4\" fill=\"#FFFFFF\" stroke=\"#B9C2CC\" stroke-width=\"0.4\" transform=\"rotate(0)\"/><ellipse cx=\"0\" cy=\"-5\" rx=\"1.7\" ry=\"4.4\" fill=\"#FFFFFF\" stroke=\"#B9C2CC\" stroke-width=\"0.4\" transform=\"rotate(36)\"/><ellipse cx=\"0\" cy=\"-5\" rx=\"1.7\" ry=\"4.4\" fill=\"#FFFFFF\" stroke=\"#B9C2CC\" stroke-width=\"0.4\" transform=\"rotate(72)\"/><ellipse cx=\"0\" cy=\"-5\" rx=\"1.7\" ry=\"4.4\" fill=\"#FFFFFF\" stroke=\"#B9C2CC\" stroke-width=\"0.4\" transform=\"rotate(108)\"/><ellipse cx=\"0\" cy=\"-5\" rx=\"1.7\" ry=\"4.4\" fill=\"#FFFFFF\" stroke=\"#B9C2CC\" stroke-width=\"0.4\" transform=\"rotate(144)\"/><ellipse cx=\"0\" cy=\"-5\" rx=\"1.7\" ry=\"4.4\" fill=\"#FFFFFF\" stroke=\"#B9C2CC\" stroke-width=\"0.4\" transform=\"rotate(180)\"/><ellipse cx=\"0\" cy=\"-5\" rx=\"1.7\" ry=\"4.4\" fill=\"#FFFFFF\" stroke=\"#B9C2CC\" stroke-width=\"0.4\" transform=\"rotate(216)\"/><ellipse cx=\"0\" cy=\"-5\" rx=\"1.7\" ry=\"4.4\" fill=\"#FFFFFF\" stroke=\"#B9C2CC\" stroke-width=\"0.4\" transform=\"rotate(252)\"/><ellipse cx=\"0\" cy=\"-5\" rx=\"1.7\" ry=\"4.4\" fill=\"#FFFFFF\" stroke=\"#B9C2CC\" stroke-width=\"0.4\" transform=\"rotate(288)\"/><ellipse cx=\"0\" cy=\"-5\" rx=\"1.7\" ry=\"4.4\" fill=\"#FFFFFF\" stroke=\"#B9C2CC\" stroke-width=\"0.4\" transform=\"rotate(324)\"/><circle cx=\"0\" cy=\"0\" r=\"2.7\" fill=\"#F2C230\"/><circle cx=\"-0.7\" cy=\"-0.7\" r=\"1\" fill=\"#FBE08A\"/></g><path d=\"{{st.s1}}\" fill=\"none\" stroke=\"#5C8A58\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"{{lf.l1}}\" fill=\"#5C8A58\"/><g transform=\"{{hd.h1}}\"><path d=\"M-8 -3 C-10 -12 -3 -13 0 -9 C3 -13 10 -12 8 -3 C5 2 -5 2 -8 -3 Z\" fill=\"#E8503A\"/><path d=\"M-4.4 -2 C-5 -8 5 -8 4.4 -2 C2 1 -2 1 -4.4 -2 Z\" fill=\"#C93A28\"/><circle cx=\"0\" cy=\"-3\" r=\"1.6\" fill=\"#3A2A22\"/><path d=\"M-2 1 Q0 3.4 2 1 Z\" fill=\"#6E9A63\"/></g><path d=\"{{st.s2}}\" fill=\"none\" stroke=\"#6E9A63\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"{{lf.l2}}\" fill=\"#6E9A63\"/><g transform=\"{{hd.h2}}\"><path d=\"M0 -2 L-6.9 -3.2\" stroke=\"#5B86D6\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M0 -2 L-6.1 -5.5\" stroke=\"#5B86D6\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M0 -2 L-4.5 -7.4\" stroke=\"#5B86D6\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M0 -2 L-2.4 -8.6\" stroke=\"#5B86D6\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M0 -2 L0 -9\" stroke=\"#5B86D6\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M0 -2 L2.4 -8.6\" stroke=\"#5B86D6\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M0 -2 L4.5 -7.4\" stroke=\"#5B86D6\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M0 -2 L6.1 -5.5\" stroke=\"#5B86D6\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M0 -2 L6.9 -3.2\" stroke=\"#5B86D6\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"0\" cy=\"-2.4\" r=\"2.2\" fill=\"#3B5BA8\"/><ellipse cx=\"0\" cy=\"1\" rx=\"2.4\" ry=\"3\" fill=\"#6E9A63\"/></g><path d=\"{{st.s3}}\" fill=\"none\" stroke=\"#7BA65E\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"{{lf.l3}}\" fill=\"#7BA65E\"/><g transform=\"{{hd.h3}}\"><circle cx=\"0\" cy=\"-3.5\" r=\"3.1\" fill=\"#F6C940\"/><circle cx=\"3.3\" cy=\"-1.1\" r=\"3.1\" fill=\"#F6C940\"/><circle cx=\"2.1\" cy=\"2.8\" r=\"3.1\" fill=\"#F6C940\"/><circle cx=\"-2.1\" cy=\"2.8\" r=\"3.1\" fill=\"#F6C940\"/><circle cx=\"-3.3\" cy=\"-1.1\" r=\"3.1\" fill=\"#F6C940\"/><circle cx=\"0\" cy=\"0\" r=\"1.9\" fill=\"#E09A1E\"/></g><path d=\"{{st.s4}}\" fill=\"none\" stroke=\"#5C8A58\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"{{lf.l4}}\" fill=\"#5C8A58\"/><g transform=\"{{hd.h4}}\"><ellipse cx=\"0\" cy=\"-5.6\" rx=\"2.5\" ry=\"5\" fill=\"#F08DB0\" transform=\"rotate(0)\"/><ellipse cx=\"0\" cy=\"-5.6\" rx=\"2.5\" ry=\"5\" fill=\"#F08DB0\" transform=\"rotate(45)\"/><ellipse cx=\"0\" cy=\"-5.6\" rx=\"2.5\" ry=\"5\" fill=\"#F08DB0\" transform=\"rotate(90)\"/><ellipse cx=\"0\" cy=\"-5.6\" rx=\"2.5\" ry=\"5\" fill=\"#F08DB0\" transform=\"rotate(135)\"/><ellipse cx=\"0\" cy=\"-5.6\" rx=\"2.5\" ry=\"5\" fill=\"#F08DB0\" transform=\"rotate(180)\"/><ellipse cx=\"0\" cy=\"-5.6\" rx=\"2.5\" ry=\"5\" fill=\"#F08DB0\" transform=\"rotate(225)\"/><ellipse cx=\"0\" cy=\"-5.6\" rx=\"2.5\" ry=\"5\" fill=\"#F08DB0\" transform=\"rotate(270)\"/><ellipse cx=\"0\" cy=\"-5.6\" rx=\"2.5\" ry=\"5\" fill=\"#F08DB0\" transform=\"rotate(315)\"/><circle cx=\"0\" cy=\"0\" r=\"2.2\" fill=\"#F2C230\"/></g><path d=\"{{st.s5}}\" fill=\"none\" stroke=\"#6E9A63\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"{{lf.l5}}\" fill=\"#6E9A63\"/><g transform=\"{{hd.h5}}\"><ellipse cx=\"2.2\" cy=\"-1\" rx=\"2.3\" ry=\"1.8\" fill=\"#A99BD6\"/><ellipse cx=\"-2.2\" cy=\"-4.6\" rx=\"2.3\" ry=\"1.8\" fill=\"#8E7CC3\"/><ellipse cx=\"2.2\" cy=\"-8.2\" rx=\"2.3\" ry=\"1.8\" fill=\"#8E7CC3\"/><ellipse cx=\"-2.2\" cy=\"-11.8\" rx=\"2.3\" ry=\"1.8\" fill=\"#A99BD6\"/><ellipse cx=\"2.2\" cy=\"-15.4\" rx=\"2.3\" ry=\"1.8\" fill=\"#8E7CC3\"/><ellipse cx=\"-2.2\" cy=\"-19\" rx=\"2.3\" ry=\"1.8\" fill=\"#8E7CC3\"/><ellipse cx=\"2.2\" cy=\"-22.6\" rx=\"2.3\" ry=\"1.8\" fill=\"#A99BD6\"/><ellipse cx=\"-2.2\" cy=\"-26.2\" rx=\"2.3\" ry=\"1.8\" fill=\"#8E7CC3\"/><ellipse cx=\"0\" cy=\"-30\" rx=\"1.6\" ry=\"2\" fill=\"#A99BD6\"/></g><path d=\"{{st.s6}}\" fill=\"none\" stroke=\"#7BA65E\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"{{lf.l6}}\" fill=\"#7BA65E\"/><g transform=\"{{hd.h6}}\"><ellipse cx=\"0\" cy=\"-5\" rx=\"1.7\" ry=\"4.4\" fill=\"#FFFFFF\" stroke=\"#B9C2CC\" stroke-width=\"0.4\" transform=\"rotate(0)\"/><ellipse cx=\"0\" cy=\"-5\" rx=\"1.7\" ry=\"4.4\" fill=\"#FFFFFF\" stroke=\"#B9C2CC\" stroke-width=\"0.4\" transform=\"rotate(36)\"/><ellipse cx=\"0\" cy=\"-5\" rx=\"1.7\" ry=\"4.4\" fill=\"#FFFFFF\" stroke=\"#B9C2CC\" stroke-width=\"0.4\" transform=\"rotate(72)\"/><ellipse cx=\"0\" cy=\"-5\" rx=\"1.7\" ry=\"4.4\" fill=\"#FFFFFF\" stroke=\"#B9C2CC\" stroke-width=\"0.4\" transform=\"rotate(108)\"/><ellipse cx=\"0\" cy=\"-5\" rx=\"1.7\" ry=\"4.4\" fill=\"#FFFFFF\" stroke=\"#B9C2CC\" stroke-width=\"0.4\" transform=\"rotate(144)\"/><ellipse cx=\"0\" cy=\"-5\" rx=\"1.7\" ry=\"4.4\" fill=\"#FFFFFF\" stroke=\"#B9C2CC\" stroke-width=\"0.4\" transform=\"rotate(180)\"/><ellipse cx=\"0\" cy=\"-5\" rx=\"1.7\" ry=\"4.4\" fill=\"#FFFFFF\" stroke=\"#B9C2CC\" stroke-width=\"0.4\" transform=\"rotate(216)\"/><ellipse cx=\"0\" cy=\"-5\" rx=\"1.7\" ry=\"4.4\" fill=\"#FFFFFF\" stroke=\"#B9C2CC\" stroke-width=\"0.4\" transform=\"rotate(252)\"/><ellipse cx=\"0\" cy=\"-5\" rx=\"1.7\" ry=\"4.4\" fill=\"#FFFFFF\" stroke=\"#B9C2CC\" stroke-width=\"0.4\" transform=\"rotate(288)\"/><ellipse cx=\"0\" cy=\"-5\" rx=\"1.7\" ry=\"4.4\" fill=\"#FFFFFF\" stroke=\"#B9C2CC\" stroke-width=\"0.4\" transform=\"rotate(324)\"/><circle cx=\"0\" cy=\"0\" r=\"2.7\" fill=\"#F2C230\"/><circle cx=\"-0.7\" cy=\"-0.7\" r=\"1\" fill=\"#FBE08A\"/></g><path d=\"{{st.s7}}\" fill=\"none\" stroke=\"#6E9A63\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"{{lf.l7}}\" fill=\"#6E9A63\"/><g transform=\"{{hd.h7}}\"><path d=\"M-8 -3 C-10 -12 -3 -13 0 -9 C3 -13 10 -12 8 -3 C5 2 -5 2 -8 -3 Z\" fill=\"#F29A4A\"/><path d=\"M-4.4 -2 C-5 -8 5 -8 4.4 -2 C2 1 -2 1 -4.4 -2 Z\" fill=\"#E07A2E\"/><circle cx=\"0\" cy=\"-3\" r=\"1.6\" fill=\"#3A2A22\"/><path d=\"M-2 1 Q0 3.4 2 1 Z\" fill=\"#6E9A63\"/></g><path d=\"{{st.s8}}\" fill=\"none\" stroke=\"#7BA65E\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"{{lf.l8}}\" fill=\"#7BA65E\"/><g transform=\"{{hd.h8}}\"><circle cx=\"0\" cy=\"-3.5\" r=\"3.1\" fill=\"#F6C940\"/><circle cx=\"3.3\" cy=\"-1.1\" r=\"3.1\" fill=\"#F6C940\"/><circle cx=\"2.1\" cy=\"2.8\" r=\"3.1\" fill=\"#F6C940\"/><circle cx=\"-2.1\" cy=\"2.8\" r=\"3.1\" fill=\"#F6C940\"/><circle cx=\"-3.3\" cy=\"-1.1\" r=\"3.1\" fill=\"#F6C940\"/><circle cx=\"0\" cy=\"0\" r=\"1.9\" fill=\"#E09A1E\"/></g><path d=\"{{st.s9}}\" fill=\"none\" stroke=\"#5C8A58\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"{{lf.l9}}\" fill=\"#5C8A58\"/><g transform=\"{{hd.h9}}\"><ellipse cx=\"0\" cy=\"-5.6\" rx=\"2.5\" ry=\"5\" fill=\"#B08ED6\" transform=\"rotate(0)\"/><ellipse cx=\"0\" cy=\"-5.6\" rx=\"2.5\" ry=\"5\" fill=\"#B08ED6\" transform=\"rotate(45)\"/><ellipse cx=\"0\" cy=\"-5.6\" rx=\"2.5\" ry=\"5\" fill=\"#B08ED6\" transform=\"rotate(90)\"/><ellipse cx=\"0\" cy=\"-5.6\" rx=\"2.5\" ry=\"5\" fill=\"#B08ED6\" transform=\"rotate(135)\"/><ellipse cx=\"0\" cy=\"-5.6\" rx=\"2.5\" ry=\"5\" fill=\"#B08ED6\" transform=\"rotate(180)\"/><ellipse cx=\"0\" cy=\"-5.6\" rx=\"2.5\" ry=\"5\" fill=\"#B08ED6\" transform=\"rotate(225)\"/><ellipse cx=\"0\" cy=\"-5.6\" rx=\"2.5\" ry=\"5\" fill=\"#B08ED6\" transform=\"rotate(270)\"/><ellipse cx=\"0\" cy=\"-5.6\" rx=\"2.5\" ry=\"5\" fill=\"#B08ED6\" transform=\"rotate(315)\"/><circle cx=\"0\" cy=\"0\" r=\"2.2\" fill=\"#F2C230\"/></g><path d=\"{{st.m}}\" fill=\"none\" stroke=\"#4F8062\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"{{lf.m}}\" fill=\"#4F8062\"/>{{FLORETS}}<ellipse cx=\"{{tipX}}\" cy=\"{{tipY}}\" rx=\"1.6\" ry=\"2.4\" fill=\"#8FB0EA\"/>";

  const r2 = (i, j) => {
    const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
    return v - Math.floor(v);
  };
  const f = (v) => v.toFixed(1);
  // Soft watercolour blobs behind the meadow (fixed shapes).
  const blob = (cx, cy, rx, ry, seed) => {
    const n = 12, pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, w = 1 + (r2(i, seed) - 0.5) * 0.22;
      pts.push([cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w]);
    }
    const m = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    const s0 = m(pts[n - 1], pts[0]);
    let d = "M" + f(s0[0]) + " " + f(s0[1]);
    pts.forEach((p, i) => {
      const q = m(p, pts[(i + 1) % n]);
      d += " Q" + f(p[0]) + " " + f(p[1]) + " " + f(q[0]) + " " + f(q[1]);
    });
    return d + " Z";
  };
  // Painted to the card's edges, 236 x 314; it hangs from the bottom edge.
  const layer = (art) => `<svg class="dwa-scene dwa-bg" viewBox="0 0 236 314" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${art}</svg>`;
  const SCENE = (() => {
    let tufts = "";
    for (let i = 0; i < 30; i++) {
      const x = i * 8.2 - 3, h = 7 + r2(i, 61) * 9, lean = (r2(i, 62) - 0.5) * 8;
      tufts += `M${f(x)} 249 Q${f(x + 1)} ${f(247 - h * 0.6)} ${f(x + 2 + lean)} ${f(247 - h)} Q${f(x + 5)} ${f(247 - h * 0.5)} ${f(x + 5.5)} 249 Z `;
    }
    return layer(`<defs><linearGradient id="dwaStakeSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFDDF2"/><stop offset=".7" stop-color="#F3F6E2"/></linearGradient></defs><rect y="-60" width="236" height="374" fill="url(#dwaStakeSky)"/>
<path d="M22 72 q2 -10 13 -9 q7 -11 19 -5 q11 -2 13 7 q10 0 10 7 Z M150 52 q3 -8 12 -7 q7 -8 16 -1 q9 0 10 8 Z" fill="#FFF" opacity=".85"/>
<path d="M0 196 C44 166 92 172 132 190 C170 170 206 168 236 180 V250 H0 Z" fill="#DCEBC6"/><path d="M0 220 C50 200 104 204 146 216 C182 204 212 206 236 212 V250 H0 Z" fill="#CBE0AE"/>
<path d="${tufts}" fill="#A6C789"/><rect y="246" width="236" height="68" fill="#C3DDA0"/><path d="M12 306 q20 -3 44 0 M150 302 q30 -4 70 0 M176 256 q20 -2 42 0" fill="none" stroke="#A9CB86" stroke-width="1.6" stroke-linecap="round"/>`);
  })();
  const GROUND = `<path d="M0 200 C50 197 150 198 208 200 L208 208 L0 208 Z" fill="#C3DDA0"/>`;

  // Ground y, the gauge spike (x, full height) and the fixed stems:
  // [x, height, lean, start, speed, leaves [[at, side, length]]].
  const G = 200, MX = 150, MH = 176;
  const ST = [[40, 96, -6, 0.05, 0.4, [[0.3, 1, 12], [0.5, -1, 10]]], [70, 122, 8, 0.15, 0.45, [[0.25, -1, 13], [0.45, 1, 11]]], [98, 146, -5, 0.25, 0.5, [[0.2, 1, 14], [0.4, -1, 12], [0.62, 1, 9]]], [118, 104, 7, 0.1, 0.4, [[0.3, -1, 11], [0.55, 1, 9]]], [24, 134, 5, 0.3, 0.5, [[0.22, 1, 13], [0.44, -1, 11], [0.66, 1, 8]]], [84, 84, -4, 0.0, 0.35, [[0.25, -1, 10], [0.4, 1, 10]]], [132, 70, -5, 0.02, 0.3, [[0.35, 1, 10]]], [54, 64, -7, 0.0, 0.3, [[0.4, 1, 10]]], [12, 72, -3, 0.12, 0.35, [[0.35, 1, 9]]], [136, 126, -7, 0.35, 0.5, [[0.25, 1, 12], [0.5, -1, 10]]]];
  const ML = [[0.1, -1, 14], [0.2, 1, 13], [0.32, -1, 11]];
  const FC = ["#5B86D6", "#7FA2E4", "#4A72C4"];

  const finalOf = (s, k) => {
    const age = s.burst ? s.burst.age : 1e9;
    const isFinal = !!(s.burst && s.top && age < 1400);
    return { age, isFinal, pop: isFinal ? 1 + 0.1 * Math.sin(Math.PI * k.clamp(age / 560)) : 1 };
  };

  // The meadow's markup (card and badge share it).
  function meadow(s, k) {
    const { clamp } = k;
    const t = s.t, fr = s.progress;
    const ez = (v) => { const c = clamp(v); return c * c * (3 - 2 * c); };
    const stemAt = (bx, H, lean, hh, i) => [bx + (lean + Math.sin(t * 0.0013 + i * 1.7) * 2.2) * Math.pow(hh / H, 2), G - hh];
    const stemD = (bx, H, lean, h, i) => {
      let d = "";
      for (let j = 0; j <= 8; j++) {
        const p = stemAt(bx, H, lean, (h * j) / 8, i);
        d += (j ? " L" : "M") + f(p[0]) + " " + f(p[1]);
      }
      return d;
    };
    const leafD = (bx, H, lean, h, i, lv) => lv.map((q) => {
      const hh = q[0] * H, m = ez((h - hh) / 18);
      if (m <= 0) return "";
      const p = stemAt(bx, H, lean, hh, i), L = q[2] * m, sd = q[1];
      return "M" + f(p[0]) + " " + f(p[1]) + " Q" + f(p[0] + sd * L * 0.45) + " " + f(p[1] - L * 0.75) + " " + f(p[0] + sd * L) + " " + f(p[1] - L * 0.55) + " Q" + f(p[0] + sd * L * 0.6) + " " + f(p[1] - L * 0.05) + " " + f(p[0]) + " " + f(p[1]) + " Z";
    }).join(" ");
    const vals = {};
    ST.forEach((q, i) => {
      const g = ez((fr - q[3]) / q[4]), h = Math.max(3, q[1] * g), tip = stemAt(q[0], q[1], q[2], h, i), bl = ez((g - 0.72) / 0.28);
      vals["st.s" + i] = stemD(q[0], q[1], q[2], h, i);
      vals["lf.l" + i] = leafD(q[0], q[1], q[2], h, i, q[5]);
      vals["hd.h" + i] = "translate(" + f(tip[0]) + " " + f(tip[1]) + ") rotate(" + f(q[2] * 1.4 * g + Math.sin(t * 0.0013 + i * 1.7) * 3) + ") scale(" + Math.max(0.001, bl * 1.45 * (!s.next ? 1.08 : 1)).toFixed(3) + ")";
    });
    // The spike's tip sits at the cart's place on the tier scale.
    const mh = Math.max(5, s.y(s.shown));
    vals["st.m"] = stemD(MX, MH, 4, mh, 20);
    vals["lf.m"] = leafD(MX, MH, 4, mh, 20, ML);
    const tipP = stemAt(MX, MH, 4, mh, 20), thr = Math.max(34, mh * 0.42);
    let florets = "";
    for (let j = 0; j < 24; j++) {
      const hh = mh - 5 - j * 6.4;
      if (hh < thr - 8) break;
      const m = ez((hh - (thr - 8)) / 8), p = stemAt(MX, MH, 4, hh, 20), sz = Math.min(1.25, 0.5 + j * 0.09) * m, sd = j % 2 ? 1 : -1;
      florets += `<g transform="translate(${f(p[0] + sd * (1.6 + sz * 2))} ${f(p[1])}) scale(${Math.max(0.001, sz).toFixed(3)})"><circle cx="0" cy="0" r="3" fill="${FC[j % 3]}"/><circle cx="0" cy="0" r="0.6" fill="#FFFFFF"/></g>`;
    }
    vals.FLORETS = florets;
    vals.tipX = f(tipP[0]);
    vals.tipY = f(tipP[1] - 1);
    vals.grassTf = "translate(0 200) scale(1 " + (0.45 + 0.55 * ez(fr / 0.4)).toFixed(3) + ") translate(0 -200)";
    return MEADOW.replace(/\{\{([\w.]+)\}\}/g, (m, key) => vals[key]);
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
    const b = s.burst, t = s.t, fr = s.progress;
    const { age, isFinal } = finalOf(s, k);
    const footA = b ? clamp((age - 120) / 480) : 1;
    const head = isFinal ? 1 + 0.15 * Math.sin(Math.PI * clamp(age / 560)) : 1;
    const sy = (y) => G - y;
    let ticks = "";
    s.tiers.forEach((x) => {
      const ty = sy(x.y);
      ticks += `<path d="M${x.next ? 165 : 168} ${f(ty)} L174 ${f(ty)}" fill="none" stroke="${x.reached ? BLUE : x.next ? INK : "#8A9DA8"}" stroke-width="${x.reached ? 2.2 : x.next ? 1.8 : 1.3}" stroke-linecap="round"/>`;
    });
    let nextTxt = "";
    if (s.next) {
      // Long labels ("100%") get tighter type so the pill stays inside the picture.
      const long = s.next.label.length > 3 ? ";font-size:9px;padding:0 2px;letter-spacing:-.2px" : "";
      nextTxt = `<span class="dwa-next" style="top:${f(Math.max(2, sy(s.tiers[s.index + 1].y) - 8))}px${long}">${esc(s.next.label)}</span>`;
    }
    const fo = clamp((fr - 0.45) / 0.15), fx = 86 + Math.sin(t * 0.0007) * 46, fy = 70 + Math.sin(t * 0.0011) * 22 + Math.sin(t * 0.004) * 3;
    const flap = (0.25 + 0.75 * Math.abs(Math.sin(t * 0.014))).toFixed(2);
    const fly = `<g transform="translate(${f(fx)} ${f(fy)}) rotate(${f(Math.cos(t * 0.0007) * 20)})" opacity="${fo.toFixed(2)}"><path d="M0 0 L-5 -4.6 Q-7 -1 -4 1.6 Z" fill="#F2B632" transform="scale(${flap} 1)"/><path d="M0 0 L5 -4.6 Q7 -1 4 1.6 Z" fill="#F6C940" transform="scale(${flap} 1)"/><path d="M0 -2 L0 2.4" stroke="#3A2A22" stroke-width="0.9" stroke-linecap="round"/></g>`;
    const confetti = confettiAt(s, k, 10, 216, 90, 60, ["#5B86D6", "#E8503A", "#F6C940", "#F08DB0", "#6E9A63", BG]);
    const foot = s.next
      ? `<span class="dwa-big">${esc(s.money(s.remaining))} more</span><span class="dwa-small">to grow to <b style="color:#2B4590">${esc(s.next.label)} off</b></span>`
      : `<span class="dwa-big" style="font-size:17px;line-height:1.05;color:#2B4590">Full bloom. Maxed out</span><span class="dwa-small" style="font-size:11px;line-height:1.5">best price unlocked</span>`;

    return `<div class="dwa-card dwa-clear">${SCENE}
<div class="dwa-confetti">${confetti}</div>
<div class="dwa-head">
  <div style="display:flex;flex-direction:column;gap:2px"><span class="dwa-now" style="transform:scale(${head.toFixed(3)})">${esc(s.current ? s.current.label : "0%")} off</span></div>
  <span class="dwa-x" data-dwa-close><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M1.5 1.5 L10.5 10.5 M10.5 1.5 L1.5 10.5"/></svg></span>
</div>
<div class="dwa-stage">
  <svg width="208" height="208" viewBox="0 0 208 208" aria-hidden="true" style="overflow:visible">${GROUND}${ticks}${meadow(s, k)}${fly}</svg>
  ${nextTxt}
</div>
<div class="dwa-foot" style="opacity:${footA.toFixed(3)};transform:translateY(${(6 * (1 - out3(footA))).toFixed(1)}px)">${foot}</div>
</div>`;
  }

  // Closed badge (no chip, no backdrop): the same meadow in small, with the
  // current label on a blue pill. The host wraps it in the dwa-mini button.
  function mini(s, k) {
    const { clamp, out3, esc } = k;
    const { age, isFinal, pop } = finalOf(s, k);
    let rays = "";
    if (isFinal) {
      const cols = ["#5B86D6", "#F6C940", "#E8503A"];
      for (let j = 0; j < 10; j++) {
        const pr = clamp((age - (j % 2) * 50) / 600), a = (j / 10) * Math.PI * 2, d0 = 36 + 10 * out3(pr), L = 6 * (1 - pr) + 1;
        rays += `<path d="M${f(38 + Math.cos(a) * d0)} ${f(38 + Math.sin(a) * d0)} L${f(38 + Math.cos(a) * (d0 + L))} ${f(38 + Math.sin(a) * (d0 + L))}" stroke="${cols[j % 3]}" stroke-width="2" stroke-linecap="round" stroke-opacity="${(pr <= 0 ? 0 : 1 - pr).toFixed(2)}"/>`;
      }
    }
    return `<span class="dwa-mbadge">
<svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true"><g transform="translate(42 72) scale(${(0.4 * pop).toFixed(4)}) translate(-84 -204)">${meadow(s, k)}</g></svg>
<svg width="84" height="84" viewBox="0 0 76 76" aria-hidden="true" style="pointer-events:none">${rays}</svg>
<span class="dwa-mlbl">${esc(s.current ? s.current.label : "0%")} off</span>
</span>`;
  }

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "hg-stake",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,700&family=Work+Sans:wght@400;600&display=swap",
      // s.y runs 0..176: the spike's height from the ground to the top tick.
      base: 0,
      span: MH,
      minGap: 24,
      // Stems sway and the butterfly flies all the time.
      idleMs: 120,
      render,
      mini,
      pill: () => ({ fill: BLUE, text: INK }),
    });
  }

  window.DiscountWidgets.register("hg-stake", { mount });
})();
