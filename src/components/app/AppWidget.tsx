"use client";

// Ported from the Shopify app (app/components/WidgetPreview/WidgetPreview.tsx).
// Kept close to the original so it can be re-ported; these two rules are not used there.
/* eslint-disable react-hooks/refs, react-hooks/set-state-in-effect */
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  buildPreviewDocument,
  PREVIEW_BACKDROP,
  type PreviewTier,
} from "./preview";

type WidgetPreviewProps = {
  widgetId: string;
  tiers: PreviewTier[];
  /** Cart total shown in the preview; changes animate without reloading. */
  cart: number;
  currency?: string;
  /** "light" | "dark"; empty uses the preset's own look. */
  theme?: string;
  /** "Background enabled" is off: draw the card without its background. */
  noBg?: boolean;
  /** "Soft edges": the background fades out into the page. */
  softEdges?: boolean;
  /** Theme editor settings (title, colours) the storefront widget uses. */
  settings?: Record<string, string>;
  /** Page colour behind the widget; defaults to the light preview backdrop. */
  backdrop?: string;
  /** Size of the simulated storefront viewport. */
  width?: number;
  height?: number;
  /** Visual scale of the frame (e.g. 0.5 for thumbnails). */
  scale?: number;
  /** Only build the preview once it scrolls into view. */
  lazy?: boolean;
  title?: string;
  /**
   * Fit mode: fill the parent's width at this height, zoomed to the widget.
   * The frame is a desktop-sized page so widgets show their desktop layout.
   */
  fitHeight?: number;
  /** Fit mode: never zoom in past this, so several previews share one scale. */
  maxZoom?: number;
  /** Loop the cart total through these values (skipped for reduced motion). */
  cycle?: number[];
  /** Let the merchant click the widget (close it to its small version and open it again). */
  interactive?: boolean;
  /** Landing page only: start closed, as the small badge. */
  minimized?: boolean;
  /** Landing page only: shown until the widget is ready. */
  placeholder?: ReactNode;
  /** Corner radius of the frame's box. */
  radius?: number;
};

type Box = [number, number, number, number];
const FIT_FRAME = { width: 1024, height: 720 };
const union = (a: Box | null, b: Box): Box =>
  a
    ? [
        Math.min(a[0], b[0]),
        Math.min(a[1], b[1]),
        Math.max(a[2], b[2]),
        Math.max(a[3], b[3]),
      ]
    : b;

// Live preview: runs the real storefront widget code in a sandboxed frame.
export default function WidgetPreview({
  widgetId,
  tiers,
  cart,
  currency = "USD",
  theme = "",
  noBg = false,
  softEdges = false,
  backdrop = PREVIEW_BACKDROP,
  settings,
  width = 320,
  height = 600,
  scale = 1,
  lazy = false,
  title,
  fitHeight,
  maxZoom = 1,
  cycle,
  interactive = false,
  minimized = false,
  placeholder,
  radius = 12,
}: WidgetPreviewProps) {
  if (fitHeight) {
    width = FIT_FRAME.width;
    height = FIT_FRAME.height;
  }
  const boxRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [visible, setVisible] = useState(!lazy);
  const [doc, setDoc] = useState<string>();
  const [box, setBox] = useState<Box | null>(null);
  const [boxWidth, setBoxWidth] = useState(0);
  // Ease only refits of the same widget; a new widget appears in place.
  const [settled, setSettled] = useState(false);
  // False while the frame still runs the previous document.
  const loadedRef = useRef(false);
  const [step, setStep] = useState(0);
  const cycleKey = cycle?.join(",") ?? "";
  // Looping thumbnails are measured at their fullest state first, so the
  // grow-only crop is set once and the tile doesn't rescale mid-loop.
  const shownCart = cycle?.length
    ? box
      ? cycle[step % cycle.length]
      : Math.max(...cycle)
    : cart;
  const cartRef = useRef(shownCart);
  cartRef.current = shownCart;

  // Grow-only crop box reported by the frame, so animation never jitters the zoom.
  useEffect(() => {
    if (!fitHeight) return;
    const onMessage = (e: MessageEvent) => {
      if (
        e.source !== frameRef.current?.contentWindow ||
        e.data?.type !== "dw-box" ||
        !loadedRef.current
      )
        return;
      setBox((prev) => union(prev, e.data.box as Box));
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [fitHeight]);

  useEffect(() => {
    if (!fitHeight || !boxRef.current) return;
    const el = boxRef.current;
    const ro = new ResizeObserver(() => setBoxWidth(el.clientWidth));
    ro.observe(el);
    setBoxWidth(el.clientWidth);
    return () => ro.disconnect();
  }, [fitHeight]);

  useEffect(() => {
    if (!cycleKey || !visible) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setStep((n) => n + 1), 3200);
    return () => window.clearInterval(id);
  }, [cycleKey, visible]);

  useEffect(() => {
    if (visible || !boxRef.current) return;
    const io = new IntersectionObserver(
      (entries) => entries.some((e) => e.isIntersecting) && setVisible(true),
      { rootMargin: "200px" },
    );
    io.observe(boxRef.current);
    return () => io.disconnect();
  }, [visible]);

  // Tell the frame when it is on screen, so it only measures the widget then.
  const onScreenRef = useRef(true);
  useEffect(() => {
    if (!fitHeight || !boxRef.current) return;
    const io = new IntersectionObserver((entries) => {
      onScreenRef.current = entries.some((e) => e.isIntersecting);
      frameRef.current?.contentWindow?.postMessage(
        { type: "dw-visible", on: onScreenRef.current },
        "*",
      );
    });
    io.observe(boxRef.current);
    return () => io.disconnect();
  }, [fitHeight]);

  const tiersKey = JSON.stringify(tiers);
  const settingsKey = JSON.stringify(settings ?? {});
  // Toggled live by message, so switching it doesn't reload the widget.
  const noBgRef = useRef(noBg);
  noBgRef.current = noBg;
  useEffect(() => {
    frameRef.current?.contentWindow?.postMessage(
      { type: "dw-nobg", on: noBg },
      "*",
    );
  }, [noBg]);
  const softRef = useRef(softEdges);
  softRef.current = softEdges;
  useEffect(() => {
    frameRef.current?.contentWindow?.postMessage(
      { type: "dw-soft", on: softEdges },
      "*",
    );
  }, [softEdges]);
  const backdropRef = useRef(backdrop);
  backdropRef.current = backdrop;
  useEffect(() => {
    frameRef.current?.contentWindow?.postMessage(
      { type: "dw-backdrop", color: backdrop },
      "*",
    );
  }, [backdrop]);
  useEffect(() => {
    if (!visible) return;
    let cancelled = false;
    setBox(null);
    setSettled(false);
    buildPreviewDocument({
      widgetId,
      tiers,
      cart: cartRef.current,
      currency,
      theme,
      minimized,
      noBg: noBgRef.current,
      softEdges: softRef.current,
      backdrop: backdropRef.current,
      // Fit mode: keep the widget away from the frame edge so its shadow isn't cut.
      settings: {
        ...settings,
        ...(fitHeight ? { position_bottom: 140, position_right: 320 } : {}),
      },
    }).then((html) => {
      if (cancelled) return;
      loadedRef.current = false;
      setDoc(html);
    });
    return () => {
      cancelled = true;
    };
    // tiersKey/settingsKey stand in for tiers/settings; cart changes are sent by message below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, widgetId, tiersKey, settingsKey, currency, theme, fitHeight, minimized]);

  useEffect(() => {
    frameRef.current?.contentWindow?.postMessage(
      { type: "dw-cart", total: shownCart },
      "*",
    );
  }, [shownCart]);

  useEffect(() => {
    if (!box || settled) return;
    const id = window.setTimeout(() => setSettled(true), 400);
    return () => window.clearTimeout(id);
  }, [box, settled]);

  // Thumbnail: zoom so the widget's box (plus padding) fits the tile, centered.
  let transform = `scale(${scale})`;
  if (fitHeight && box && boxWidth) {
    const pad = 16;
    const bw = box[2] - box[0];
    const bh = box[3] - box[1];
    const z = Math.min(
      (boxWidth - pad * 2) / bw,
      (fitHeight - pad * 2) / bh,
      maxZoom,
    );
    const tx = (boxWidth - bw * z) / 2 - box[0] * z;
    const ty = (fitHeight - bh * z) / 2 - box[1] * z;
    transform = `translate(${tx}px, ${ty}px) scale(${z})`;
  }

  return (
    <div
      ref={boxRef}
      style={{
        width: fitHeight ? "100%" : width * scale,
        height: fitHeight ?? height * scale,
        overflow: "hidden",
        borderRadius: radius,
        background: backdrop,
        position: "relative",
        flexShrink: 0,
      }}
    >
      {placeholder && (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            opacity: box ? 0 : 1,
            visibility: box ? "hidden" : "visible",
            transition: box ? "opacity 200ms, visibility 200ms" : "none",
          }}
        >
          {placeholder}
        </div>
      )}
      {doc && (
        <iframe
          ref={frameRef}
          title={title ?? `Preview of ${widgetId}`}
          srcDoc={doc}
          onLoad={() => {
            loadedRef.current = true;
            frameRef.current?.contentWindow?.postMessage(
              { type: "dw-visible", on: onScreenRef.current },
              "*",
            );
          }}
          sandbox="allow-scripts"
          scrolling="no"
          tabIndex={interactive ? undefined : -1}
          style={{
            width,
            height,
            border: 0,
            transform,
            transformOrigin: "0 0",
            pointerEvents:
              !interactive && (fitHeight || scale < 1) ? "none" : "auto",
            opacity: fitHeight && !box ? 0 : 1,
            // Hide the old widget at once while a new one loads, fade the new one
            // in, and ease the big preview's refits of the same widget.
            transition: !box
              ? "none"
              : interactive && settled
                ? "opacity 200ms, transform 350ms ease"
                : "opacity 200ms",
            display: "block",
            position: "relative",
          }}
        />
      )}
    </div>
  );
}
