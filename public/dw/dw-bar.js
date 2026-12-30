/*
  Discount Widgets, cart layout: the wide version of a widget for the cart page
  and the cart drawer. Progress runs from left to right.

  The theme block (blocks/discount_bar.liquid) outputs <div data-dw-bar>, and this
  host loads the scene of the selected widget (dw-b-<renderer>.js) into it. The
  host does the texts, the amounts under the marks, the width, cart changes, the
  frame loop and the options "Background enabled" / "Soft edges". A scene draws:

    DiscountWidgets.bar.scene("gn-balloon", {
      fonts: "https://fonts.googleapis.com/css2?...",
      look: { ink, nobgInk, accent, paper, font, weight, italic, label },
      idleMs: 50,          // redraw interval while nothing moves
      layout: (W, n) => ({ from: 40, to: W - 46 }),  // optional: x of start and last mark
      back(s, k) {...},    // svg markup behind the drawing; gone without background
      draw(s, k) {...},    // svg markup of the drawing
    });

  One svg unit is one pixel: the scene is s.W wide (280..760) and s.H (184) high.
  The heading takes y 12..40 and the amounts y 146..176, so keep those calm.
  See widgets/README.md, "Cart layout", for everything in `s`.
*/
(function () {
  const DW = window.DiscountWidgets;
  if (!DW || DW.bar) return;

  const H = 184;
  const MAX_W = 760;
  const LAST_KEY = "discount_widgets_bar_total";
  const PLUS = "\uE010", SHIPPING = "\uE011", SHIPPING_START = "\uE012";
  const art = DW.art;
  const scenes = {};
  const waiting = {};
  const loading = {};
  const mounted = new Set();
  let count = 0;

  const FADE =
    "linear-gradient(90deg,transparent,#000 26px,#000 calc(100% - 26px),transparent)," +
    "linear-gradient(180deg,transparent,#000 18px,#000 calc(100% - 18px),transparent)";
  const CSS =
    `.dwb{position:relative;box-sizing:border-box;width:100%;max-width:${MAX_W}px;height:${H}px;margin:0 auto;overflow:hidden;border-radius:14px;text-align:center;line-height:1.2;letter-spacing:normal;text-transform:none;-webkit-text-size-adjust:100%}` +
    ".dwb *{box-sizing:border-box}" +
    `.dwb svg.dwb-s{position:absolute;left:0;top:0;display:block;width:100%;height:${H}px;max-width:none;overflow:visible;pointer-events:none}` +
    ".dwb-t{position:absolute;z-index:2;left:0;right:0;top:12px;height:28px;display:flex;align-items:center;justify-content:center;white-space:pre}" +
    ".dwb-t b{display:inline-block;font-weight:inherit;font-variant-numeric:tabular-nums}" +
    ".dwb-l{position:absolute;z-index:2;top:146px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;white-space:nowrap;font-size:12px;line-height:15px}" +
    ".dwb-l b{font-weight:inherit;display:inline-block}.dwb-by~.dwb-t{top:17px}" +
    ".dwb-l i{font-style:normal;opacity:.88;font-size:.96em;font-variant-numeric:tabular-nums}" +
    ".dwb-by{position:absolute;z-index:2;right:10px;top:4px;font:500 9px/12px system-ui,sans-serif;opacity:.6}" +
    ".dwb-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}" +
    `.dwb.is-soft .dwb-s{-webkit-mask:${FADE};-webkit-mask-composite:source-in;mask:${FADE};mask-composite:intersect}` +
    // The floating widget says the same thing, so it steps aside while this one is on screen.
    "[data-dw-root]{transition:opacity .2s}html.dw-bar-on [data-dw-root]{opacity:0;visibility:hidden}";

  // ---------- state ----------
  // Where the marks are: by amount, but never closer than `gap`.
  function marks(tiers, from, to) {
    const n = tiers.length, max = tiers[n - 1].threshold, span = to - from;
    const first = Math.min(64, span / (n + 0.35)), gap = Math.min(92, (span - first) / Math.max(1, n - 1));
    const x = tiers.map((t) => from + (t.threshold / max) * span);
    for (let i = 0; i < n; i++) x[i] = Math.max(x[i], i ? x[i - 1] + gap : from + first);
    for (let i = n - 1; i >= 0; i--) x[i] = Math.min(x[i], i === n - 1 ? to : x[i + 1] - gap);
    return x;
  }

  // Everything a scene gets. `at`: { shown, t, v, burst, W, nobg, soft, ... }.
  function stateFor(scene, ctx, at) {
    const tiers = ctx.tiers, n = tiers.length, W = at.W, shown = at.shown;
    const max = tiers[n - 1].threshold;
    const area = Object.assign({ from: 40, to: W - 46 }, scene.layout ? scene.layout(W, n) : null);
    const xs = marks(tiers, area.from, area.to);
    const X = (v) => {
      let v0 = 0, x0 = area.from;
      for (let i = 0; i < n; i++) {
        const v1 = tiers[i].threshold;
        if (v <= v1) return x0 + ((Math.max(0, v) - v0) / (v1 - v0 || 1)) * (xs[i] - x0);
        v0 = v1;
        x0 = xs[i];
      }
      return area.to;
    };
    const p = ctx.progressFor(shown), burst = at.burst || null, v = at.v || 0;
    return {
      t: at.t, W, H, shown, max,
      from: area.from, to: area.to, X, x: X(shown),
      p: (X(shown) - area.from) / (area.to - area.from),
      progress: p.progress, index: p.index, current: p.current, next: p.next, remaining: p.remaining, maxed: p.maxed,
      v, mv: Math.abs(v),
      tiers: tiers.map((t, i) => ({
        label: t.label, discount: t.discount, adds: t.adds, threshold: t.threshold,
        // Free shipping and no discount: draw a truck, not a percentage.
        truck: !t.discount,
        x: xs[i], last: i === n - 1,
        reached: i <= p.index, current: i === p.index, next: i === p.index + 1,
        // 1, and for half a second after it is reached a little more.
        pop: burst && burst.index === i && burst.age < 520 ? 1 + 0.32 * Math.sin((Math.PI * burst.age) / 520) : 1,
        age: burst && burst.index === i ? burst.age : i <= p.index ? 1e9 : -1,
      })),
      burst, top: !!burst && burst.index === n - 1,
      money: (a) => ctx.money(a, 2), moneyShort: (a) => ctx.money(Math.ceil(a), 0),
      options: ctx.options, look: typeof scene.look === "function" ? scene.look(ctx.options) : scene.look, nobg: !!at.nobg, soft: !!at.soft, reduceMotion: ctx.reduceMotion, preview: ctx.preview,
    };
  }

  // ---------- drawing helpers for scenes ----------
  const TRUCK = "M-8 4.6H-10.4V-6.4H2.6V4.6H-3.2M2.6 -2.8H6.4L10.4 1.2V4.6H8.8M4 4.6H2.6";
  const k = Object.assign({}, art.k, {
    lerp: (a, b, q) => a + (b - a) * q,
    ease: (q) => { const c = art.k.clamp(q); return c * c * (3 - 2 * c); },
    // An open or closed path through points: [[x,y],...].
    line: (pts, closed) => "M" + pts.map((p) => `${art.k.f(p[0])} ${art.k.f(p[1])}`).join("L") + (closed ? "Z" : ""),
    // Icons centred on 0,0 and about 20 wide. `c` is the colour.
    truck: (c, w = 1.8) => `<path d="${TRUCK}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-5.6" cy="5" r="2.2" fill="none" stroke="${c}" stroke-width="${w}"/><circle cx="6.4" cy="5" r="2.2" fill="none" stroke="${c}" stroke-width="${w}"/>`,
    percent: (c, w = 2) => `<path d="M4.6 -6L-4.6 6" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><circle cx="-4.6" cy="-3.9" r="2.3" fill="none" stroke="${c}" stroke-width="${w}"/><circle cx="4.6" cy="3.9" r="2.3" fill="none" stroke="${c}" stroke-width="${w}"/>`,
    check: (c, w = 2.2) => `<path d="M-4.6 0.4L-1.4 3.6L4.8 -3.4" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
    // A plain round mark for a discount: percent or truck, filled once reached.
    mark(t, x, y, o) {
      const { r = 11, fill = "#fff", on = "#111", line = on, ink = on, onInk = "#fff", width = 2 } = o || {};
      const c = t.reached ? onInk : ink;
      return `<g transform="translate(${k.f(x)} ${k.f(y)}) scale(${((r / 11) * t.pop).toFixed(3)})"><circle r="11" fill="${t.reached ? on : fill}" stroke="${line}" stroke-width="${width}"/><g transform="scale(${t.truck ? 0.68 : 0.8})">${t.truck ? k.truck(c, 2.2) : k.percent(c, 2.2)}</g></g>`;
    },
    // Confetti from (x, y) for the last discount, "" the rest of the time.
    confetti(s, x, y, colors, n = 34) {
      const age = s.top && s.burst ? s.burst.age : 1e9;
      if (age > 2300) return "";
      let o = "";
      for (let i = 0; i < n; i++) {
        const r = (j) => k.rnd(i, j), q = Math.max(0, age - r(9) * 120);
        const px = x + (r(2) - 0.62) * 0.26 * q * (1 - Math.min(0.5, q / 3200)), py = y - (0.12 + r(3) * 0.2) * q + 0.00024 * q * q;
        const w = 3.5 + r(7) * 3, h = i % 3 ? w + 2.5 : w, a = r(4) * 360 + q * (0.2 + r(5) * 0.35) * (i % 2 ? 1 : -1);
        o += `<rect x="${k.f(-w / 2)}" y="${k.f(-h / 2)}" width="${k.f(w)}" height="${k.f(h)}" rx="1.4" fill="${colors[i % colors.length]}" opacity="${k.clamp((2300 - age) / 600).toFixed(2)}" transform="translate(${k.f(px)} ${k.f(py)}) rotate(${a.toFixed(0)}) scale(${Math.cos(q * 0.009 + i).toFixed(2)} 1)"/>`;
      }
      return o;
    },
  });

  // ---------- texts ----------
  const size = (label) => label.replace(PLUS, "wwww").replace(SHIPPING, "free shipping").replace(SHIPPING_START, "Free shipping").length;
  const starting = (label) => (label === SHIPPING ? SHIPPING_START : label);

  function heading(s, look) {
    const age = s.burst ? s.burst.age : 1e9;
    const got = s.maxed || (s.burst && age < 2400 && s.current);
    const pop = got && age < 520 ? 1 + 0.12 * Math.sin((Math.PI * age) / 520) : 1;
    const accent = s.nobg ? look.nobgAccent || look.accent : look.accent;
    const label = starting(got ? s.current.label : s.next.label), sum = got ? "" : s.money(s.remaining);
    const chars = size(label) + 4 + (got ? 9 : 14 + sum.length);
    const px = Math.min(look.size || 18, (s.W - 28) / (chars * (look.wide || 0.55)));
    const strong = (x) => `<b style="color:${accent}">${x}</b>`;
    return `<div class="dwb-t" style="font-size:${px.toFixed(1)}px${pop !== 1 ? `;transform:scale(${pop.toFixed(3)})` : ""}"><span>${got ? strong(`${k.esc(label)} off`) + " is yours" : `${k.esc(label)} off is just ${strong(k.esc(sum))} away`}</span></div>`;
  }

  // Reward and amount under every mark. Where they don't fit next to each other,
  // the last, next and current ones stay and the others go first.
  function labels(s, look) {
    const n = s.tiers.length;
    const gaps = s.tiers.map((t, i) => (i ? t.x - s.tiers[i - 1].x : 1e9)), gap = Math.min(...gaps, 1e9);
    const items = s.tiers.map((t, i) => {
      const long = gap > 88 || n === 1, off = gap > 50;
      const reward = t.truck ? (long ? `${SHIPPING_START} off` : SHIPPING) : off ? `${t.label} off` : t.label.replace(PLUS, "");
      const amount = s.moneyShort(t.threshold);
      const chars = t.truck ? (long ? 13 : 3) : size(off ? t.label : t.label.replace(PLUS, "")) + (off ? 4 : 0);
      const w = Math.max(chars * 7, amount.length * 7) + 8;
      return { t, i, reward, amount, w, x: Math.max(w / 2 + 6, Math.min(s.W - w / 2 - 6, t.x)) };
    });
    const rank = (o) => (o.i === n - 1 ? 0 : o.t.next ? 1 : o.t.current ? 2 : 3 + o.i);
    const kept = [];
    items.slice().sort((a, b) => rank(a) - rank(b)).forEach((o) => {
      if (kept.every((q) => Math.abs(q.x - o.x) >= (q.w + o.w) / 2)) kept.push(o);
    });
    const accent = s.nobg ? look.nobgAccent || look.accent : look.accent;
    return kept.sort((a, b) => a.i - b.i).map((o) =>
      `<span class="dwb-l" style="left:${k.f(o.x)}px${look.labelSize ? `;font-size:${look.labelSize}px` : ""}"><b style="${o.t.reached ? `color:${look.label || accent}` : ""}${o.t.pop !== 1 ? `;transform:scale(${(1 + (o.t.pop - 1) * 0.5).toFixed(3)})` : ""}">${k.esc(o.reward)}</b><i>${k.esc(o.amount)}</i></span>`).join("");
  }

  // One whole frame: [background svg, drawing svg, texts]. Compared piece by piece,
  // so a still background is not drawn again.
  function frame(scene, ctx, s) {
    const svg = (cls, inner) => `<svg class="dwb-s ${cls}" viewBox="0 0 ${s.W} ${H}" preserveAspectRatio="none" aria-hidden="true">${inner}</svg>`;
    const look = s.look;
    return [
      s.nobg || !scene.back ? "" : svg("dwb-back", scene.back(s, k)),
      svg("dwb-draw", scene.draw(s, k)),
      (ctx.options.watermark ? '<span class="dwb-by">Powered by Discount Widgets</span>' : "") + ctx.reward(heading(s, look) + labels(s, look)),
    ];
  }

  const dress = (el, s) => {
    const look = s.look;
    el.style.color = (s.nobg && look.nobgInk) || look.ink;
    el.style.background = s.nobg || s.soft ? "transparent" : look.paper || "transparent";
    el.style.fontFamily = look.font || "inherit";
    el.style.fontWeight = look.weight || 700;
    el.style.fontStyle = look.italic ? "italic" : "normal";
    el.classList.toggle("is-soft", s.soft && !s.nobg);
  };

  // ---------- mounting ----------
  function css() {
    if (document.querySelector("style[data-dwb]")) return;
    const el = document.createElement("style");
    el.setAttribute("data-dwb", "");
    el.textContent = CSS;
    document.head.appendChild(el);
  }

  const session = {
    get() { try { return parseFloat(sessionStorage.getItem(LAST_KEY)); } catch (_e) { return NaN; } },
    set(v) { try { sessionStorage.setItem(LAST_KEY, String(v)); } catch (_e) { /* private mode */ } },
  };

  // The floating widget hides while any of these is on screen.
  const inView = new Set();
  const see = (root, on) => {
    if (on) inView.add(root);
    else inView.delete(root);
    document.documentElement.classList.toggle("dw-bar-on", inView.size > 0);
  };

  function mount(root, ctx, scene, name) {
    // Two bars on one page (cart page and drawer) must not share gradients.
    const own = `dwb${++count}-${name}-`, shared = `dwb-${name}-`;
    css();
    art.font(scene.fonts);
    const el = document.createElement("div");
    el.className = "dwb";
    const parts = [0, 1, 2].map(() => {
      const d = document.createElement("div");
      d.setAttribute("aria-hidden", "true");
      el.appendChild(d);
      return d;
    });
    const sr = document.createElement("div");
    sr.className = "dwb-sr";
    sr.setAttribute("aria-live", "polite");
    el.appendChild(sr);
    root.innerHTML = "";
    root.appendChild(el);

    const reduce = ctx.reduceMotion, max = ctx.tiers[ctx.tiers.length - 1].threshold;
    const last = ["", "", ""];
    let W = 0, target = 0, shown = 0, v = 0, idx = null, burst = null, raf = 0, before = 0, drawn = 0, visible = true, ready = false, said = "";

    function draw(now) {
      if (!W || !ready) return;
      const s = stateFor(scene, ctx, {
        shown, v, W, t: reduce ? 0 : now,
        burst: burst ? { index: burst.index, age: now - burst.start } : null,
        nobg: root.hasAttribute("data-nobg"), soft: root.hasAttribute("data-soft"),
      });
      dress(el, s);
      frame(scene, ctx, s).forEach((markup, i) => {
        const html = i < 2 ? markup.split(shared).join(own) : markup;
        if (html !== last[i]) parts[i].innerHTML = last[i] = html;
      });
    }
    // Said once per cart change, for the final amount and not for every step.
    function say() {
      const p = ctx.progressFor(target);
      const text = p.next
        ? `${p.current ? DW.rewardText(p.current.label) + " unlocked. " : ""}${ctx.money(p.remaining, 2)} more for ${DW.rewardText(p.next.label)}.`
        : `${DW.rewardText(p.current.label)} unlocked. Best price.`;
      if (text !== said) sr.textContent = said = text;
    }
    function tick(now) {
      raf = 0;
      if (!el.isConnected) return drop();
      if (document.hidden || !visible) { before = 0; return; }
      const dt = before ? Math.min(64, now - before) : 16;
      before = now;
      const was = shown;
      shown = reduce ? target : art.slowStep(shown, target, dt, max);
      // Speed as a share of full pace, smoothed, for things that lean, spin or puff.
      const pace = ((shown - was) / max) * (4500 / dt);
      v += (Math.max(-1, Math.min(1, pace)) - v) * Math.min(1, dt / 160);
      if (Math.abs(v) < 0.004) v = 0;
      const i = ctx.progressFor(shown).index;
      if (idx !== null && i > idx && !reduce) burst = { index: i, start: now };
      idx = i;
      if (burst && (now - burst.start > 3200 || i < burst.index)) burst = null;
      const moving = shown !== target || v !== 0 || !!burst;
      if (now - drawn >= (moving ? 24 : scene.idleMs ?? 50)) {
        draw(now);
        drawn = now;
      }
      if (!reduce) raf = requestAnimationFrame(tick);
    }
    const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };

    const size = () => {
      const w = Math.min(MAX_W, Math.max(280, Math.round(root.clientWidth)));
      if (!root.clientWidth || w === W) return;
      W = w;
      draw(performance.now());
      wake();
    };
    const ro = window.ResizeObserver ? new ResizeObserver(size) : null;
    if (ro) ro.observe(root);
    else window.addEventListener("resize", size);
    const io = window.IntersectionObserver
      ? new IntersectionObserver((list) => {
          visible = list[list.length - 1].isIntersecting;
          see(root, visible);
          if (visible) wake();
        })
      : null;
    if (io) io.observe(root);
    document.addEventListener("visibilitychange", wake);

    const off = ctx.onCart((total, info) => {
      if (!el.isConnected && !info.initial) return drop();
      target = total;
      if (!ready) {
        ready = true;
        // Coming from another page, the picture goes on from what the shopper last saw.
        const from = ctx.preview || reduce ? NaN : session.get();
        shown = from >= 0 ? Math.min(from, max * 1.2) : total;
        idx = ctx.progressFor(shown).index;
      }
      if (!ctx.preview) session.set(total);
      say();
      size();
      draw(performance.now());
      wake();
    });

    // The theme redraws its cart after every change and may throw this one away.
    function drop() {
      cancelAnimationFrame(raf);
      if (ro) ro.disconnect();
      if (io) io.disconnect();
      document.removeEventListener("visibilitychange", wake);
      if (off) off();
      see(root, false);
      mounted.delete(watch);
    }
    const watch = () => { if (!el.isConnected) drop(); };
    mounted.add(watch);
    size();
  }

  function start(root) {
    if (root.__dwStarted) return;
    root.__dwStarted = true;
    const ctx = DW.context(root), name = ctx.renderer;
    if (!name || !ctx.tiers.length) return;
    const go = () => { if (root.isConnected) mount(root, ctx, scenes[name], name); };
    if (scenes[name]) return go();
    (waiting[name] = waiting[name] || []).push(go);
    const base = root.getAttribute("data-assets");
    if (base && !loading[name]) {
      loading[name] = ctx.loadScript(`${base}dw-b-${name}.js`).catch(() => {
        loading[name] = null;
        console.error(`Discount Widgets: could not load the cart layout "${name}"`);
      });
    }
  }
  const scan = () => {
    mounted.forEach((watch) => watch());
    document.querySelectorAll("[data-dw-bar]").forEach(start);
  };

  DW.bar = {
    scene(name, def) {
      scenes[name] = def;
      (waiting[name] || []).splice(0).forEach((go) => go());
    },
    scan,
    // For the test page: one frame as markup.
    still(name, root, at) {
      css();
      const ctx = DW.context(root), scene = scenes[name];
      art.font(scene.fonts);
      const el = document.createElement("div");
      el.className = "dwb";
      const s = stateFor(scene, ctx, at);
      dress(el, s);
      el.innerHTML = frame(scene, ctx, s).join("");
      root.replaceChildren(el);
    },
  };

  const ready = () => {
    scan();
    // Carts that open later, and carts the theme draws again.
    let timer = 0;
    new MutationObserver((list) => {
      if (list.every((m) => m.target.closest && m.target.closest(".dwb,.dwa"))) return; // our own drawing
      if (!timer) timer = setTimeout(() => { timer = 0; scan(); }, 60);
    }).observe(document.body, { childList: true, subtree: true });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ready);
  else ready();
})();
