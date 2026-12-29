/*
  Renderer: cl-sketch ("The fashion sketch", shoes and fashion).
  A pencil draws a high heel, line by line, as the cart fills. Closed, a small
  tile with the heel, a progress line and the discount is the badge.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#292929";
  const RED = "#941D24";
  const FONT = "'Jost','Century Gothic',system-ui,sans-serif";

  const CSS = `
.dwa-cl-sketch .dwa-card{position:relative;box-sizing:border-box;width:276px;padding:14px 14px 13px;background:#FFFFFF;border:1px solid #E8E4DF;box-shadow:0 2px 14px rgba(0,0,0,.07);color:${INK};font-family:${FONT};font-weight:400}
.dwa-cl-sketch .dwa-card>svg{display:block;width:100%;height:auto;overflow:hidden}
.dwa-cl-sketch .dwa-x{position:absolute;right:4px;top:4px;width:30px;height:30px;display:flex;align-items:center;justify-content:center;z-index:2}
.dwa-cl-sketch .dwa-x:hover{opacity:.6}
.dwa-cl-sketch .dwa-note{padding-top:12px;text-align:center;font-size:14px;line-height:1.25;font-variant-numeric:tabular-nums}
.dwa-cl-sketch .dwa-tiers{display:flex;justify-content:center;padding-top:8px;line-height:1.3}
.dwa-cl-sketch .dwa-tier{flex:0 1 52px;min-width:0;text-align:center;white-space:nowrap;color:#6B665F}
.dwa-cl-sketch .dwa-tier.is-reached{color:${RED}}
.dwa-cl-sketch .dwa-tier.is-current{font-weight:500}
.dwa-cl-sketch .dwa-tier.is-current span{border-bottom:1px solid ${RED}}
.dwa-cl-sketch .dwa-badge{position:relative;display:block;width:68px;height:77px}
.dwa-cl-sketch .dwa-mlbl{position:absolute;left:50%;bottom:0;transform:translateX(-50%);min-width:34px;padding:2px 8px;box-sizing:border-box;border-radius:10px;background:${INK};color:#FFFFFF;text-align:center;white-space:nowrap;font-family:${FONT};font-weight:500;font-size:12.5px;line-height:15px;box-shadow:0 0 0 2px #FFFFFF}
.dwa-cl-sketch .dwa-tile{box-sizing:border-box;padding-bottom:7px;width:68px;height:68px;display:flex;flex-direction:column;gap:6px;align-items:center;justify-content:center;background:#FFFFFF;border:1px solid #E8E4DF;box-shadow:0 2px 14px rgba(0,0,0,.07)}
.dwa-cl-sketch .dwa-bar{display:block;width:36px;height:1px;background:#DDD8D2}
.dwa-cl-sketch .dwa-bar>span{display:block;height:1px;background:${RED}}
`;

  // ---------- the sketch ----------
  const cl = (v) => Math.max(0, Math.min(1, v));
  const ph = (t, a, b) => { const c = cl((t - a) / (b - a)); return c * c * (3 - 2 * c); };
  const r1 = (v) => Math.round(v * 100) / 100;
  // One pen line. k: how much of it is drawn (0..1).
  const S = (d, o) => {
    const k = o.k == null ? 1 : cl(o.k), op = o.o == null ? 1 : r1(o.o);
    if (k <= 0 || op <= 0) return "";
    return `<path d="${d}" fill="${o.fill || "none"}" stroke="${o.stroke || INK}" stroke-width="${o.w == null ? 0.9 : o.w}"${op < 1 ? ` opacity="${op}"` : ""}${o.tr ? ` transform="${o.tr}"` : ""}${k < 1 ? ` pathLength="100" stroke-dasharray="${r1(k * 100)} 300"` : ""}/>`;
  };
  // Point at u (0..1) on a cubic curve.
  const cub = (p, u) => {
    const v = 1 - u, a = v * v * v, b = 3 * v * v * u, c = 3 * v * u * u, d = u * u * u;
    return [a * p[0] + b * p[2] + c * p[4] + d * p[6], a * p[1] + b * p[3] + c * p[5] + d * p[7]];
  };

  // The heel's strokes in drawing order: [start, end, curves].
  const SK = [
    [0, 0.25, [[84, 64, 104, 70, 122, 97, 146, 107], [146, 107, 164, 112, 188, 112, 207, 109]]],
    [0.25, 0.5, [[76, 57, 78, 78, 81, 96, 83, 113], [83, 113, 85, 113, 86, 113, 88, 113], [88, 113, 88, 98, 92, 84, 103, 74]]],
    [0.5, 0.62, [[76, 57, 72, 48, 71, 38, 73, 28], [73, 28, 92, 54, 116, 76, 150, 80]]],
    [0.62, 0.75, [[150, 80, 176, 82, 198, 94, 208, 103], [208, 103, 211, 107, 210, 109, 207, 109]]],
    [0.75, 0.88, [[152, 80, 140, 60, 124, 66, 132, 77], [132, 77, 136, 86, 146, 85, 152, 80], [152, 80, 160, 58, 180, 62, 173, 75], [173, 75, 170, 84, 160, 85, 152, 80]]],
    [0.88, 1, [[152, 80, 146, 88, 141, 94, 134, 97], [134, 97, 142, 94, 150, 88, 152, 80], [152, 80, 157, 90, 163, 95, 171, 98]]]];
  const cd = L => 'M' + L[0][0] + ' ' + L[0][1] + L.map(c => ' C' + c.slice(2).join(' ')).join('');
  // t: how much of the shoe is drawn (0..1).
  function heel(t) {
    const out = [S('M52 113.5 L232 113.5', { stroke: '#CFCBC6', w: 0.6 }), S('M80 16 L86 122 M58 22 C96 66 150 74 222 108', { stroke: '#DAD6D1', w: 0.6 }), S('M146 116 C140 88 164 70 190 82 C218 94 222 114 204 118', { stroke: '#E3DFDA', w: 0.6 })];
    out.push(S('M73 28 C92 54 116 76 150 80 C176 82 198 94 208 103 C211 107 210 109 207 109 C188 112 164 112 146 107 C122 97 104 70 84 64 L76 57 C72 48 71 38 73 28 Z', { fill: RED, stroke: 'none', o: 0.13 * ph(t, 0.72, 1) }));
    let tip = null;
    SK.forEach((g, n) => { const k = cl((t - g[0]) / (g[1] - g[0])); if (k <= 0) return; const d = cd(g[2]), c = n > 3 ? RED : INK;
      out.push(S(d, { k, w: 1.15, stroke: c }), S(d, { k, w: 0.5, stroke: c, o: 0.45, tr: 'translate(0.9 -0.8)' }));
      if (k < 1) { const q = []; g[2].forEach(s => { for (let i = 0; i <= 24; i++) q.push(cub(s, i / 24)); }); let L = 0; const a = [0]; for (let i = 1; i < q.length; i++) { L += Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]); a.push(L); } const j = a.findIndex(v => v >= k * L); tip = q[Math.max(0, j)]; } });
    out.push(S('M73 28 C82 30 90 40 98 48 C112 62 130 74 150 80', { k: ph(t, 0.62, 0.75), w: 0.6 }), S('M172 88 C184 92 194 98 200 104 M80 60 C81 74 83 90 85 106', { k: ph(t, 0.7, 0.85), w: 0.45, o: 0.5 }));
    if (tip) { const g = `translate(${r1(tip[0])} ${r1(tip[1])}) rotate(38)`; out.push(S('M0 0 L-2.4 -8 L2.4 -8 Z', { fill: '#EBDCC6', w: 0.6, tr: g }), S('M0 0 L-0.8 -2.6 L0.8 -2.6 Z', { fill: INK, w: 0.4, tr: g }), S('M-2.4 -8 L-2.4 -44 L2.4 -44 L2.4 -8 Z M-0.8 -8 L-0.8 -44', { fill: '#FFFFFF', w: 0.7, tr: g }), S('M-2.4 -44 L-2.4 -48 L2.4 -48 L2.4 -44 Z', { fill: RED, w: 0.7, tr: g })); }
    return out.join("");
  }

  // ---------- card and badge ----------
  function render(s, k) {
    const { esc } = k;
    const note = s.next
      ? `${esc(s.money(s.remaining))} away from ${esc(s.next.label)} off`
      : `${esc(s.current ? s.current.label : "")} off unlocked`;
    const longest = Math.max(...s.tiers.map((x) => String(x.label).length));
    const size = Math.min(13, (Math.min(52, 246 / s.tiers.length) - 5) / (longest * 0.55));
    const tiers = s.tiers
      .map((x) => `<span class="dwa-tier${x.reached ? " is-reached" : ""}${x.current ? " is-current" : ""}"><span>${esc(x.label)}</span></span>`)
      .join("");
    return `<div class="dwa-card">
<span class="dwa-x" data-dwa-close><svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="${INK}" stroke-width="1" stroke-linecap="round"><path d="M1 1 L9 9 M9 1 L1 9"/></svg></span>
<svg viewBox="0 0 260 134" stroke-linecap="round" stroke-linejoin="round">${heel(s.progress)}</svg>
<div class="dwa-note">${note}</div>
<div class="dwa-tiers" style="font-size:${k.f(size)}px">${tiers}</div>
</div>`;
  }

  const mini = (s, k) =>
    `<span class="dwa-badge"><span class="dwa-tile"><svg width="36" height="29" viewBox="0 0 32 26" fill="none" stroke="${INK}" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 3 C9 11 15 15 21 16 C25 17 28 19 28.5 22 C23 23.4 18 22.4 15 19 C12 15.6 10 13 7 11.6 M4 3 C3.2 6 3.8 9 5 11 L6 23 L7.5 23 C7.5 19 8 16 10 14"/></svg><span class="dwa-bar"><span style="width:${(s.progress * 100).toFixed(1)}%"></span></span></span><span class="dwa-mlbl">${s.current ? k.esc(s.current.label) : "0%"} off</span></span>`;

  function mount(root, ctx) {
    window.DiscountWidgets.art.mount(root, ctx, {
      name: "cl-sketch",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Jost:wght@400;500&display=swap",
      render, // nothing moves between cart changes, so no idleMs
      pill: () => ({ fill: RED, text: INK }),
      mini,
    });
  }

  window.DiscountWidgets.register("cl-sketch", { mount });
})();
