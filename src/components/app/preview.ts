// Ported from the Shopify app (app/widgets/preview.ts).
// Builds a self-contained HTML document that runs the real storefront widget
// code (extensions/discount-widget/assets) with a fake cart, for the
// live previews. Assets are code-split: each file is only fetched when a
// preview needs it.
import { DEFAULT_WIDGET_ID, getAppWidget } from "@/lib/appWidgets";

// Served from public/dw, copied from the app by scripts/sync-app-widgets.mjs.
const cache = new Map<string, Promise<string>>();
export function asset(file: string): Promise<string> {
  if (!cache.has(file)) {
    cache.set(
      file,
      fetch(`/dw/${encodeURIComponent(file)}`)
        .then((r) => (r.ok ? r.text() : ""))
        .catch(() => ""),
    );
  }
  return cache.get(file)!;
}

/** Page colour behind preview widgets (also used around the frame). */
export const PREVIEW_BACKDROP = "#f1ece5";

export type PreviewTier = { minCartAmount: number; discountPercentage: number; freeShipping?: boolean };

export const SAMPLE_TIERS: PreviewTier[] = [
  { minCartAmount: 50, discountPercentage: 5 },
  { minCartAmount: 100, discountPercentage: 10 },
  { minCartAmount: 150, discountPercentage: 15 },
];

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const script = (code: string) =>
  `<script>${code.replace(/<\/script/gi, "<\\/script")}</script>`;
const style = (css: string) =>
  `<style>${css.replace(/<\/style/gi, "<\\/style")}</style>`;

// Runs first inside the preview: fake Shopify globals, storage and /cart.js.
const harness = (cart: number, currency: string) => `
(function () {
  var total = ${Number(cart) || 0};
  window.Shopify = { currency: { active: ${JSON.stringify(currency)}, rate: "1.0" } };
  // Landing page only: "$" in every browser language, and whole amounts, rounded up so it never says "$0 more".
  var NumberFormat = Intl.NumberFormat;
  Intl.NumberFormat = function (locale, o) {
    if (!o || o.style !== "currency" || o.notation === "compact") return new NumberFormat(locale, o);
    var nf = new NumberFormat("en-US", Object.assign({}, o, { minimumFractionDigits: 0, maximumFractionDigits: 0 }));
    return { format: function (v) { return nf.format(Math.ceil(v - 1e-6) || 0); } };
  };
  try { window.localStorage.getItem("x"); } catch (e) {
    var m = {};
    try {
      Object.defineProperty(window, "localStorage", { configurable: true, value: {
        getItem: function (k) { return k in m ? m[k] : null; },
        setItem: function (k, v) { m[k] = String(v); },
        removeItem: function (k) { delete m[k]; }
      }});
    } catch (_e) {}
  }
  var original = window.fetch;
  window.fetch = function (input, init) {
    var url = typeof input === "string" ? input : (input && input.url) || "";
    if (url.indexOf("/cart.js") !== -1) {
      var c = Math.round(total * 100);
      var body = { items: [{ original_line_price: c, line_price: c, final_line_price: c, price: c, original_price: c, quantity: 1 }],
        total_price: c, original_total_price: c, items_subtotal_price: c, item_count: 1, currency: ${JSON.stringify(currency)} };
      return Promise.resolve(new Response(JSON.stringify(body), { headers: { "Content-Type": "application/json" } }));
    }
    return original ? original(input, init) : Promise.reject(new Error("offline"));
  };
  // Report the widget's on-screen box so thumbnails can crop to it.
  var lastBox = "", prevBox = "";
  // Measured only while the frame is on screen: browsers pause animation in
  // off-screen frames, and a box caught mid-animation would shrink the crop.
  var onScreen = true, onScreenSince = 0;
  function reportBox() {
    if (!onScreen || performance.now() - onScreenSince < 700) { prevBox = ""; return; }
    // A dragged widget goes back to its place, so the crop must not follow it.
    if (document.querySelector(".dw-dragging")) { prevBox = ""; return; }
    var x1 = 1e9, y1 = 1e9, x2 = 0, y2 = 0;
    var vw = window.innerWidth, vh = window.innerHeight;
    var all = document.body ? document.body.querySelectorAll("*") : [];
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (el.tagName === "SCRIPT" || el.tagName === "STYLE" || el.hasAttribute("data-dw-root")) continue;
      // Count an <svg> by its own box: shapes inside may be clipped or masked.
      if (el.ownerSVGElement) continue;
      var r = el.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      var cs = getComputedStyle(el);
      if (cs.visibility === "hidden" || cs.opacity === "0") continue;
      // Clip to ancestors that hide overflow, so hidden overhangs don't count.
      var l = Math.max(0, r.left), t = Math.max(0, r.top), rr = Math.min(vw, r.right), b = Math.min(vh, r.bottom);
      for (var a = el.parentElement; a && a !== document.body; a = a.parentElement) {
        var as = getComputedStyle(a);
        if (as.overflow === "visible" && as.overflowX === "visible" && as.overflowY === "visible") continue;
        var ar = a.getBoundingClientRect();
        l = Math.max(l, ar.left); t = Math.max(t, ar.top); rr = Math.min(rr, ar.right); b = Math.min(b, ar.bottom);
      }
      if (rr <= l || b <= t) continue;
      x1 = Math.min(x1, l); y1 = Math.min(y1, t);
      x2 = Math.max(x2, rr); y2 = Math.max(y2, b);
    }
    if (x2 <= x1 || y2 <= y1) return;
    var box = [Math.floor(x1), Math.floor(y1), Math.ceil(x2), Math.ceil(y2)];
    var key = box.join(",");
    // Only a box that holds still counts, so confetti and bursts don't widen the crop.
    var steady = key === prevBox;
    prevBox = key;
    if (steady && key !== lastBox) {
      lastBox = key;
      window.parent.postMessage({ type: "dw-box", box: box }, "*");
    }
  }
  // Start after the widget's entrance animation so its final place is measured.
  setTimeout(function () { reportBox(); setInterval(reportBox, 250); }, 400);
  window.addEventListener("message", function (e) {
    if (e.data && e.data.type === "dw-nobg") {
      var root = document.querySelector("[data-dw-root]");
      var w = root && (window.DiscountWidgetsCatalog || { widgets: {} }).widgets[root.getAttribute("data-widget")];
      if (root) root.toggleAttribute("data-nobg", !!e.data.on && !(w && w.keepBackground));
    }
    if (e.data && e.data.type === "dw-soft") {
      var host = document.querySelector("[data-dw-root]");
      if (host) host.toggleAttribute("data-soft", !!e.data.on);
    }
    if (e.data && e.data.type === "dw-visible") {
      if (e.data.on && !onScreen) onScreenSince = performance.now();
      onScreen = !!e.data.on;
    }
    if (e.data && e.data.type === "dw-backdrop") {
      document.body.style.background = e.data.color || "";
    }
    if (e.data && e.data.type === "dw-cart") {
      total = Number(e.data.total) || 0;
      document.dispatchEvent(new CustomEvent("cart:updated"));
    }
  });
})();`;

// Presses the widget's own close button as soon as it is drawn.
const CLOSE_ON_START = `(function press(n) {
  var b = document.querySelector("[data-dwa-close]");
  if (b) b.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true })); else if (n) setTimeout(press, 30, n - 1);
})(60);`;

export async function buildPreviewDocument(opts: {
  widgetId: string;
  tiers: PreviewTier[];
  cart: number;
  currency?: string;
  theme?: string;
  /** "Background enabled" is off: the card is drawn without its background. */
  noBg?: boolean;
  /** "Soft edges": the background fades out into the page. */
  softEdges?: boolean;
  /** Page colour behind the widget; "transparent" lets the host page show through. */
  backdrop?: string;
  settings?: Record<string, unknown>;
  /** Landing page only: start closed, as the small badge without its text chip. */
  minimized?: boolean;
}): Promise<string> {
  const widget = getAppWidget(opts.widgetId) ?? getAppWidget(DEFAULT_WIDGET_ID)!;
  // A theme may swap in its own renderer.
  const r =
    widget.themes?.find((t) => t.id === opts.theme)?.renderer ??
    widget.renderer;
  const [pillCss, pillJs, catalogJs, coreJs, rendererJs, rendererCss] =
    await Promise.all([
      asset("widget-pill.css"),
      asset("widget-pill.js"),
      asset("dw-catalog.js"),
      asset("dw-core.js"),
      asset(`dw-r-${r}.js`),
      r === widget.renderer && widget.css ? asset(`dw-r-${r}.css`) : Promise.resolve(""),
    ]);
  const settings = {
    position_bottom: 20,
    position_right: 20,
    ...(opts.settings ?? {}),
  };

  return `<!doctype html><html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
${style(`html,body{margin:0;height:100%;background:${opts.backdrop || PREVIEW_BACKDROP};overflow:hidden}`)}
${script(harness(opts.cart, opts.currency || "USD"))}
${style(pillCss)}${style(rendererCss)}${opts.minimized ? style(".dwa-mini>span:first-child:not(:only-child){display:none!important}") : ""}
</head><body>
<div data-dw-root data-dw-preview data-widget="${esc(widget.id)}" data-theme="${esc(opts.theme ?? "")}"${opts.noBg && !widget.keepBackground ? " data-nobg" : ""}${opts.softEdges ? " data-soft" : ""} data-tiers="${esc(JSON.stringify(opts.tiers))}" data-settings="${esc(JSON.stringify(settings))}"></div>
${script(pillJs)}${script(catalogJs)}${script(coreJs)}${script(rendererJs)}${opts.minimized ? script(CLOSE_ON_START) : ""}
</body></html>`;
}
