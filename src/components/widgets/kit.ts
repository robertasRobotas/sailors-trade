"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Shared engine for every discount widget, ported 1:1 from the design's DCLogic `kit()`.
 * Each widget only adds its own drawing on top of what `useWidgetKit` returns.
 */

export type Pt = [number, number];
export type Burst = { tier: number; start: number } | null;
export type Tier = { amount: number; pct: number };
export type Ray = { d: string; c: string; o: string | number };
export type ConfettiPiece = { style: string };

export type WidgetProps = {
  /** When set, the widget shows this cart total instead of running its own demo loop. */
  cart?: number;
  /** Embedded: card only (240px wide), no stage background and no preview controls. */
  embed?: boolean;
  /** Set false to pause the animation loop (e.g. while the widget is scrolled out of view). */
  active?: boolean;
};

type State = { cart: number; shown: number; playing: boolean; t: number; burst: Burst };

export function heatColor(x: number): string {
  const stops: [number, number[]][] = [
    [0, [74, 140, 255]],
    [0.35, [150, 96, 240]],
    [0.65, [240, 80, 138]],
    [0.85, [240, 80, 50]],
    [1, [226, 46, 34]],
  ];
  let i = 0;
  while (i < stops.length - 2 && x > stops[i + 1][0]) i++;
  const [a, ca] = stops[i];
  const [b, cb] = stops[i + 1];
  const k = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return "#" + ca.map((v, j) => Math.round(v + (cb[j] - v) * k).toString(16).padStart(2, "0")).join("");
}

export function useWidgetKit(props: WidgetProps) {
  const [state, setState] = useState<State>({ cart: 0, shown: 0, playing: true, t: 0, burst: null });
  const stateRef = useRef(state);
  const propCart = useRef<number | undefined>(props.cart);
  useEffect(() => {
    propCart.current = props.cart;
  }, [props.cart]);
  const hold = useRef(0);
  const prevTier = useRef(0);
  const burstRef = useRef<Burst>(null);
  const last = useRef(0);

  const active = props.active !== false;
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    last.current = 0;
    const loop = (now: number) => {
      const dt = last.current ? Math.min(64, now - last.current) : 16;
      last.current = now;
      let { cart, shown } = stateRef.current;
      const { playing } = stateRef.current;
      if (propCart.current != null) {
        cart = Number(propCart.current) || 0;
      } else if (playing) {
        if (cart >= 7000) {
          hold.current += dt;
          if (hold.current > 3400) {
            hold.current = 0;
            cart = 0;
            shown = 0;
            prevTier.current = 0;
            burstRef.current = null;
          }
        } else cart = Math.min(7000, cart + dt * 0.95);
      }
      shown += (cart - shown) * Math.min(1, dt / 110);
      if (Math.abs(cart - shown) < 0.5) shown = cart;
      const tier = Math.floor(Math.min(shown, 7000) / 1000);
      if (tier > prevTier.current) burstRef.current = { tier, start: now };
      else if (tier < prevTier.current) burstRef.current = null;
      prevTier.current = tier;
      const next = { ...stateRef.current, cart, shown, t: now, burst: burstRef.current };
      stateRef.current = next;
      setState(next);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  const update = useCallback((patch: Partial<State>) => {
    stateRef.current = { ...stateRef.current, ...patch };
    setState(stateRef.current);
  }, []);

  const { cart, shown, t, playing, burst } = state;
  const max = 7000;
  const clamp = (v: number) => Math.max(0, Math.min(1, v));
  const out3 = (p: number) => 1 - Math.pow(1 - p, 3);
  const back = (p: number) => {
    const c1 = 1.7,
      c3 = c1 + 1;
    return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2);
  };
  const seed = Math.floor(t / 120) % 4;
  const rnd = (i: number, k: number) => {
    const v = Math.sin(i * 127.1 + k * 311.7 + seed * 74.7) * 43758.5453;
    return v - Math.floor(v);
  };
  const jit = (i: number, k: number, a: number) => (rnd(i, k) - 0.5) * 2 * a;
  const f = (v: number) => v.toFixed(1);
  const smooth = (pts: Pt[], closed?: boolean): string => {
    if (pts.length < 2) return "";
    if (closed) {
      const m = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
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
  };
  const circlePts = (
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    n: number,
    amp: number,
    k: number,
    turns?: number,
    start?: number,
  ): Pt[] =>
    Array.from({ length: n }, (_, i) => {
      const a = (start || 0) + (i / n) * Math.PI * 2 * (turns || 1),
        w = 1 + jit(i, k, amp);
      return [cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w] as Pt;
    });
  const tiers: Tier[] = [1, 2, 3, 4, 5, 6, 7].map((p) => ({ amount: p * 1000, pct: p }));
  const reached = tiers.filter((x) => shown >= x.amount);
  const current = reached.length ? reached[reached.length - 1].pct : 0;
  const next = tiers.find((x) => shown < x.amount);
  const money = (v: number) =>
    "$" + v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const b = burst,
    age = b ? t - b.start : 1e9;
  const pa = b ? clamp((age - 260) / 520) : 1;
  const footA = b ? clamp((age - 120) / 480) : 1;
  const excite = b && age < 650 ? Math.sin(Math.PI * clamp(age / 650)) : 0;
  const accent = heatColor(clamp(shown / max));
  const popOf = (pct: number) => {
    if (b && b.tier === pct && age < 1300) {
      const p = clamp(age / 520);
      return 1 + 0.4 * Math.sin(Math.PI * p) * (1 - 0.35 * p);
    }
    return 1;
  };
  const bursting = (pct: number) => !!(b && b.tier === pct && age < 1300);
  const sunBurst = (pct: number, scale: number): { sun: string; sunOp: string | number; rays: Ray[] } => {
    if (!bursting(pct)) return { sun: "", sunOp: 0, rays: [] };
    const ps = clamp(age / 700),
      es = out3(ps),
      top = pct === 7;
    const n = top ? 14 : 11,
      R = (top ? 34 : 27) * scale * (0.5 + 0.7 * es),
      r2 = R * 0.62;
    const sp: Pt[] = [];
    for (let i = 0; i < n * 2; i++) {
      const a = (i / (n * 2)) * Math.PI * 2 + age * 0.0012,
        rr = (i % 2 ? r2 : R) * (1 + jit(i, 120, 0.08));
      sp.push([Math.cos(a) * rr * 1.15, Math.sin(a) * rr * 0.8]);
    }
    const cols = top ? ["#FFC93C", "#E8402E", "#FFF4DC", "#F0508A"] : ["#FFC93C", "#FFF4DC", "#E8402E"];
    const m = top ? 12 : 9;
    const rays = Array.from({ length: m }, (_, i) => {
      const pr = clamp((age - (i % 3) * 40) / 650),
        a = (i / m) * Math.PI * 2 + 0.3,
        d0 = (24 + 18 * out3(pr)) * scale,
        len = (8 * (1 - pr) + 2) * scale;
      const x0 = Math.cos(a) * d0 * 1.1,
        y0 = Math.sin(a) * d0 * 0.8,
        x1 = Math.cos(a) * (d0 + len) * 1.1,
        y1 = Math.sin(a) * (d0 + len) * 0.8;
      return {
        d:
          "M" + f(x0) + " " + f(y0) + " Q" + f((x0 + x1) / 2 + jit(i, 130, 2)) + " " +
          f((y0 + y1) / 2 + jit(i, 131, 2)) + " " + f(x1) + " " + f(y1),
        c: cols[i % cols.length],
        o: (pr <= 0 ? 0 : 1 - pr).toFixed(3),
      };
    });
    return {
      sun: "M" + sp.map((p) => f(p[0]) + " " + f(p[1])).join(" L") + " Z",
      sunOp: (ps < 0.15 ? ps / 0.15 : 1 - Math.max(0, ps - 0.45) / 0.55).toFixed(3),
      rays,
    };
  };
  const scribbleAround = (rx: number, ry: number, k: number) => {
    const turns = 1.12 * pa,
      n = Math.max(3, Math.round(18 * turns));
    return smooth(circlePts(0, 0, rx, ry, n, 0.06, k, turns, -2.4), false);
  };
  const face = (cx: number, cy: number, s: number) => {
    const eyeRy = (6.5 + 3.5 * excite) * s,
      eyeRx = (5 + 1.5 * excite) * s,
      eyeY = cy - (10 + 2 * excite) * s,
      look = next ? -2 * s : 0;
    const mouth =
      excite > 0.05
        ? smooth(circlePts(cx, cy + 3 * s, (5 + 2 * excite) * s, (4 + 4 * excite) * s, 10, 0.06, 81), true)
        : current === 7
          ? "M" + f(cx - 9 * s) + " " + f(cy) + " Q" + f(cx) + " " + f(cy + 11 * s) + " " + f(cx + 9 * s) + " " +
            f(cy) + " Q" + f(cx) + " " + f(cy + 5 * s) + " " + f(cx - 9 * s) + " " + f(cy) + " Z"
          : "M" + f(cx - 7 * s) + " " + f(cy) + " Q" + f(cx) + " " + f(cy + (5 + jit(1, 82, 0.6)) * s) + " " +
            f(cx + 7 * s) + " " + f(cy);
    return {
      eyeLx: f(cx - 10 * s),
      eyeRx2: f(cx + 10 * s),
      eyeY: f(eyeY),
      eyeW: f(eyeRx),
      eyeH: f(eyeRy),
      pupY: f(eyeY + look),
      pupL: f(cx - 10 * s + jit(1, 140, 0.3)),
      pupR: f(cx + 10 * s + jit(2, 140, 0.3)),
      pupS: f(2.6 * s),
      mouth,
      mouthFill: excite > 0.05 || current === 7 ? "#7A1020" : "none",
    };
  };
  const confettiAt = (x0a: number, x0w: number, y0: number, n: number, pal?: string[]): ConfettiPiece[] => {
    if (!(b && b.tier === 7 && age < 2600)) return [];
    const cols = pal || ["#FFC93C", "#E8402E", "#FFF4DC", "#F0508A", "#2E8B57", "#4A8CFF"];
    const r2 = (i: number, k: number) => {
      const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
      return v - Math.floor(v);
    };
    return Array.from({ length: n }, (_, i) => {
      const tt = Math.max(0, age - r2(i, 9) * 90);
      const x0 = x0a + r2(i, 1) * x0w;
      const vx = (r2(i, 2) - 0.5) * 0.34,
        vy = -0.22 - r2(i, 3) * 0.3,
        g = 0.00055;
      const drag = 1 - Math.min(0.55, tt / 3000);
      const xx = x0 + vx * tt * drag + Math.sin(tt * 0.006 + i) * 6 * Math.min(1, tt / 400);
      const yy = y0 + vy * tt + 0.5 * g * tt * tt;
      const rot = r2(i, 4) * 360 + tt * (0.25 + r2(i, 5) * 0.4) * (i % 2 ? 1 : -1);
      const flip = Math.cos(tt * (0.008 + r2(i, 6) * 0.01) + i).toFixed(3);
      const op = tt < 1700 ? 1 : Math.max(0, 1 - (tt - 1700) / 700);
      const w = 5 + Math.round(r2(i, 7) * 4),
        h = i % 3 === 0 ? w : w + 3;
      const rad =
        Math.round(1 + r2(i, 8) * 4) + "px " + Math.round(1 + r2(i, 10) * 4) + "px " +
        Math.round(1 + r2(i, 11) * 4) + "px " + Math.round(1 + r2(i, 12) * 4) + "px";
      return {
        style:
          "position: absolute; left: " + xx.toFixed(1) + "px; top: " + yy.toFixed(1) + "px; width: " + w +
          "px; height: " + h + "px; border-radius: " + rad + "; background: " + cols[i % cols.length] +
          "; box-shadow: inset 0 0 0 1px rgba(27,27,58,0.35); opacity: " + op.toFixed(3) +
          "; transform: rotate(" + rot.toFixed(0) + "deg) scaleX(" + flip + ")",
      };
    });
  };
  const common = {
    currentLabel: current + "%",
    hasNext: !!next,
    isMax: !next,
    nextLabel: next ? next.pct + "%" : "",
    leftFmt: next ? money(Math.max(0, next.amount - shown)) : "",
    cartFmt: money(shown),
    cartVal: Math.round(cart),
    footOp: footA.toFixed(3),
    footTf: "translateY(" + (6 * (1 - out3(footA))).toFixed(1) + "px)",
    headScale:
      "scale(" + (b && age < 520 ? 1 + 0.18 * Math.sin(Math.PI * (age / 520)) : 1).toFixed(3) + ")",
    accent,
    onCart: (e: { target: { value: string } }) => update({ cart: Number(e.target.value), playing: false }),
    togglePlay: () => {
      hold.current = 0;
      const s = stateRef.current;
      update({ playing: !s.playing, cart: s.cart >= 7000 ? 0 : s.cart });
    },
    playLabel: playing ? "Pause animation" : "Play animation",
  };
  return {
    cart, shown, t, max, clamp, out3, back, rnd, jit, f, smooth, circlePts, tiers, reached, current, next,
    b, age, pa, excite, accent, popOf, bursting, sunBurst, scribbleAround, face, confettiAt, common, heatColor,
  };
}

export type Kit = ReturnType<typeof useWidgetKit>;
