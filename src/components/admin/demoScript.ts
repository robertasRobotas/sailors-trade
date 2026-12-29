import { asset, type PreviewTier } from "@/components/app/preview";
import type { AppWidget } from "@/lib/appWidgets";

export type DemoOptions = {
  tiers: PreviewTier[];
  theme: string;
  side: "left" | "right";
  noBg: boolean;
  /** The background fades out into the page. */
  softEdges: boolean;
  /** Play through the tiers by itself. Otherwise the widget waits for the store's "Add to cart". */
  auto: boolean;
  /** Playing by itself: show an "Added to cart" message with every step. */
  toast: boolean;
  /** Record the tab and download the video. */
  record: boolean;
};

/** Cart totals the demo goes through: part of the way to each tier, then just past it. */
export function demoSteps(tiers: PreviewTier[]): number[] {
  let from = 0;
  return tiers.flatMap(({ minCartAmount: to }) => {
    const gap = to - from;
    const steps = [from + gap * 0.6, to + gap * 0.05].map((v) => Math.round(v * 100) / 100);
    from = to;
    return steps;
  });
}

// Runs on the store's page. The widget code only ever sees the demo's own total. It starts at 0 and either plays
// through the tiers, or follows what is added to the store's cart from then on.
const DRIVER = `
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var currency = (window.Shopify && window.Shopify.currency) || {};
  var rate = Number(currency.rate) > 0 ? Number(currency.rate) : 1;
  var tiers = TIERS.map(function (t) { return { minCartAmount: Number(t[0]), discountPercentage: Number(t[1]) || 0, freeShipping: !!t[2] }; })
    .filter(function (t) { return t.minCartAmount > 0 && (t.discountPercentage > 0 || t.freeShipping); })
    .sort(function (a, b) { return a.minCartAmount - b.minCartAmount; });
  if (!tiers.length) return console.warn("Discount Widgets demo: add at least one tier at the top of the script, like [50, 5].");
  // The same steps as demoSteps() in the admin preview.
  var steps = [];
  tiers.forEach(function (t, i) {
    var from = i ? tiers[i - 1].minCartAmount : 0, gap = t.minCartAmount - from;
    steps.push(Math.round((from + gap * 0.6) * 100) / 100, Math.round((t.minCartAmount + gap * 0.05) * 100) / 100);
  });
  var total = 0, run = 0, nodes = [], recorder = null;
  var fakeFetch = function () {
    var cents = Math.round(total * 100);
    return Promise.resolve({ json: function () { return Promise.resolve({ items: [{ original_line_price: cents }] }); } });
  };
  // ---------- following the store's cart ----------
  var base = null, real = null, extra = 0, storeFetch = window.fetch, myFetch = null, stopWatching = null;
  // What is in the store's cart, or null when the store has no /cart.js.
  async function readReal() {
    try {
      var root = (window.Shopify && window.Shopify.routes && window.Shopify.routes.root) || "/";
      var res = await storeFetch.call(window, root + "cart.js", { headers: { Accept: "application/json" }, cache: "no-store" });
      return (await res.json()).items.reduce(function (sum, i) { return sum + (i.original_line_price || 0); }, 0) / 100;
    } catch (e) { return null; }
  }
  function priceOnPage() {
    var m = document.querySelector('meta[property="og:price:amount"], meta[property="product:price:amount"]');
    var price = m ? parseFloat(m.content.replace(/,(?=\\d{3})/g, "").replace(",", ".")) : 0;
    if (price > 0) return price;
    var next = steps.filter(function (v) { return v > total; })[0];
    return next ? next - total : 0;
  }
  // The store needs a moment to add the product, so look a few times.
  async function follow(clicked) {
    var me = run, before = real, waits = [300, 700, 1000, 1500, 1500];
    for (var i = 0; i < waits.length; i++) {
      await wait(waits[i]);
      var now = base === null ? null : await readReal();
      if (me !== run) return;
      if (now !== null && now !== real) {
        real = now;
        cart(Math.max(0, real - base + extra));
        return;
      }
      if (now === null) break;
    }
    // Stores that keep their cart elsewhere: count the price shown on the page.
    if (clicked && real === before) {
      extra += priceOnPage();
      cart(Math.max(0, (real || 0) - (base || 0) + extra));
    }
  }
  function isAddButton(e) {
    var el = e.composedPath().filter(function (n) { return n.matches && n.matches("button, a, [role=button], input[type=submit]"); })[0];
    if (!el || el.closest(".shopify-payment-button, [data-dw-root]")) return false;
    if (el.name === "add" || (el.type === "submit" && el.form && /\\/cart\\/add/.test(el.form.getAttribute("action") || ""))) return true;
    return /add to (my )?(cart|bag|basket|trolley)|quick add/i.test((el.getAttribute("aria-label") || "") + " " + (el.value || "") + " " + el.textContent);
  }
  var CART_URL = /\\/cart\\/(add|change|update|clear)/;
  function watchStore() {
    var onClick = function (e) { if (isAddButton(e)) follow(true); };
    // A store without a cart drawer would leave the page here, and the demo with it. Add the product without leaving.
    var onSubmit = function (e) {
      if (e.defaultPrevented || !/\\/cart\\/add/.test(e.target.action || "")) return;
      e.preventDefault();
      storeFetch.call(window, "/cart/add.js", { method: "POST", body: new FormData(e.target) }).catch(function () {});
    };
    window.addEventListener("click", onClick, true);
    window.addEventListener("submit", onSubmit);
    storeFetch = window.fetch;
    myFetch = async function (input) {
      var res = await storeFetch.apply(this, arguments);
      if (CART_URL.test(String((input && input.url) || input))) follow(false);
      return res;
    };
    window.fetch = myFetch;
    var open = XMLHttpRequest.prototype.open;
    var myOpen = function (method, url) {
      if (CART_URL.test(String(url))) this.addEventListener("loadend", function () { follow(false); });
      return open.apply(this, arguments);
    };
    XMLHttpRequest.prototype.open = myOpen;
    stopWatching = function () {
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("submit", onSubmit);
      if (window.fetch === myFetch) window.fetch = storeFetch;
      if (XMLHttpRequest.prototype.open === myOpen) XMLHttpRequest.prototype.open = open;
      stopWatching = null;
    };
  }

  function add(tag, text) {
    var n = document.createElement(tag);
    if (text) n.textContent = text;
    document.body.appendChild(n);
    nodes.push(n);
    return n;
  }
  function clear() {
    if (stopWatching) stopWatching();
    nodes.forEach(function (n) { n.remove(); });
    nodes = [];
    document.querySelectorAll("[data-dw-root]").forEach(function (n) { n.remove(); });
    try {
      localStorage.removeItem("discount_thermometer_minimized");
      sessionStorage.removeItem("discount_widgets_dismissed");
    } catch (e) {}
  }
  function mount() {
    clear();
    total = 0;
    add("style", CSS);
    var root = document.createElement("div");
    root.setAttribute("data-dw-root", "");
    root.setAttribute("data-widget", C.widget);
    root.setAttribute("data-theme", C.theme);
    if (C.noBg) root.setAttribute("data-nobg", "");
    if (C.softEdges) root.setAttribute("data-soft", "");
    // Amounts are meant in the currency the page shows; the widget multiplies them by the store's rate.
    root.setAttribute("data-tiers", JSON.stringify(tiers.map(function (t) {
      return { minCartAmount: t.minCartAmount / rate, discountPercentage: t.discountPercentage, freeShipping: t.freeShipping };
    })));
    root.setAttribute("data-settings", JSON.stringify({ position_side: C.side, position_bottom: 20, position_right: 20 }));
    document.body.appendChild(root);
    nodes.push(root);
    window.DiscountWidgets = undefined;
    // The widget normally watches the store's cart requests itself. Here the demo decides, so that is undone.
    var pageFetch = window.fetch;
    widgetCode(fakeFetch);
    window.fetch = pageFetch;
  }
  function toast(amount) {
    var host = add("div");
    host.style.cssText = "all:initial;position:fixed;top:24px;right:24px;z-index:2147483000";
    var money = amount.toFixed(2);
    try { money = new Intl.NumberFormat(undefined, { style: "currency", currency: currency.active || "USD" }).format(amount); } catch (e) {}
    var box = document.createElement("div");
    box.textContent = "\\u2713  Added to cart \\u00b7 " + money;
    box.style.cssText = "padding:14px 20px;border-radius:12px;background:#111;color:#fff;font:600 15px/1.3 system-ui,sans-serif;box-shadow:0 8px 28px rgba(0,0,0,.25)";
    host.attachShadow({ mode: "open" }).appendChild(box);
    box.animate([{ opacity: 0, transform: "translateY(-10px)" }, { opacity: 1, transform: "none" }], { duration: 220, easing: "ease-out" });
    setTimeout(function () { host.remove(); }, 1600);
  }
  function cart(value) {
    var before = total;
    total = Number(value) || 0;
    if (C.auto && C.toast && total > before) toast(total - before);
    document.dispatchEvent(new CustomEvent("cart:updated"));
  }
  function closeCard() {
    var b = document.querySelector("[data-dw-root] .close-btn"), x = document.querySelector("[data-dw-root] [data-dwa-close]");
    if (b) b.click();
    else if (x) x.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
  }
  function openCard() {
    var b = document.querySelector("[data-dw-root] .dwa-mini, [data-dw-root] .discount-thermometer-minipill");
    if (b) b.click();
  }
  function startRecording(stream) {
    var type = ["video/mp4;codecs=avc1.640033", "video/webm;codecs=vp9", "video/webm"].filter(function (t) { return MediaRecorder.isTypeSupported(t); })[0];
    var parts = [], rec = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 10000000 });
    rec.ondataavailable = function (e) { if (e.data.size) parts.push(e.data); };
    rec.onerror = function (e) { console.warn("Discount Widgets demo: recording failed.", e.error || e); };
    rec.onstop = function () {
      stream.getTracks().forEach(function (t) { t.stop(); });
      if (!parts.length) return console.warn("Discount Widgets demo: nothing was recorded.");
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob(parts, { type: type }));
      a.download = C.widget + "-" + location.hostname + (type.indexOf("mp4") > 0 ? ".mp4" : ".webm");
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000);
      console.log("Discount Widgets demo: saved " + a.download);
    };
    rec.start(500);
    return rec;
  }
  function stopRecording() {
    if (recorder && recorder.state !== "inactive") recorder.stop();
    recorder = null;
  }
  async function play() {
    var me = ++run, live = function () { return me === run; };
    stopRecording();
    clear();
    if (C.record) {
      try {
        var stream = await navigator.mediaDevices.getDisplayMedia({ video: { displaySurface: "browser", frameRate: 60 }, audio: false, preferCurrentTab: true });
        if (!live()) return stream.getTracks().forEach(function (t) { t.stop(); });
        await wait(1000); // the browser's "sharing" bar moves the page
        recorder = startRecording(stream);
        await wait(700);
      } catch (e) {
        console.warn("Discount Widgets demo: playing without recording.", e.message || e);
      }
    }
    if (!live()) return;
    if (!C.auto) {
      extra = 0;
      base = real = await readReal();
      if (!live()) return;
      mount();
      watchStore();
      console.log("Discount Widgets demo: ready. Click the store's Add to cart." + (recorder ? " To finish, click Stop sharing or run dwDemo.stop(), and the video downloads." : " dwDemo.play() starts again from 0, dwDemo.remove() removes the widget."));
      return;
    }
    mount();
    await wait(2500);
    for (var i = 0; i < steps.length && live(); i++) {
      cart(steps[i]);
      await wait(i % 2 ? 3000 : 2000);
    }
    if (!live()) return;
    await wait(1200);
    closeCard();
    await wait(2600);
    if (!live()) return;
    openCard();
    await wait(2400);
    if (!live()) return;
    stopRecording();
    console.log("Discount Widgets demo: done. dwDemo.play() runs it again, dwDemo.cart(80) sets the cart, dwDemo.remove() removes the widget.");
  }
  if (window.dwDemo) window.dwDemo.remove();
  window.dwDemo = {
    play: function () { play(); },
    stop: stopRecording,
    cart: cart,
    remove: function () { run++; stopRecording(); clear(); }
  };
  play();
`;

// In stores the widget sits under drawers and their overlays. In a demo it stays above everything.
const ON_TOP = "[data-dw-root] > .discount-thermometer-widget { z-index: 99999999 !important; }";

/** A script to paste into a store's browser console. It carries all its code, as some stores block scripts from other sites. */
export async function buildDemoScript(widget: AppWidget, o: DemoOptions): Promise<string> {
  const renderer = widget.themes.find((t) => t.id === o.theme)?.renderer ?? widget.renderer;
  const [pillCss, css, ...code] = await Promise.all([
    asset("widget-pill.css"),
    renderer === widget.renderer && widget.css ? asset(`dw-r-${renderer}.css`) : null,
    asset("widget-pill.js"),
    asset("dw-catalog.js"),
    asset("dw-core.js"),
    asset(`dw-r-${renderer}.js`),
  ]);
  if (!pillCss || css === "" || code.some((c) => !c)) throw new Error("The widget's files did not load.");
  const config = {
    widget: widget.id,
    theme: o.theme,
    side: o.side,
    noBg: o.noBg && !widget.keepBackground,
    softEdges: o.softEdges,
    auto: o.auto,
    toast: o.toast,
    record: o.record,
  };
  return `// Discount Widgets demo: ${widget.name}. Shows the widget on this page, only for you. Reload the page to remove it.
(function () {
  // Tiers: [cart amount, % off] or [cart amount, % off, "free shipping"]. Change them, or add and remove lines, before you press Enter.
  var TIERS = [
${o.tiers.map((t) => `    [${t.minCartAmount}, ${t.discountPercentage}${t.freeShipping ? ', "free shipping"' : ""}],`).join("\n")}
  ];

  var C = ${JSON.stringify(config)};
  var CSS = ${JSON.stringify(`${pillCss}\n${css ?? ""}\n${ON_TOP}`)};
  var widgetCode = function (fetch) {
${code.join("\n;\n")}
  };
${DRIVER}})();
`;
}
