/*
  Renderer: cl-gift ("The unrolling ribbon", fashion and gifts).
  A roll of satin ribbon unrolls as the cart fills, past a gift box for every
  discount. A box opens when its discount is reached: the lid swings up and a card
  with the percentage rises out of it. A tier with only free shipping is a
  delivery van that lifts off. At the last one the ribbon rolls out underneath.
  With a single discount there is one big box.
  Closed, the same scene is the badge, with the discount below.
  Drawn by the shared art host in dw-core.js (DiscountWidgets.art).
*/
(function () {
  const INK = "#3A1A16";
  const RED = "#A3182D";
  const SERIF = "'Newsreader',Georgia,serif";
  // The host's placeholder for free shipping, with a capital letter.
  const FREE_SHIPPING = "\uE012";

  // The pictures are backgrounds, so redrawing a frame never reloads them.
  const PICTURES = `
.dwa-cl-gift .dwa-ribbon i{background-image:url(data:image/webp;base64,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)}
.dwa-cl-gift .is-long .dwa-ribbon i{background-image:url(data:image/webp;base64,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)}
.dwa-cl-gift :is(.dwa-box,.dwa-front){background-image:url(data:image/webp;base64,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)}
.dwa-cl-gift .dwa-lid{background-image:url(data:image/webp;base64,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)}
`;
  const CSS = `
.dwa-cl-gift .dwa-body{zoom:.9}
.dwa-cl-gift .dwa-card{position:relative;box-sizing:border-box;width:468px;padding:20px 16px 14px;background:#FDF6ED;color:${INK};box-shadow:0 3px 18px rgba(58,26,22,.12);font-family:${SERIF};font-weight:400}
.dwa-cl-gift .dwa-x{position:absolute;right:4px;top:4px;width:34px;height:34px;display:flex;align-items:center;justify-content:center;z-index:2}
.dwa-cl-gift .dwa-x:hover{opacity:.6}
.dwa-cl-gift .dwa-title{display:flex;align-items:center;justify-content:center;height:38px;margin:0 14px 4px;font-size:var(--size);letter-spacing:-.5px;white-space:nowrap;font-variant-numeric:lining-nums tabular-nums}
.dwa-cl-gift .dwa-title em{font-style:italic;color:${RED}}
.dwa-cl-gift .with-stops .dwa-title{justify-content:flex-start;height:24px;margin:0 24px 4px 0;letter-spacing:.2px}
.dwa-cl-gift .with-stops .dwa-x{top:15px}
.dwa-cl-gift .dwa-scene{display:block;position:relative}
.dwa-cl-gift .dwa-scene>*{position:absolute;display:block;background-repeat:no-repeat;background-size:100% 100%}
.dwa-cl-gift .dwa-rail{height:3px;background:linear-gradient(#DDD5CC,#C4BBB1)}
.dwa-cl-gift .dwa-ribbon{left:0;overflow:hidden}
.dwa-cl-gift .dwa-ribbon i{position:absolute;left:0;top:0;display:block;background-repeat:no-repeat;background-size:100% 100%}
.dwa-cl-gift .dwa-lid{transform-origin:90% 50%}
.dwa-cl-gift .dwa-front{clip-path:polygon(0 50%,6% 50%,43.3% 61%,94% 49.4%,100% 49.4%,100% 100%,0 100%)}
.dwa-cl-gift .dwa-inside{overflow:hidden}
.dwa-cl-gift .dwa-out{position:absolute;box-sizing:border-box;border-radius:4px 4px 0 0;background:linear-gradient(#B92138,${RED});box-shadow:inset 0 0 0 1px rgba(255,236,220,.35),0 1px 4px rgba(58,26,22,.3);color:#FFF8EF;text-align:center;font-family:'Jost','Century Gothic',sans-serif;font-weight:500;font-variant-numeric:lining-nums}
.dwa-cl-gift .dwa-roll{left:0;top:0;overflow:visible}
.dwa-cl-gift .dwa-van{overflow:visible;transform-origin:60% 80%}
.dwa-cl-gift .dwa-scale{position:relative;height:20px;font-size:15px;line-height:20px;font-variant-numeric:lining-nums tabular-nums}
.dwa-cl-gift .dwa-scale>span{position:absolute;white-space:nowrap}
.dwa-cl-gift .with-stops .dwa-scale{height:var(--scale);margin-top:-3px;font-size:var(--money)}
.dwa-cl-gift .dwa-stop{text-align:center;font-size:var(--money)}
.dwa-cl-gift .dwa-stop small{display:block;font:400 var(--note)/16px 'Jost','Century Gothic',sans-serif;color:#6B4A44;white-space:normal}
.dwa-cl-gift .dwa-stop.is-reached small{color:${RED}}
.dwa-cl-gift .dwa-badge{display:flex;flex-direction:column;align-items:center}
.dwa-cl-gift .dwa-mlbl{margin-top:1px;min-width:34px;padding:2px 9px;box-sizing:border-box;border-radius:10px;background:${RED};color:#FFF8EF;text-align:center;white-space:nowrap;font:400 13px/16px 'Jost','Century Gothic',sans-serif;font-variant-numeric:lining-nums;box-shadow:0 0 0 2px #FDF6ED}
@media (max-width:540px){
.dwa-cl-gift .dwa-body{zoom:.612}
.dwa-cl-gift .with-stops .dwa-title{height:32px;font-size:var(--size-phone)}
.dwa-cl-gift .dwa-scale{height:24px;font-size:18px;line-height:24px}
.dwa-cl-gift .with-stops .dwa-scale{height:var(--scale-phone);font-size:var(--money-phone)}
.dwa-cl-gift .dwa-stop{font-size:var(--money-phone)}
.dwa-cl-gift .dwa-stop small{font-size:var(--note-phone);line-height:20px}
}
@media (max-width:350px){.dwa-cl-gift .dwa-body{zoom:.522}}
${PICTURES}`;

  // The open lid: how far right and up, in box widths, and its tilt.
  const LID = [0.12, 0.36, 30];

  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const smooth = (v) => v * v * (3 - 2 * v);

  // Sizes of the scenes. The roll starts at x0 with radius r0 and shrinks to r1,
  // standing on `floor`; `depth` and `dx` are the ribbon's width seen from the
  // side; `lift` is how far things rise. `ribbon` is [top, height, image w, h].
  const BIG = { id: "dwaGiftB", x0: 80, r0: 15, floor: 80, depth: 10, dx: 4, lift: 9, line: [1.5, 0.9] };
  const MINI = { id: "dwaGiftS", x0: 51, r0: 10, floor: 40, depth: 6.5, dx: 2.5, lift: 5, line: [1.1, 0.6], ribbon: [15, 29, 232, 28.3] };
  const ONE_BOX = {
    big: { ...BIG, w: 436, h: 88, floor: 70, r1: 3, rise: 1.2, x1: 344, end: 358, tail: 430, ribbon: [31, 45, 434, 45], rail: 64, stops: [{ left: 362, top: 17, w: 68 }] },
    mini: { ...MINI, w: 150, h: 50, r1: 2, rise: 2, x1: 90, end: 96, tail: 146, stops: [{ left: 98, top: 0, w: 52 }] },
  };

  // A scene with evenly spaced tiers: a box for each discount and a van for
  // free shipping alone.
  function sceneFor(tiers, small) {
    const n = tiers.length;
    const front = small ? 2 : 4; // everything stands a little nearer than the ribbon
    const g = small
      ? { ...MINI, w: Math.min(260, 190 + Math.max(0, n - 3) * 22), h: 50, r1: 1.8, front }
      : { ...BIG, w: 436, h: 114, floor: 96, r1: 2.4, front, ribbon: [57, 45, 434, 45], rail: 90 };
    const lastAt = g.w - (small ? 25.5 : 41), firstAt = (small ? [0, 0, 108.5, 86] : [0, 0, 240, 150])[n] || (small ? 79 : 132);
    g.space = n > 1 ? (lastAt - firstAt) / (n - 1) : 150;
    const vanW = Math.min(small ? 41 : 62, g.space * 0.72) * (small ? 1.146 : 1.015);
    const boxW = small ? Math.min(46, g.space * 0.88) : Math.min(59.5, g.space * 0.85);
    g.stops = tiers.map((t, i) => {
      const center = lastAt - (n - 1 - i) * g.space, onlyShipping = t.adds && !/\d/.test(t.label), w = onlyShipping ? vanW : boxW;
      const top = g.floor + front - w * (onlyShipping ? (small ? 0.809 : 0.838) : 0.9);
      return { van: onlyShipping, center, w, top, left: center - w / 2 };
    });
    g.end = g.stops[n - 1].left + (g.stops[n - 1].van ? 0 : 2);
    // Where the ribbon ends once it has rolled out under the last picture.
    g.tail = lastAt + g.stops[n - 1].w * 0.44;
    g.rise = 1.2;
    if (small) g.ribbon = [15, 29, Math.max(232, g.tail + 2), 28.3];
    // Where the roll is at each cart total. It touches a box when the tier is
    // reached and goes on behind it; it rolls past the van.
    const radius = (x) => Math.sqrt(g.r0 * g.r0 - ((g.r0 * g.r0 - g.r1 * g.r1) * (x - g.x0)) / (g.end - g.x0));
    g.way = [[0, g.x0]];
    tiers.forEach((t, i) => {
      const o = g.stops[i], before = g.way[g.way.length - 1][1], from = t.threshold;
      const passes = o.van && i < n - 1;
      const x = passes ? o.center + o.w * 0.16 : o.left - radius(Math.max(g.x0, o.left - 10)) - g.dx;
      g.way.push([from, Math.max(before + 1, x)]);
    });
    g.x1 = g.way[g.way.length - 1][1];
    return g;
  }

  const gradient = (id, list, more = "") => `<linearGradient id="${id}" ${more}>${list.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`;
  const radial = (id, list, more = "") => gradient(id, list, more).replace(/linearGradient/g, "radialGradient");
  const ROLL_COLORS = [[0, "#6A0A1C"], [0.3, "#A81F37"], [0.5, "#D0566B"], [0.7, "#A21B33"], [1, "#560715"]];
  const FLOOR_STOPS = [0.42, 0.2, 0].map((o, i) => `<stop offset="${[0, 0.55, 1][i]}" stop-color="#4A2A1A" stop-opacity="${o}"/>`).join("");

  // The van, tied up like a present. `up` is 0 on the ground and 1 in the air.
  function van(id, f, up) {
    const down = 'x1="0" y1="0" x2="0" y2="1"', across = 'x1="0" y1="0" x2="1" y2="1"';
    const wheel = (x) => `<g transform="translate(${x} 106)"><circle r="19" fill="#4A3831"/><circle r="15.5" fill="#2B211E"/><g transform="rotate(${f(up * 92)})"><circle r="9.5" fill="url(#${id}r)"/><path d="M0 -8.5V8.5M-7.4 -4.2L7.4 4.2M-7.4 4.2L7.4 -4.2" stroke="#8E7D70" stroke-width="1.8"/><circle r="2.8" fill="${RED}"/></g></g>`;
    const wind = (color, o) => `<path d="M10 42H33M3 62H33M12 82H33" fill="none" stroke="${color}" stroke-width="5.5" stroke-linecap="round" opacity="${f(o)}"/>`;
    return `<defs>${gradient(id + "c", [[0, "#FFFAF3"], [0.55, "#F5EADD"], [1, "#DECDBA"]], down)}${gradient(id + "b", [[0, "#FBF2E7"], [1, "#D9C6B2"]], across)}${gradient(id + "g", [[0, "#A89B94"], [0.45, "#5F504A"], [1, "#382B27"]], across)}${gradient(id + "v", [[0, "#7D0C1E"], [0.4, "#BE2840"], [1, "#7A0B1D"]])}${radial(id + "q", [[0, "#D23A4E"], [0.45, "#A5162B"], [1, "#5C0714"]], 'cx=".45" cy=".3" r=".8"')}${radial(id + "r", [[0, "#FFFBF5"], [1, "#BBAA9B"]], 'cx=".4" cy=".35" r=".75"')}</defs>
${wind("#CDBEB0", 1)}${wind(RED, up)}
<path d="M46 98H192V105Q192 108 188 108H50Q46 108 46 104Z" fill="#5A463C"/>
<path d="M138 34H162Q171 34 175 42L188 68Q194 74 194 83V96Q194 102 188 102H138Z" fill="url(#${id}b)" stroke="#C4AF9A"/>
<path d="M149 43H161Q166 43 168.5 48L179 69H149Z" fill="url(#${id}g)"/><path d="M153 46H159L166 66H153Z" fill="#FFF" opacity=".18"/>
<path d="M145 40V100" stroke="#C4AF9A" stroke-width="1.2"/><path d="M150 77H158" stroke="#9C8674" stroke-width="2.4" stroke-linecap="round"/><path d="M188 80Q194 80 194 87H188Z" fill="#F3C98B"/>
<rect x="42" y="12" width="98" height="90" rx="6" fill="url(#${id}c)" stroke="#CDB9A4"/><path d="M47 13.5H135" stroke="#FFF" stroke-width="2.5" stroke-linecap="round"/><path d="M42 94H140V96Q140 102 134 102H48Q42 102 42 96Z" fill="#B79F89" opacity=".4"/>
<rect x="83" y="12" width="15" height="90" fill="url(#${id}v)"/>
<path d="M88 13C78 15 68 20 62 30L70 30L72 37C78 27 86 20 92 16ZM93 13C103 15 113 20 119 30L111 30L109 37C103 27 95 20 89 16Z" fill="url(#${id}q)"/>
<path d="M89 11C80 -6 66 -18 56 -14C48 -9 50 6 57 12C67 18 80 16 89 12ZM92 11C101 -6 115 -18 125 -14C133 -9 131 6 124 12C114 18 101 16 92 12Z" fill="url(#${id}q)" stroke="#5A0813" stroke-width=".8"/><path d="M84 8C76 0 68 -3 60 0C60 6 70 10 84 10ZM97 8C105 0 113 -3 121 0C121 6 111 10 97 10Z" fill="#5A0713" opacity=".7"/>
<rect x="84" y="4" width="13" height="14" rx="5" fill="url(#${id}q)" stroke="#5A0813" stroke-width=".8"/>${wheel(72)}${wheel(163)}`;
  }

  // The roll of ribbon, standing on its edge at x with radius r.
  function roll(g, f, x, r, opacity) {
    const { depth: d, dx, floor } = g, y = floor - r, n = Math.hypot(dx, d), nx = (d / n) * r, ny = (dx / n) * r;
    const oval = (cx, cy, a, b) => `M${f(cx - a)} ${f(cy)}a${f(a)} ${f(b)} 0 1 0 ${f(2 * a)} 0a${f(a)} ${f(b)} 0 1 0 ${f(-2 * a)} 0Z`;
    const pitch = Math.min(g.r0 * 0.17, (Math.PI * (g.r0 * g.r0 - g.r1 * g.r1)) / (g.end - g.x0));
    let wound = "", shine = "";
    for (let t = 0; t < 90; t += 0.3) {
      const q = r - 0.6 - (pitch * t) / (2 * Math.PI);
      if (q < 0.9) break;
      const at = `${f(x + q * Math.sin(t))} ${f(y + q * Math.cos(t))}`, turn = t % (2 * Math.PI);
      wound += (t ? "L" : "M") + at;
      if (turn > 2.7 && turn < 4.1) shine += (turn - 0.3 <= 2.7 ? "M" : "L") + at;
    }
    const line = (path, color, width, o) => `<path d="${path}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" opacity="${o}"/>`;
    return `<svg class="dwa-roll" width="${g.w}" height="${g.h}" viewBox="0 0 ${g.w} ${g.h}" aria-hidden="true" style="opacity:${f(opacity)}"><defs>${gradient(g.id, ROLL_COLORS)}<radialGradient id="${g.id}f">${FLOOR_STOPS}</radialGradient></defs>
<path d="${oval(x + r * 0.35 + dx / 2, floor - d * 0.3, r * 1.6, d * 0.8)}" fill="url(#${g.id}f)"/>
<path d="${oval(x + r * 0.2, floor + 0.3, r * 0.75, 1.6)}" fill="#3A1A10" opacity=".2"/>
<path d="M${f(x - nx)} ${f(y - ny)}L${f(x + dx - nx)} ${f(y - d - ny)}A${f(r)} ${f(r)} 0 0 1 ${f(x + dx + nx)} ${f(y - d + ny)}L${f(x + nx)} ${f(y + ny)}Z" fill="url(#${g.id})"/>
<path d="${oval(x, y, r, r)}" fill="#5E0819"/>${line(wound, "#B52A41", g.line[0], 1)}${line(shine, "#EFA0AC", g.line[1], 0.75)}</svg>`;
  }

  function mount(root, ctx) {
    const last = ctx.tiers.length - 1, max = ctx.tiers[last].threshold;
    const many = last > 0 || ctx.tiers[0].adds; // else one big box
    const scenes = many
      ? { big: sceneFor(ctx.tiers, false), mini: sceneFor(ctx.tiers, true) }
      : ONE_BOX;

    // From a cart total to the roll's place and back.
    const between = (list, from, to, v) => {
      let i = 1;
      while (i < list.length - 1 && v > list[i][from]) i++;
      const a = list[i - 1], b = list[i];
      return a[to] + (b[to] - a[to]) * clamp((v - a[from]) / (b[from] - a[from]));
    };
    const way = (g) => g.way || [[0, g.x0], [max, g.x1]];
    const place = (g, v) => between(way(g), 0, 1, v);
    const amount = (g, x) => between(way(g), 1, 0, x);

    let speed = 0; // px per ms in the big scene
    // How far the roll still goes behind the last box, and how much of that is done.
    const rest = scenes.big.tail - scenes.big.dx * 0.8 - scenes.big.x1;
    let rolled = null;
    // The ribbon unrolls at a steady pace instead of gliding to the new total.
    function step(shown, target, dt) {
      const g = scenes.big, ending = target >= max;
      if (ending && shown >= max) return target; // move() rolls it out from here
      // On its way to the end it does not slow down at the last box.
      const goal = ending ? g.x1 + rest : place(g, target);
      let x = place(g, shown);
      speed += (clamp((goal - x) / 420, -0.058, 0.058) - speed) * Math.min(1, dt / 170);
      x = clamp(x + speed * dt, g.x0, g.x1);
      if (ending && x >= g.x1 - 0.01) return target;
      if (Math.abs(goal - x) < 0.2 && Math.abs(speed) < 0.004) {
        speed = 0;
        return target;
      }
      // Never past a tier the cart has not reached.
      return Math.min(amount(g, x), Math.max(shown, target));
    }

    // How far each box has opened or the van has risen, from 0 to 1. It moves
    // both ways, so taking things out of the cart closes them again. Meanwhile the
    // roll goes on behind the last one at the speed it came with; it comes back
    // quicker than a box closes.
    const OPEN_MS = 1800, CLOSE_MS = 1000, ROLL_BACK_MS = 300;
    let levels = null, drawnAt = 0, busy = false;
    function move(s) {
      const goals = s.tiers.map((t) => Number(t.reached)), end = s.maxed ? rest : 0;
      const dt = clamp(s.t - drawnAt, 0, 64);
      drawnAt = s.t;
      levels = !levels || s.reduceMotion
        ? goals
        : levels.map((v, i) => goals[i]
          ? Math.min(1, v + dt / OPEN_MS)
          : Math.max(0, v - dt / CLOSE_MS));
      if (rolled === null || s.reduceMotion) rolled = end;
      else if (!s.maxed) rolled = Math.max(0, rolled - (rest * dt) / ROLL_BACK_MS);
      else if (rolled < rest) {
        speed += (Math.min(0.058, (rest - rolled) / 420) - speed) * Math.min(1, dt / 170);
        rolled = Math.min(rest, rolled + Math.max(0.004, speed) * dt);
        if (rolled === rest) speed = 0;
      }
      busy = rolled !== end || levels.some((v, i) => v !== goals[i]);
      return levels.map(smooth);
    }

    function scene(s, k, g, small) {
      const f = k.f, px = (left, top, w, h) => `left:${f(left)}px;top:${f(top)}px;width:${f(w)}px;height:${f(h)}px`;
      const shadow = (rgb) => `background:radial-gradient(closest-side,rgba(${rgb},.4),rgba(${rgb},0))`;
      const open = move(s);
      const x = place(g, s.shown);
      const r = Math.sqrt(Math.max(0, g.r0 * g.r0 - ((g.r0 * g.r0 - g.r1 * g.r1) * (x - g.x0)) / (g.end - g.x0)));
      // At the end the roll goes on behind the last picture, which rises, until it
      // is used up: it fades and the ribbon's end shows.
      const under = rolled / rest;
      const rollX = x + under * (g.tail - g.dx * 0.8 - x), width = rollX + g.dx * 0.8;
      const rollOpacity = clamp((1 - under) * 6);
      const [top, height, imgW, imgH] = g.ribbon;
      const vans = [], boxes = [];
      g.stops.forEach((o, i) => {
        const up = open[i], w = o.w;
        if (o.van) {
          const lift = (up * g.lift * w) / (small ? 47 : 74), rise = lift * 1.85 + (small ? 0 : up * 12);
          vans.push(`<span style="${px(o.left + w * 0.18, g.floor + g.front - w * (small ? 0.155 : 0.17), w * 0.83, w * 0.13)};${shadow("74,42,26")};transform:translateX(${f(lift)}px) scale(${f(1 - up * 0.2)});opacity:${f(1 - up * 0.45)}"></span>
<svg class="dwa-van" viewBox="0 -24 200 148" aria-hidden="true" style="${px(o.left, o.top, w, w * 0.74)};transform:translate(${f(lift)}px,${f(-rise)}px) rotate(${f(up * 4)}deg)">${van(g.id + "v", f, up)}</svg>`);
          return;
        }
        // Reached, a box rises like the van. Its lid swings up on its right edge and
        // then the discount comes out, from behind the front of the box.
        const lift = many ? (up * g.lift * w) / (small ? 41 : 59.5) : up * g.lift, rise = lift * g.rise;
        const h = w * 0.9, at = px(o.left, o.top, w, h), lid = smooth(clamp(up / 0.75)), out = smooth(clamp((up - 0.35) / 0.65));
        const raised = `transform:translateY(${f(-rise)}px)`;
        let card = "";
        if (!small && out > 0) {
          const text = (/[\d.,]+%/.exec(s.tiers[i].label) || [s.tiers[i].label])[0], cw = w * 0.56, ch = w * 0.46;
          const size = Math.min(w * 0.29, (cw * 0.82) / (text.length * 0.56));
          card = `<span class="dwa-inside" style="${px(o.left, o.top - h, w, h * 1.84)};${raised}"><span class="dwa-out" style="${px(w * 0.43 - cw / 2, h * 1.62 - out * h * 0.56, cw, ch)};font-size:${f(size)}px;line-height:${f(ch * 0.86)}px">${k.esc(text)}</span></span><span class="dwa-front" style="${at};${raised}"></span>`;
        }
        boxes.push(`<span style="${px(o.left - w * 0.03, o.top + w * 0.78, w * 1.06, w * 0.18)};${shadow("40,4,10")};transform:scale(${f(1 - up * 0.2)});opacity:${f(many ? 1 - up * 0.45 : up * 0.55)}"></span><span class="dwa-box" style="${at};${raised}"></span>${card}
<span class="dwa-lid" style="${at};transform:translate(${f(lid * w * LID[0])}px,${f(-rise - lid * w * LID[1])}px) rotate(${f(lid * LID[2])}deg)"></span>`);
      });
      return `<span class="dwa-scene${many && !small ? " is-long" : ""}" style="width:${g.w}px;height:${g.h}px">${g.rail ? `<span class="dwa-rail" style="left:${f(width)}px;top:${g.rail}px;right:${f(g.w - g.end - 12)}px;opacity:${f(rollOpacity)}"></span>` : ""}
<span class="dwa-ribbon" style="top:${top}px;height:${height}px;width:${f(width)}px;clip-path:polygon(0 0,100% 0,calc(100% - ${small ? 3 : 4}px) 100%,0 100%)"><i style="width:${imgW}px;height:${imgH}px"></i></span>
${vans.join("")}${rollOpacity ? roll(g, f, rollX, r, rollOpacity) : ""}${boxes.join("")}</span>`;
    }

    const isNumber = (label) => /\d/.test(label);
    // "Free shipping" at the start of a line, "10% off" as it is.
    const starting = (label) => (isNumber(label) ? label : FREE_SHIPPING);

    // Under the scene: the way's start, the current total and its end. With
    // more tiers, each one's amount and reward instead.
    const amounts = (s) => {
      const g = scenes.big, longest = Math.max(...s.tiers.map((t) => s.moneyShort(t.threshold).length));
      const size = (room) => (room - 6) / (longest * 0.6);
      // Very many tiers: name every second or third one.
      const every = Math.max(1, Math.ceil(10 / size(g.space))), room = g.space * every;
      return { every, room, size: size(room), wraps: s.tiers.some((t) => t.adds) };
    };
    function scale(s, k) {
      const { esc, f } = k, g = scenes.big;
      const zero = `<span style="left:20px">${esc(s.moneyShort(0))}</span>`;
      if (!many) {
        const p = clamp(s.progress);
        const o = clamp((p - 0.093) / 0.053) * clamp((0.98 - p) / 0.04);
        return `${zero}<span style="left:${f(place(g, s.shown) - 30)}px;width:60px;display:flex;justify-content:center;opacity:${f(o)}">${esc(s.moneyShort(Math.min(s.shown, max)))}</span><span style="right:24px">${esc(s.moneyShort(max))}</span>`;
      }
      const { every, room } = amounts(s), w = Math.min(room - 2, 120);
      return zero + g.stops.map((o, i) => {
        if ((last - i) % every) return "";
        const t = s.tiers[i], x = o.center + (o.van && last === 1 && i === 0 ? 9 : 0);
        return `<span class="dwa-stop${t.reached ? " is-reached" : ""}" style="left:${f(x - w / 2)}px;width:${f(w)}px">${esc(s.moneyShort(t.threshold))}<small>${esc(starting(t.label))} off</small></span>`;
      }).join("");
    }
    // Text sizes and height of that row, for desktop and phones.
    function scaleSizes(s, f) {
      if (!many) return "";
      const { room, size, wraps } = amounts(s), note = (room - 2) / 3.8;
      const row = (name, money, small, line) =>
        `--money${name}:${f(Math.min(money, size))}px;--note${name}:${f(Math.min(small, note))}px;--scale${name}:${(name ? 24 : 21) + line * (wraps && room < small * 6.6 ? 2 : 1)}px;`;
      return row("", 13, 13, 16) + row("-phone", 16, 17, 20);
    }

    function render(s, k) {
      const { esc, f } = k;
      let more = "", reward, end = "";
      if (many && s.burst && s.tiers[s.burst.index].reached && !s.maxed) {
        // For a moment: what the shopper just got.
        reward = starting(s.tiers[s.burst.index].label);
        end = " \u200ais yours";
      } else if (s.next) {
        more = `${s.moneyShort(s.remaining)} more for `;
        reward = s.next.label;
      } else {
        reward = many ? starting(s.tiers[last].label) : s.current.label;
        end = last > 0 ? " \u200ais yours too" : " \u200ais yours";
      }
      // Free shipping and big currencies make a long line: shrink it to fit.
      const chars = more.length + (isNumber(reward) ? reward.length + 5 : 13) + end.length;
      const fit = (most) => f(Math.min(most, 405 / (chars * 0.47)));
      return `<div class="dwa-card${many ? " with-stops" : ""}" style="${scaleSizes(s, f)}">
<span class="dwa-x" data-dwa-close><svg width="12" height="12" viewBox="0 0 10 10" fill="none" stroke="${INK}" stroke-width=".9"><path d="M1 1 L9 9 M9 1 L1 9"/></svg></span>
<div class="dwa-title" style="--size:${fit(many ? 20 : 32)}px;--size-phone:${fit(27)}px"><span>${esc(more)}<em>${esc(reward)} off</em>${end}</span></div>
${scene(s, k, scenes.big, false)}
<div class="dwa-scale">${scale(s, k)}</div>
</div>`;
    }

    window.DiscountWidgets.art.mount(root, ctx, {
      name: "cl-gift",
      css: CSS,
      fonts: "https://fonts.googleapis.com/css2?family=Jost:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400&display=swap",
      render, // nothing moves between cart changes, so no idleMs
      step,
      busy: () => busy,
      pill: () => ({ fill: RED, text: INK }),
      mini: (s, k) => `<span class="dwa-badge">${scene(s, k, scenes.mini, true)}<span class="dwa-mlbl">${s.current ? k.esc(s.current.label) : "0%"} off</span></span>`,
    });
  }

  window.DiscountWidgets.register("cl-gift", { mount });
})();
