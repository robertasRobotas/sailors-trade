/*
  Discount Widgets runtime (storefront + admin preview).

  Loads the widget the merchant selected and gives it shared services:
  tiers (converted to the customer's currency), cart updates, money formatting,
  minimize state and dragging.

  A widget design is a *renderer* (assets/dw-r-<name>.js, optional .css) plus a
  *preset* in the catalog (widgets/catalog.json -> assets/dw-catalog.js) that
  picks the renderer and passes it options. Renderers register themselves:

    DiscountWidgets.register("my-renderer", {
      mount(root, ctx) {
        // build DOM inside root, then:
        ctx.onCart((total, info) => { ... });   // info.initial on first call
      },
    });

  See widgets/README.md.
*/
(function () {
  if (window.DiscountWidgets && window.DiscountWidgets.__core) return;

  const renderers = {};
  let pending = null; // { root, ctx, name }

  // ---------- helpers ----------
  const currency = () => {
    const s = window.Shopify && window.Shopify.currency;
    const rate = Number(s && s.rate);
    return {
      active: (s && s.active) || "USD",
      rate: Number.isFinite(rate) && rate > 0 ? rate : 1,
    };
  };

  const money = (amount, digits = 2) => {
    const code = currency().active;
    try {
      // Millions and up are shortened ("₫1.5M") so they fit every design.
      if (Math.abs(amount) >= 1e6) {
        return new Intl.NumberFormat(undefined, {
          style: "currency",
          currency: code,
          notation: "compact",
          maximumFractionDigits: 1,
        }).format(amount);
      }
      return new Intl.NumberFormat(undefined, {
        style: "currency",
        currency: code,
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
      }).format(amount);
    } catch (_e) {
      return `${Number(amount).toFixed(digits)} ${code}`;
    }
  };

  const parseJson = (raw, fallback) => {
    try {
      const v = JSON.parse(raw);
      return v == null ? fallback : v;
    } catch (_e) {
      return fallback;
    }
  };

  const storage = {
    get(key) {
      try {
        return window.localStorage.getItem(key);
      } catch (_e) {
        return null;
      }
    },
    set(key, value) {
      try {
        if (value == null) window.localStorage.removeItem(key);
        else window.localStorage.setItem(key, String(value));
      } catch (_e) {
        // ignore (private mode, sandboxed preview)
      }
    },
  };

  const loadScript = (src) =>
    new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });

  const loadCss = (href) =>
    new Promise((resolve) => {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = href;
      l.onload = resolve;
      l.onerror = resolve; // never block the widget on a missing stylesheet
      document.head.appendChild(l);
    });

  // ---------- tiers ----------
  function normalizeTiers(raw) {
    const rate = currency().rate;
    let percent = 0;
    let shipping = false;
    return (Array.isArray(raw) ? raw : [])
      .map((t) => ({
        threshold: (Number(t.minCartAmount) || 0) * rate,
        discount: Number(t.discountPercentage) || 0,
        shipping: t.freeShipping === true,
      }))
      .filter((t) => t.threshold > 0 && (t.discount > 0 || t.shipping))
      .sort((a, b) => a.threshold - b.threshold)
      .map((t) => {
        // Rewards add up: free shipping stays on in every higher tier, and so
        // does the last discount when a tier only adds free shipping.
        const adds = t.shipping && !shipping;
        shipping = shipping || t.shipping;
        percent = t.discount || percent;
        return Object.assign(t, {
          adds,
          // What the tier adds, for its mark and "x more for ...".
          label: t.discount ? `${t.discount}%${adds ? PLUS_SHIPPING : ""}` : SHIPPING,
          // Everything the shopper has once it is reached.
          nowLabel: percent ? `${percent}%${shipping ? PLUS_SHIPPING : ""}` : SHIPPING_NOW,
        });
      })
      // Free shipping again, with no discount, adds nothing.
      .filter((t) => t.discount || t.adds);
  }

  // ---------- free shipping in texts ----------
  // Designs write "<label> off" wherever they name a reward. Free shipping is a
  // placeholder character in the label; rewardHtml() turns the finished markup
  // into "free shipping", "10% off + (truck)", or just a truck in small marks.
  const SHIPPING = "\uE011";
  const SHIPPING_NOW = "\uE012";
  const PLUS_SHIPPING = "\uE010";
  const TRUCK =
    '<svg class="dw-truck" viewBox="0 0 24 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" style="position:static;display:inline-block;width:1.45em;height:.97em;min-width:0;margin:0;vertical-align:-.14em;overflow:visible"><path d="M4.2 12.5H1.5V2h13v10.5H8.8M14.5 5.5h4l4 3.8v3.2h-1M14.5 12.5h1.9"/><circle cx="6.5" cy="12.8" r="2.2"/><circle cx="19" cy="12.8" r="2.2"/></svg>';
  const onlyTags = (s) => s.replace(/(^|>)[^<]*/g, "$1");
  function rewardHtml(html, shippingOnly) {
    if (shippingOnly) {
      // No discounts at all, so "0% off" would be wrong.
      html = html
        .replace(/\b0%((?:\s|<[^>]*>)*)\boff\b/g, (_m, tags) => `<span class="dw-ship">Unlock free shipping</span>${onlyTags(tags)}`)
        .replace(/(^|>)0%(?=<|$)/g, `$1${SHIPPING}`);
    }
    if (!/[\uE010-\uE012]/.test(html)) return html;
    return html
      .replace(/\uE011((?:\s|<[^>]*>)*)\boff\b/g, (_m, tags) => `<span class="dw-free">free shipping</span>${onlyTags(tags)}`)
      .replace(/\uE012((?:\s|<[^>]*>)*)\boff\b/g, (_m, tags) => `<span class="dw-ship">Free shipping</span>${onlyTags(tags)}`)
      .replace(/\uE010((?:\s|<[^>]*>)*\boff\b!?)/g, `$1 + ${TRUCK}`)
      // "hotter at <b>15%</b>", "stamps the <b>15%</b> mark"
      .replace(/(\b(?:at|the)\s*(?:<[^>]*>)*)\uE011/g, "$1free shipping")
      .replace(/(\b(?:at|the)\s*(?:<[^>]*>)*[\d.]+%)\uE010/g, `$1 + ${TRUCK}`)
      .replace(/[\uE011\uE012]/g, TRUCK)
      .replace(/\uE010/g, "");
  }
  // What every widget says, so that it is the same everywhere: how little is missing
  // for the next reward, and for a moment after each reward (and at the last one) to
  // add more with it. Write "<reward> off is just <sum> away" and "Add more with <reward> off".
  const words = (s) => {
    const got = s.maxed || (s.burst && s.burst.age < 2400) ? s.current : null;
    return got
      ? { got: true, reward: got.label.replace(SHIPPING_NOW, SHIPPING), sum: "" }
      : { got: false, reward: s.next.label === SHIPPING ? SHIPPING_NOW : s.next.label, sum: s.money(s.remaining) };
  };
  // The same in words, for screen readers.
  const rewardText = (label) =>
    label === SHIPPING || label === SHIPPING_NOW
      ? "free shipping"
      : label.endsWith(PLUS_SHIPPING)
        ? `${label.slice(0, -1)} off and free shipping`
        : `${label} off`;

  // Everything a renderer usually needs for a cart total.
  function progressFor(tiers, total) {
    let index = -1;
    for (let i = 0; i < tiers.length; i++) if (total >= tiers[i].threshold) index = i;
    const reached = index >= 0 ? tiers[index] : null;
    const current = reached && Object.assign({}, reached, { label: reached.nowLabel });
    const next = tiers[index + 1] || null;
    const max = tiers.length ? tiers[tiers.length - 1].threshold : 0;
    return {
      total,
      index,
      current,
      next,
      remaining: next ? Math.max(0, next.threshold - total) : 0,
      progress: max ? Math.max(0, Math.min(1, total / max)) : 0,
      maxed: !!current && !next,
    };
  }

  // ---------- cart ----------
  const cartListeners = new Set();
  let lastTotal = null;
  let fetching = null;

  function readCart() {
    if (fetching) return fetching;
    fetching = fetch("/cart.js", { headers: { Accept: "application/json" } })
      .then((r) => r.json())
      .then((cart) => {
        const total =
          (cart.items || []).reduce(
            (sum, item) => sum + (item.original_line_price || 0),
            0,
          ) / 100;
        const initial = lastTotal === null;
        lastTotal = total;
        cartListeners.forEach((cb) => {
          try {
            cb(total, { initial });
          } catch (e) {
            console.error("Discount Widgets: renderer error", e);
          }
        });
      })
      .catch((e) => console.error("Discount Widgets: could not read cart", e))
      .finally(() => {
        fetching = null;
      });
    return fetching;
  }

  let cartHooked = false;
  function hookCart() {
    if (cartHooked) return;
    cartHooked = true;
    document.addEventListener("cart:updated", () => readCart());
    if (window.fetch) {
      const original = window.fetch;
      window.fetch = async (...args) => {
        const res = await original(...args);
        try {
          const url = typeof args[0] === "string" ? args[0] : args[0] && args[0].url;
          if (url && /\/cart\/(add|change|update|clear)/.test(url)) readCart();
        } catch (_e) {
          // ignore
        }
        return res;
      };
    }
  }

  // ---------- dragging ----------
  function makeDraggable(el, opts = {}) {
    const ignore = opts.ignore || ".close-btn, button, a, input";
    let dragging = false;
    let sx = 0;
    let sy = 0;
    let st = 0;
    let sl = 0;
    // Previews (admin, landing page): a dragged widget glides back when let go.
    // .dw-dragging tells the preview frame not to measure it meanwhile.
    const preview = !!el.closest("[data-dw-preview]");
    let home = null;
    let homeTimer = 0;
    const settle = () => {
      home = null;
      el.classList.remove("dw-dragging");
      if (el.classList.contains("is-minimized")) return; // closed on its way back
      el.style.top = el.style.left = el.style.bottom = el.style.right = el.style.transition = "";
    };

    const point = (e) => (e.touches && e.touches[0]) || e;
    const move = (e) => {
      const p = point(e);
      const dx = p.clientX - sx;
      const dy = p.clientY - sy;
      if (!dragging) {
        if (dx * dx + dy * dy < 25) return;
        dragging = true;
        el.__dtDraggingWidget = true;
        if (preview) el.classList.add("dw-dragging");
      }
      if (e.cancelable) e.preventDefault();
      const r = el.getBoundingClientRect();
      el.style.top = Math.max(0, Math.min(window.innerHeight - r.height, st + dy)) + "px";
      el.style.left = Math.max(0, Math.min(window.innerWidth - r.width, sl + dx)) + "px";
    };
    const up = () => {
      if (preview && home) {
        el.style.transition = "top .3s ease, left .3s ease";
        el.style.top = home.top + "px";
        el.style.left = home.left + "px";
        clearTimeout(homeTimer);
        homeTimer = setTimeout(settle, 320);
      }
      dragging = false;
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mouseup", up);
      document.removeEventListener("touchmove", move);
      document.removeEventListener("touchend", up);
      document.removeEventListener("touchcancel", up);
    };
    const down = (e) => {
      if (opts.canStart && !opts.canStart(e)) return;
      if (e.target.closest(ignore)) return;
      el.__dtDraggingWidget = false;
      el.style.transition = "none";
      const r = el.getBoundingClientRect();
      // Grabbed again on its way back: the first position is still home.
      clearTimeout(homeTimer);
      if (preview && !home) home = { top: r.top, left: r.left };
      const p = point(e);
      sx = p.clientX;
      sy = p.clientY;
      st = r.top;
      sl = r.left;
      el.style.top = r.top + "px";
      el.style.left = r.left + "px";
      el.style.bottom = "auto";
      el.style.right = "auto";
      document.addEventListener("mousemove", move);
      document.addEventListener("mouseup", up);
      document.addEventListener("touchmove", move, { passive: false });
      document.addEventListener("touchend", up);
      document.addEventListener("touchcancel", up);
    };
    el.classList.add("draggable");
    el.addEventListener("mousedown", down);
    el.addEventListener("touchstart", down, { passive: true });
  }

  // ---------- dismissing ----------
  // The closed badge has its own small x. It hides the widget until the visit
  // (browser tab) ends; discounts keep working. The theme editor ignores it.
  const DISMISS_KEY = "discount_widgets_dismissed";
  const isDismissed = () => {
    if (window.Shopify && window.Shopify.designMode) return false;
    try {
      return window.sessionStorage.getItem(DISMISS_KEY) === "1";
    } catch (_e) {
      return false;
    }
  };
  function addDismiss(root, el) {
    const x = document.createElement("button");
    x.type = "button";
    x.className = "dw-dismiss";
    x.setAttribute("aria-label", "Hide discount widget");
    x.innerHTML =
      '<svg width="8" height="8" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8"/></svg>';
    x.addEventListener("click", (e) => {
      e.stopPropagation();
      // Previews (admin, landing page) only show what it does: the badge comes back.
      if (root.hasAttribute("data-dw-preview")) {
        root.style.display = "none";
        setTimeout(() => (root.style.display = ""), 1200);
        return;
      }
      try {
        window.sessionStorage.setItem(DISMISS_KEY, "1");
      } catch (_e) {
        // ignore: it is still hidden on this page
      }
      root.remove();
    });
    el.appendChild(x);
  }

  // Closes the widget to its badge. On a store the badge goes to the corner; in
  // previews (admin, landing page) to the bottom centre of where the card was.
  function placeMinimized(el, ctx) {
    const card = ctx.preview && el.getBoundingClientRect();
    el.classList.remove("is-closing", "is-opening");
    el.classList.add("is-minimized");
    el.style.top = "auto";
    el.style.left = el.style.right = "";
    if (ctx.preview) {
      el.style.bottom = "";
      if (!card.width) return;
      el.classList.add("dw-mid"); // centres it on `left`, see widget-pill.css
      el.style.left = card.left + card.width / 2 + "px";
      el.style.right = "auto";
      return;
    }
    el.style.bottom = "20px";
    el.style[ctx.side] = "20px";
  }

  // ---------- mounting ----------
  function buildCtx(root) {
    const catalog = window.DiscountWidgetsCatalog || { widgets: {} };
    const requested = root.getAttribute("data-widget") || catalog.defaultId;
    const widgetId = catalog.widgets[requested] ? requested : catalog.defaultId;
    const preset = catalog.widgets[widgetId] || { renderer: "", options: {} };
    // Merchant-picked theme: the preset maps it to renderer options, and
    // optionally to a different renderer (one file per look, loaded on demand).
    const theme = root.getAttribute("data-theme") || "";
    // The background can't be switched off where the background is part of the drawing.
    if (preset.keepBackground) root.removeAttribute("data-nobg");
    const themeDef = (preset.themes && preset.themes[theme]) || {};
    const settings = parseJson(root.getAttribute("data-settings"), {});
    const tiersRaw = parseJson(root.getAttribute("data-tiers"), []);
    const tiers = normalizeTiers(tiersRaw);
    const shippingOnly = tiers.length > 0 && tiers.every((t) => !t.discount);
    const reduceMotion = !!(
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );

    const ctx = {
      root,
      widgetId,
      // The app embed sends "left" by default; previews leave it out and stay right.
      side: settings.position_side === "left" ? "left" : "right",
      renderer: themeDef.renderer || preset.renderer,
      options: Object.assign({}, preset.options || {}, themeDef.options || {}),
      settings,
      tiersRaw,
      tiers,
      /** Finishes markup that has tier labels in it: see rewardHtml(). */
      reward: (html) => rewardHtml(html, shippingOnly),
      shippingOnly,
      reduceMotion,
      preview: root.hasAttribute("data-dw-preview"),
      money,
      currency,
      storage,
      loadScript,
      makeDraggable,
      placeMinimized: (el) => placeMinimized(el, ctx),
      addDismiss: (el) => addDismiss(root, el),
      progressFor: (total) => progressFor(tiers, total),
      onCart(cb) {
        cartListeners.add(cb);
        hookCart();
        if (lastTotal !== null) cb(lastTotal, { initial: true });
        else readCart();
        return () => cartListeners.delete(cb);
      },
      refreshCart: readCart,
    };
    return ctx;
  }

  function mount(root, ctx, name) {
    if (root.__dwMounted) return;
    root.__dwMounted = true;
    try {
      renderers[name].mount(root, ctx);
    } catch (e) {
      console.error(`Discount Widgets: failed to mount "${name}"`, e);
    }
  }

  function start() {
    const root = document.querySelector("[data-dw-root]");
    if (!root || root.__dwStarted) return;
    root.__dwStarted = true;
    if (!root.hasAttribute("data-dw-preview") && isDismissed()) return;

    const ctx = buildCtx(root);
    const name = ctx.renderer;
    if (!name) {
      console.warn("Discount Widgets: unknown widget", root.getAttribute("data-widget"));
      return;
    }
    if (!ctx.tiers.length) return;

    if (renderers[name]) {
      mount(root, ctx, name);
      return;
    }

    const base = root.getAttribute("data-assets");
    if (!base) {
      // Preview: the renderer is inlined and registers itself right after.
      pending = { root, ctx, name };
      return;
    }
    // Styles first: renderers may measure layout as soon as they mount.
    const info = (window.DiscountWidgetsCatalog.renderers || {})[name] || {};
    Promise.all([
      info.css ? loadCss(`${base}dw-r-${name}.css`) : null,
      loadScript(`${base}dw-r-${name}.js`),
    ])
      .then(() => {
        if (renderers[name]) mount(root, ctx, name);
        else console.error(`Discount Widgets: renderer "${name}" did not register`);
      })
      .catch((e) => console.error(`Discount Widgets: could not load renderer "${name}"`, e));
  }


  // ---------- art host ----------
  // Shared host for hand-drawn, frame-animated widgets (dw-r-art-*.js). The
  // renderer only returns markup for a state; the host does positioning,
  // close/minimize, dragging, tier layout, burst timing and the frame loop.
  //
  //   DiscountWidgets.art.mount(root, ctx, {
  //     name: "crayon",            // class dwa-crayon on the widget
  //     css: "...",                // injected once (scope it under .dwa-<name>)
  //     fonts: "https://fonts.googleapis.com/css2?...",
  //     base: 34, span: 206,       // tube: px from bulb to first/top mark
  //     minGap: 24,                // min px between tier marks
  //     step: (shown, target, dt, max) => shown, // optional: its own pace for cart changes (default: slowStep)
  //     idleMs: 120,               // redraw interval when nothing moves (0 = stop)
  //     busy: () => boolean,       // optional: true while something of its own still moves
  //     render(s, k) { return "<div>...</div>"; },
  //     pill(s) { return { fill, text }; },
  //     mini(s, k) { return "<span>chip</span><span>badge</span>"; }, // optional
  //   });
  //
  // mini: markup for the closed state. When given, closing shrinks the card into
  // this badge (a button the host makes) instead of the generic pill, and the
  // frame loop keeps animating it. Clicking it opens the card again.
  //
  // s: { t, shown, max, progress, tiers:[{label,discount,threshold,y,reached,current,next}],
  //      index, current, next, remaining, maxed, y(amount), money(v), moneyShort(v), burst:{index,age}|null,
  //      top (burst is the last tier), reduceMotion, preview }
  // Mark the visual close button with data-dwa-close (pointer). The host adds a
  // keyboard close button and a polite live region itself.
  const art = (function () {
    // "Soft edges" for a picture: a soft, uneven brush shape instead of a rectangle.
    const FADE = `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 358" preserveAspectRatio="none"><filter id="b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter><path filter="url(#b)" d="M62 14 C104 7 150 20 206 13 C250 9 268 34 265 78 C261 124 272 168 266 214 C262 252 271 270 266 300 C262 338 236 347 200 344 C150 340 112 350 68 345 C28 342 11 326 14 288 C18 246 7 206 13 160 C18 118 9 100 13 66 C16 32 32 17 62 14 Z"/></svg>')}")`;
    const KIT_CSS =
      // z-index 9: over the page, but under the store's cart drawer and its dark overlay.
      ".dwa{position:fixed;bottom:var(--dwa-bottom,20px);right:var(--dwa-right,20px);z-index:9;opacity:0;transition:opacity .2s}" +
      ".dwa.dw-left{right:auto;left:var(--dwa-right,20px)}" +
      ".dwa.is-loaded{opacity:1}.dwa.draggable{cursor:move}" +
      ".dwa-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}" +
      ".dwa-kbclose{position:absolute;top:0;right:0;opacity:0;width:1px;height:1px;padding:0;border:0}" +
      ".dwa-kbclose:focus{opacity:1;width:auto;height:auto;padding:4px 8px;font:600 12px system-ui;background:#fff;color:#111;border-radius:6px;z-index:30}" +
      "[data-dwa-close]{cursor:pointer}" +
      // Every open card is shown 15% smaller than it is drawn. The closed badge is not.
      ".dwa .dwa-card{zoom:.85}" +
      // A picture that fills the whole card (.dwa-fill) is drawn 22px larger on every
      // side. That margin is cut off, or fades out with the option "Soft edges".
      ".dwa .dwa-fill{position:absolute;left:-22px;top:-22px;width:calc(100% + 44px);height:calc(100% + 44px);pointer-events:none;clip-path:inset(22px round 24px)}" +
      `[data-dw-root][data-soft] .dwa-fill{clip-path:none;-webkit-mask:${FADE} 0 0/100% 100% no-repeat;mask:${FADE} 0 0/100% 100% no-repeat}` +
      // Other cards: a glow in the card's own colour (--dwa-edge, see draw) instead of its shadow and border.
      // The two thin lines close the hairline that rounded corners leave.
      "[data-dw-root][data-soft]:not([data-nobg]) .dwa-card{border-color:transparent!important;box-shadow:0 0 0 1px var(--dwa-edge,transparent),0 0 0 1px var(--dwa-edge,transparent),0 0 12px 10px var(--dwa-edge,transparent)!important}" +
      "[data-dw-root][data-soft]:not([data-nobg]) .dwa-card.dwa-clear{box-shadow:none!important}" +
      // The card's paper texture would end in a hard line there.
      "[data-dw-root][data-soft] .dwa-card>:is(.dwa-paper,.dwa-grain,.dwa-tex){display:none}" +
      // Merchant option "Background enabled" switched off: only the drawing and text stay.
      "[data-dw-root][data-nobg] .dwa-card{background:transparent!important;box-shadow:none!important;border-color:transparent!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}" +
      "[data-dw-root][data-nobg] .dwa-card::before,[data-dw-root][data-nobg] .dwa-card::after{display:none!important}" +
      // A drawing in its own box opts in with .dwa-clear: the box, its paper grain and
      // .dwa-bg shapes go; white marks and clouds are tinted to show on a white page.
      "[data-dw-root][data-nobg] .dwa-clear{background:transparent!important}" +
      "[data-dw-root][data-nobg] .dwa-clear :is(.dwa-bg,.dwa-grain,.dwa-paper){display:none}" +
      "[data-dw-root][data-nobg] .dwa-clear .dwa-pale{stroke:#A3A39B}" +
      "[data-dw-root][data-nobg] .dwa-clear .dwa-cloud{fill:#C5DAF1}" +
      ".dwa.is-minimized>:not(.discount-thermometer-minipill):not(.dwa-mini):not(.dwa-sr):not(.dw-dismiss){display:none!important}" +
      ".dwa:not(.is-minimized) .dwa-mini{display:none!important}" +
      ".dwa-mini{position:relative;display:flex;align-items:center;gap:8px;border:0;padding:0;margin:0;background:transparent;cursor:pointer;font:inherit;color:inherit;text-align:left}" +
      ".dwa-mini:focus-visible{outline:2px solid #005bd3;outline-offset:4px;border-radius:44px}" +
      ".dwa-anim.is-minimized .dwa-mini{animation:dwa-pop .46s cubic-bezier(.34,1.56,.64,1) both}" +
      ".dwa-anim.is-closing .dwa-body{animation:dwa-out .28s cubic-bezier(.4,0,1,1) both;pointer-events:none}" +
      ".dwa-anim.is-opening .dwa-body{animation:dwa-in .34s cubic-bezier(.34,1.4,.64,1) both}" +
      ".dwa-body{transform-origin:calc(100% - 42px) calc(100% - 42px)}" +
      ".dwa-mini{transform-origin:calc(100% - 42px) 50%}" +
      // On the left everything mirrors: badge at the edge, its text beside it.
      ".dw-left .dwa-body{transform-origin:42px calc(100% - 42px)}" +
      ".dw-left .dwa-mini{transform-origin:42px 50%;flex-direction:row-reverse}" +
      // Previews: the badge is at the bottom centre, so the card shrinks to there.
      "[data-dw-preview] .dwa-body{transform-origin:50% calc(100% - 42px)!important}" +
      "@keyframes dwa-out{to{transform:scale(.14);opacity:0}}" +
      "@keyframes dwa-in{from{transform:scale(.14);opacity:0}}" +
      "@keyframes dwa-pop{from{transform:scale(0);opacity:0}}" +
      ".dwa:not(.is-minimized) .discount-thermometer-minipill{display:none!important}" +
      ".dwa .discount-thermometer-minipill{background:#fff}" +
      // "Free shipping" is a lot longer than "10%", so big headings shrink it.
      ".dwa-head .dw-ship{font-size:.72em;letter-spacing:-.01em}";
    const injected = new Set();
    const style = (id, css) => {
      if (!css || injected.has(id)) return;
      injected.add(id);
      const el = document.createElement("style");
      el.setAttribute("data-dwa", id);
      el.textContent = css;
      document.head.appendChild(el);
    };
    // Colour theme: turn every saturated colour's hue by `hue` degrees (and scale
    // its saturation by `sat`). Greys, black and white stay as they are.
    const recolor = (hue, sat) => {
      if (!hue && (sat == null || sat === 1)) return (x) => x;
      const memo = new Map();
      const turn = (r, g, b) => {
        r /= 255; g /= 255; b /= 255;
        const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, dd = mx - mn;
        if (dd < 0.06 || l > 0.9 || l < 0.1) return null;
        const sl = dd / (1 - Math.abs(2 * l - 1));
        if (sl < 0.12) return null;
        let h = mx === r ? ((g - b) / dd) % 6 : mx === g ? (b - r) / dd + 2 : (r - g) / dd + 4;
        h = (h * 60 + hue + 720) % 360;
        const s2 = Math.min(1, sl * (sat ?? 1));
        const at = (L) => {
          const c = (1 - Math.abs(2 * L - 1)) * s2, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = L - c / 2;
          const [a, b2, c2] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
          return [a + m, b2 + m, c2 + m];
        };
        // Keep the colour's brightness close, so text on it stays readable.
        const lum = (v) => 0.2126 * v[0] ** 2.2 + 0.7152 * v[1] ** 2.2 + 0.0722 * v[2] ** 2.2;
        const want = lum([r, g, b]);
        let lo = 0, hi = 1, L = l;
        for (let i = 0; i < 18; i++) {
          L = (lo + hi) / 2;
          if (lum(at(L)) < want) lo = L;
          else hi = L;
        }
        // Halfway: full matching turns yellows olive and blues pale.
        return at((L + l) / 2).map((v) => Math.round(Math.max(0, Math.min(1, v)) * 255));
      };
      const hex = (m) => {
        if (memo.has(m)) return memo.get(m);
        const v = turn(parseInt(m.slice(1, 3), 16), parseInt(m.slice(3, 5), 16), parseInt(m.slice(5, 7), 16));
        const out = v ? "#" + v.map((n) => n.toString(16).padStart(2, "0")).join("") : m;
        memo.set(m, out);
        return out;
      };
      const rgb = (m, r, g, b, rest) => {
        const v = turn(+r, +g, +b);
        return v ? `rgba(${v.join(",")}${rest || ",1"})` : m;
      };
      return (str) =>
        typeof str === "string"
          ? str
              .replace(/#[0-9a-fA-F]{6}\b/g, hex)
              .replace(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(,\s*[\d.]+\s*)?\)/g, rgb)
          : str;
    };
    const font = (href) => {
      if (!href || document.querySelector(`link[href="${href}"]`)) return;
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = href;
      document.head.appendChild(l);
    };
    const esc = (v) =>
      String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

    // Shared drawing helpers.
    const k = {
      esc,
      words: (s) => words(s),
      // For narrow cards: the text sizes [line 1, line 2] that fit `room` px, at most
      // `small` and `big`. `wide`: the font's average letter width in em.
      pitchSizes(s, room, small, big, wide) {
        const w = words(s), reward = w.reward.length < 2 ? 13 : w.reward.includes(PLUS_SHIPPING) ? 12 : w.reward.length + 4;
        const fit = (most, chars) => Math.min(most, room / (chars * wide)).toFixed(1);
        return w.got ? [fit(small, 13), fit(big, reward)] : [fit(small, reward + 8), fit(big, w.sum.length + 5)];
      },
      // The same as two lines: `small` and `big` are the attributes of each line, `bold`
      // those of the reward. "10% off is just / $30.00 away", "Add more with / 10% off".
      pitch(s, small, big, bold) {
        const w = words(s), reward = `<b ${bold || ""}>${esc(w.reward)} off</b>`;
        return w.got
          ? `<span ${small}>Add more with</span><span ${big}>${reward}</span>`
          : `<span ${small}>${reward} is just</span><span ${big}>${esc(w.sum)} away</span>`;
      },
      f: (v) => (Math.round(v * 10) / 10).toString(),
      clamp: (v) => Math.max(0, Math.min(1, v)),
      out3: (p) => 1 - Math.pow(1 - p, 3),
      back: (p) => 1 + 2.7 * Math.pow(p - 1, 3) + 1.7 * Math.pow(p - 1, 2),
      // Deterministic noise in [0,1) for (i, k[, seed]).
      rnd(i, j, seed) {
        const v = Math.sin(i * 127.1 + j * 311.7 + (seed || 0) * 74.7) * 43758.5453;
        return v - Math.floor(v);
      },
      // Colour at x (0..1) along stops [[pos, [r,g,b]], ...] as #rrggbb.
      mix(stops, x) {
        let i = 0;
        while (i < stops.length - 2 && x > stops[i + 1][0]) i++;
        const [a, ca] = stops[i], [b, cb] = stops[i + 1];
        const t = Math.max(0, Math.min(1, (x - a) / (b - a || 1)));
        return "#" + ca.map((v, j) => Math.round(v + (cb[j] - v) * t).toString(16).padStart(2, "0")).join("");
      },
      // Smooth path through points (quadratic midpoints).
      smooth(pts, closed) {
        const f = k.f;
        if (closed) {
          const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
          const s0 = m(pts[pts.length - 1], pts[0]);
          let d = "M" + f(s0[0]) + " " + f(s0[1]);
          pts.forEach((p, i) => {
            const q = m(p, pts[(i + 1) % pts.length]);
            d += " Q" + f(p[0]) + " " + f(p[1]) + " " + f(q[0]) + " " + f(q[1]);
          });
          return d + " Z";
        }
        let d = "M" + f(pts[0][0]) + " " + f(pts[0][1]);
        for (let i = 1; i < pts.length - 1; i++) {
          const q = [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2];
          d += " Q" + f(pts[i][0]) + " " + f(pts[i][1]) + " " + f(q[0]) + " " + f(q[1]);
        }
        const l = pts[pts.length - 1];
        return d + " L" + f(l[0]) + " " + f(l[1]);
      },
    };

    // How every widget follows a cart change, unless it has its own `step`: about
    // 6s from an empty cart to the top tier, with a soft landing.
    // `pace(ms)`: ms from empty to the top tier, before easing out at the end.
    const pace = (ms) => (shown, target, dt, max) => {
      const cap = (max * dt) / ms;
      const v = shown + Math.max(-cap, Math.min(cap, (target - shown) * Math.min(1, dt / 600)));
      return Math.abs(target - v) < 0.002 * max ? target : v;
    };
    const slowStep = pace(4500);

    function mount(root, ctx, d) {
      style("kit", KIT_CSS);
      const tint = recolor(Number(ctx.options.hue) || 0, ctx.options.sat == null ? null : Number(ctx.options.sat));
      style(d.name, tint(d.css));
      font(d.fonts);
      const tiers = ctx.tiers;
      const max = tiers[tiers.length - 1].threshold;
      // Headings are sized for "10% off". One that also names free shipping is
      // shrunk to stop before the close button. Measured once for each text.
      const hasShipping = tiers.some((t) => t.shipping);
      const headingZoom = new Map();
      function fitHeading() {
        const head = body.querySelector(".dwa-head");
        const text = head && head.firstElementChild;
        if (!text || !text.querySelector(".dw-truck,.dw-ship,.dw-free")) return;
        text.style.whiteSpace = "nowrap";
        text.style.flex = "none";
        const key = `${text.textContent}|${document.fonts ? document.fonts.status : ""}`;
        if (!headingZoom.has(key)) {
          const close = text === head.lastElementChild ? 0 : head.lastElementChild.offsetWidth;
          const room = head.clientWidth - close - 10, width = text.scrollWidth;
          if (!width || !head.clientWidth) return; // closed
          headingZoom.set(key, Math.min(1, room / width));
        }
        const zoom = headingZoom.get(key);
        if (zoom < 1) text.style.zoom = zoom.toFixed(3);
      }
      const reduce = ctx.reduceMotion;

      // Tier marks: proportional to threshold, nudged apart by minGap.
      const base = d.base ?? 34, span = d.span ?? 206, gap = d.minGap ?? 24;
      const pos = tiers.map((t) => base + (t.threshold / max) * span);
      for (let i = 0; i < pos.length; i++) pos[i] = Math.max(pos[i], i ? pos[i - 1] + gap : base + gap / 2);
      for (let i = pos.length - 1; i >= 0; i--) pos[i] = Math.min(pos[i], i === pos.length - 1 ? base + span : pos[i + 1] - gap);
      const yFor = (v) => {
        let x0 = 0, y0 = base;
        for (let i = 0; i < tiers.length; i++) {
          const x1 = tiers[i].threshold, y1 = pos[i];
          if (v <= x1) return y0 + ((v - x0) / (x1 - x0 || 1)) * (y1 - y0);
          x0 = x1;
          y0 = y1;
        }
        return base + span;
      };

      const el = document.createElement("div");
      el.className = `discount-thermometer-widget dwa dwa-${d.name}${ctx.side === "left" ? " dw-left" : ""}`;
      el.style.setProperty("--dwa-bottom", `${ctx.settings.position_bottom ?? 20}px`);
      el.style.setProperty("--dwa-right", `${ctx.settings.position_right ?? 20}px`);
      const body = document.createElement("div");
      body.className = "dwa-body";
      body.setAttribute("aria-hidden", "true");
      const sr = document.createElement("div");
      sr.className = "dwa-sr";
      sr.setAttribute("aria-live", "polite");
      const kb = document.createElement("button");
      kb.type = "button";
      kb.className = "dwa-kbclose";
      kb.textContent = "Close discount widget";
      el.append(kb, body, sr);
      let miniEl = null;
      if (d.mini) {
        miniEl = document.createElement("button");
        miniEl.type = "button";
        miniEl.className = "dwa-mini";
        el.appendChild(miniEl);
        if (!reduce) el.classList.add("dwa-anim");
      }
      let miniHtml = "";
      // Redrawing the badge mid-press replaces the pressed element, and the
      // browser then drops the click. So it holds still until the release.
      let miniPressed = false;
      root.innerHTML = "";
      root.appendChild(el);

      const MIN_KEY = "discount_thermometer_minimized";
      const pill = window.DiscountThermometerPill;
      let target = 0, shown = 0, lastIdx = null, burst = null, raf = 0, lastFrame = 0, lastDraw = 0, html = "", srKey = "";

      const state = (now) => {
        const p = ctx.progressFor(shown);
        return {
          t: now,
          shown,
          max,
          progress: p.progress,
          index: p.index,
          current: p.current,
          next: p.next,
          remaining: p.remaining,
          maxed: p.maxed,
          tiers: tiers.map((t, i) => ({
            label: t.label,
            discount: t.discount,
            adds: t.adds, // the first tier with free shipping
            threshold: t.threshold,
            y: pos[i],
            reached: i <= p.index,
            current: i === p.index,
            next: i === p.index + 1,
          })),
          y: yFor,
          money: (v) => ctx.money(v, 2),
          moneyShort: (v) => ctx.money(Math.ceil(v), 0),
          burst: burst ? { index: burst.index, age: now - burst.start } : null,
          top: !!burst && burst.index === tiers.length - 1,
          reduceMotion: reduce,
          preview: ctx.preview,
        };
      };
      const pillColors = (s) => {
        const c = d.pill ? d.pill(s) : { fill: "#111", text: "#111" };
        return { ...c, fill: tint(c.fill), text: tint(c.text) };
      };

      function draw(now) {
        const s = state(now);
        if (miniEl && el.classList.contains("is-minimized")) {
          const m = ctx.reward(tint(d.mini(s, k)));
          if (m !== miniHtml && !miniPressed) {
            miniEl.innerHTML = m;
            miniHtml = m;
          }
          miniEl.setAttribute("aria-label", `Open discount widget, ${s.current ? rewardText(s.current.label) : ctx.shippingOnly ? "no free shipping yet" : "0% off"}`);
        } else {
          const next = ctx.reward(tint(d.render(s, k)));
          if (next !== html) {
            body.innerHTML = next;
            // The card's colour, for "Soft edges". Read once; see-through cards set it themselves.
            if (!html) {
              const card = body.querySelector(".dwa-card");
              const color = card ? getComputedStyle(card).backgroundColor : "";
              if (color && color !== "rgba(0, 0, 0, 0)") el.style.setProperty("--dwa-edge", color);
            }
            html = next;
            if (hasShipping) fitHeading();
          }
        }
        const key = s.next ? `${s.index}|${s.money(s.remaining)}` : "max";
        if (key !== srKey && (lastIdx === null || s.index !== lastIdx || !s.next)) {
          sr.textContent = s.next
            ? `${s.current ? rewardText(s.current.label) + " unlocked. " : ""}${s.money(s.remaining)} more for ${rewardText(s.next.label)}.`
            : `${rewardText(s.current.label)} unlocked. Add more with it.`;
        }
        srKey = key;
        return s;
      }

      function frame(now) {
        raf = 0;
        if (!el.isConnected || document.hidden || (!miniEl && el.classList.contains("is-minimized"))) return;
        const dt = lastFrame ? Math.min(64, now - lastFrame) : 16;
        lastFrame = now;
        if (reduce) shown = target;
        // A design can move the cart along at its own pace.
        else shown = (d.step || slowStep)(shown, target, dt, max);
        const idx = ctx.progressFor(shown).index;
        if (lastIdx !== null && idx > lastIdx && !reduce) {
          burst = { index: idx, start: now };
          if (pill && pill.animateMiniPill) pill.animateMiniPill(el);
        }
        lastIdx = idx;
        if (burst && now - burst.start > 3200) burst = null;
        const moving = shown !== target || !!burst;
        const wait = moving ? 33 : d.idleMs ?? 0;
        if (moving || now - lastDraw >= (d.idleMs || 0)) {
          draw(now);
          lastDraw = now;
        }
        // A design can ask for more frames, like for a box that is still closing.
        if ((wait || (d.busy && d.busy())) && !reduce) raf = requestAnimationFrame(frame);
        else lastFrame = 0;
      }
      const wake = () => {
        if (!raf) raf = requestAnimationFrame(frame);
      };
      document.addEventListener("visibilitychange", wake);

      function minimize() {
        ctx.placeMinimized(el);
        ctx.storage.set(MIN_KEY, "1");
        if (miniEl) draw(performance.now());
      }
      // With a custom badge the card first shrinks away, then the badge pops in.
      function close() {
        if (!miniEl || reduce || el.classList.contains("is-closing")) return minimize();
        el.classList.add("is-closing");
        setTimeout(minimize, 280);
      }
      function open() {
        el.classList.remove("is-minimized");
        // Back to the merchant's own distances.
        el.style.top = el.style.right = el.style.bottom = el.style.left = "";
        ctx.storage.set(MIN_KEY, "0");
        html = "";
        draw(performance.now());
        if (!reduce) {
          el.classList.add("is-opening");
          setTimeout(() => el.classList.remove("is-opening"), 360);
        }
        wake();
      }
      body.addEventListener("pointerdown", (e) => {
        if (e.target.closest && e.target.closest("[data-dwa-close]")) {
          e.stopPropagation();
          close();
        }
      });
      kb.addEventListener("click", close);
      if (miniEl) {
        miniEl.addEventListener("pointerdown", () => (miniPressed = true));
        const release = () => setTimeout(() => (miniPressed = false), 0);
        window.addEventListener("pointerup", release);
        window.addEventListener("pointercancel", release);
        miniEl.addEventListener("click", (e) => {
          e.stopPropagation();
          open();
        });
      }
      new MutationObserver(wake).observe(el, { attributes: true, attributeFilter: ["class"] });
      if (ctx.storage.get(MIN_KEY) === "1" && !ctx.preview) minimize();
      ctx.addDismiss(el);
      ctx.makeDraggable(el, {
        canStart: (e) =>
          !el.classList.contains("is-minimized") &&
          !e.target.closest("[data-dwa-close], .discount-thermometer-minipill, button"),
      });

      ctx.onCart((total, info) => {
        target = total;
        if (info.initial) {
          shown = total;
          lastIdx = ctx.progressFor(total).index;
          draw(performance.now());
        }
        wake();
        if (pill && !miniEl) {
          const p = ctx.progressFor(total);
          pill.updateMiniPill({
            widget: el,
            progress: Math.max(5, p.progress * 100),
            label: ctx.reward(p.current ? p.current.label : "0%"),
            colors: pillColors(state(performance.now())),
            initial: info.initial,
          });
        }
        el.classList.add("is-loaded");
      });
    }

    return { mount, k, pace, slowStep, font };
  })();

  window.DiscountWidgets = {
    __core: true,
    art,
    register(name, def) {
      renderers[name] = def;
      if (pending && pending.name === name) {
        const p = pending;
        pending = null;
        mount(p.root, p.ctx, name);
      }
    },
    start,
    // For the cart layout (dw-bar.js).
    context: buildCtx,
    rewardText,
    words,
    progressFor,
    money,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
