"use client";

import { createContext, useContext, useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import AppWidget from "@/components/app/AppWidget";
import { getAppWidget } from "@/lib/appWidgets";
import { INSTALL_HREF } from "@/lib/site";
import { checkTiers, cleanInput, money, validTiers, type EditableTier, type Tier } from "@/lib/tiers";

const STAGE = "#F2F3F8";
const installProps = INSTALL_HREF.startsWith("http") ? { href: INSTALL_HREF, target: "_blank", rel: "noopener" } : { href: INSTALL_HREF };

/* ---------- Shared state: the tiers and the sample cart ---------- */

const START_ROWS: EditableTier[] = [50, 100, 150, 200, 250, 300, 350].map((amount, i) => ({ id: `tier-${i + 1}`, amount: String(amount), percent: String(i + 1) }));
const START_TIERS = validTiers(START_ROWS);

// The cart is kept as a place on the slider, where tiers sit evenly:
// 1.5 is halfway between the first and the second tier.
const STEP = 0.01;
// The cart fills up by itself when the page opens.
const OPENING = [2.3, 3.4, 4.35];

function cartAt(tiers: Tier[], position: number) {
  const i = Math.min(tiers.length - 1, Math.floor(position));
  const from = i ? tiers[i - 1].minCartAmount : 0;
  return Math.round(from + (tiers[i].minCartAmount - from) * (position - i));
}

type State = {
  rows: EditableTier[];
  setRow: (id: string, field: "amount" | "percent", value: string) => void;
  /** Valid tiers, which the slider and widgets use; the starting ones when none are valid. */
  tiers: Tier[];
  position: number;
  setPosition: (v: number) => void;
  cart: number;
};
const TierContext = createContext<State | null>(null);
const useTiers = () => {
  const c = useContext(TierContext);
  if (!c) throw new Error("TierProvider is missing");
  return c;
};

export function TierProvider({ children }: { children: ReactNode }) {
  const [rows, setRows] = useState(START_ROWS);
  const [tiers, setTiers] = useState(START_TIERS);
  const [wanted, setWanted] = useState(1.2);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const list = still
      ? [window.setTimeout(() => setWanted(OPENING[OPENING.length - 1]))]
      : OPENING.map((p, i) => window.setTimeout(() => setWanted(p), 1400 + i * 1500));
    timers.current = list;
    return () => list.forEach(clearTimeout);
  }, []);

  // Wait for a pause in typing, so a half-typed tier does not redraw every widget.
  useEffect(() => {
    const id = window.setTimeout(() => {
      const valid = validTiers(rows);
      const next = valid.length ? valid : START_TIERS;
      setTiers((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
    }, 400);
    return () => window.clearTimeout(id);
  }, [rows]);

  const position = Math.min(wanted, tiers.length);
  const value = useMemo<State>(() => {
    const stop = () => timers.current.forEach(clearTimeout);
    return {
      rows,
      setRow: (id, field, v) => {
        stop();
        setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: field === "amount" ? cleanInput(v, 5).split(/[.,]/)[0] : cleanInput(v, 3) } : r)));
      },
      tiers,
      position,
      setPosition: (v) => {
        stop();
        setWanted(v);
      },
      cart: cartAt(tiers, position),
    };
  }, [rows, tiers, position]);
  return <TierContext.Provider value={value}>{children}</TierContext.Provider>;
}

/* ---------- Widgets ---------- */

// These widgets are tall and narrow, and so is their loading card.
const TALL = ["thermomeeter-default", "gn-crayon"];

/** A storefront widget at the size shoppers see. New tiers rebuild it, so off screen it waits until it is scrolled to. */
export function LiveWidget({ id, height, backdrop = STAGE, theme, badge = false }: { id: string; height: number; backdrop?: string; theme?: "light" | "dark"; badge?: boolean }) {
  const { cart, tiers } = useTiers();
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(tiers);
  useEffect(() => {
    const el = ref.current;
    if (!el || shown === tiers) return;
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && setShown(tiers), { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, [tiers, shown]);
  const name = getAppWidget(id)?.name ?? id;
  return (
    <div ref={ref} className="dw-live">
      <AppWidget
        widgetId={id}
        theme={theme}
        tiers={shown}
        cart={cart}
        fitHeight={height}
        maxZoom={1}
        backdrop={backdrop}
        radius={backdrop === "transparent" ? 0 : 20}
        interactive={!badge}
        minimized={badge}
        placeholder={<LoadingCard shape={badge ? "badge" : TALL.includes(id) ? "tall" : "card"} />}
        lazy
        title={badge ? `${name} widget, closed to a badge` : `${name} widget`}
      />
    </div>
  );
}

function LoadingCard({ shape }: { shape: "card" | "tall" | "badge" }) {
  return (
    <div className="dw-loading" data-shape={shape}>
      <div>
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

/** The gallery has a cart of its own, which slowly climbs to the top tier, waits, and starts again. Its slider follows, and can be dragged. */
const CLIMB_MS = 28000;
const HOLD_MS = 4000;
const CLIMB_TICK = 50;
// After a drag, the cart stays put this long before it climbs on.
const REST_MS = 2500;

export function ClimbingGallery({ children }: { children: ReactNode }) {
  const shared = useTiers();
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const time = useRef(0);
  const restUntil = useRef(0);

  useEffect(() => {
    const el = ref.current;
    // Reduced motion: the widgets keep following the sample cart.
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    const tick = () => {
      if (document.hidden || Date.now() < restUntil.current) return;
      time.current = (time.current + CLIMB_TICK) % (CLIMB_MS + HOLD_MS);
      setProgress(Math.min(1, time.current / CLIMB_MS));
    };
    const io = new IntersectionObserver(([entry]) => {
      window.clearInterval(id);
      if (entry.isIntersecting) id = window.setInterval(tick, CLIMB_TICK);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(id);
    };
  }, []);

  const value = useMemo<State>(() => {
    if (progress === null) return shared;
    const n = shared.tiers.length;
    const position = progress * n;
    return {
      ...shared,
      position,
      cart: cartAt(shared.tiers, position),
      setPosition: (v) => {
        restUntil.current = Date.now() + REST_MS;
        time.current = (v / n) * CLIMB_MS;
        setProgress(v / n);
      },
    };
  }, [shared, progress]);
  return (
    <TierContext.Provider value={value}>
      <div ref={ref}>
        <div className="dl-gallery">{children}</div>
        <CartSlider light />
      </div>
    </TierContext.Provider>
  );
}

/* ---------- The sample cart ---------- */

export function CartSlider({ light = false }: { light?: boolean }) {
  const id = useId();
  const { cart, position, setPosition, tiers } = useTiers();
  const n = tiers.length;
  const reached = tiers.filter((t) => cart >= t.minCartAmount);
  const percent = reached[reached.length - 1]?.discountPercentage ?? 0;
  return (
    <div className="dw-cart" data-light={light || undefined}>
      <label htmlFor={id}>
        <span>Drag the sample cart</span>
        <output htmlFor={id}>{money(cart)}</output>
      </label>
      <div className="dw-cart-rail">
        <input
          id={id}
          type="range"
          min={0}
          max={n}
          step={STEP}
          value={position}
          aria-valuetext={`${money(cart)} in the cart, ${percent}% off`}
          onChange={(e) => setPosition(Number(e.target.value))}
          style={{ "--p": `calc(14px + (100% - 28px) * ${(position / n).toFixed(4)})` } as CSSProperties}
        />
        <div className="dw-cart-ticks" aria-hidden="true">
          {tiers.map((t, i) => (
            <span key={t.minCartAmount} data-on={cart >= t.minCartAmount} style={{ left: `${((i + 1) / n) * 100}%` }}>
              {t.discountPercentage}%<small> at {money(t.minCartAmount)}</small>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Tiers, checked with the same rules as the app ---------- */

export function TierEditor() {
  const { rows, setRow } = useTiers();
  return (
    <div className="dw-tiers" role="group" aria-label="Discount tiers">
      {checkTiers(rows).map((r, i) => {
        const note = r.error || r.warning;
        const noteId = `${r.tier.id}-note`;
        return (
          <div key={r.tier.id} className="dw-tier">
            <span>Spend</span>
            <label>
              $
              <input
                inputMode="numeric"
                autoComplete="off"
                aria-label={`Tier ${i + 1} spend in dollars`}
                aria-invalid={!!r.amountError}
                aria-describedby={note ? noteId : undefined}
                value={r.tier.amount}
                onChange={(e) => setRow(r.tier.id, "amount", e.target.value)}
              />
            </label>
            <span className="dw-tier-get">get</span>
            <label>
              <input
                inputMode="decimal"
                autoComplete="off"
                aria-label={`Tier ${i + 1} discount in percent`}
                aria-invalid={!r.amountError && !!r.percentError}
                aria-describedby={note ? noteId : undefined}
                value={r.tier.percent}
                onChange={(e) => setRow(r.tier.id, "percent", e.target.value)}
              />
              % off
            </label>
            {note && (
              <p id={noteId} role={r.error ? "alert" : undefined} data-error={!!r.error || undefined}>
                {note}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function InstallButton({ dark = false }: { dark?: boolean }) {
  return (
    <a {...installProps} className="dw-button" data-dark={dark || undefined}>
      <ShopifyBag />
      Add to Shopify
    </a>
  );
}

function ShopifyBag() {
  return (
    <svg width="19" height="22" viewBox="0 0 256 292" aria-hidden="true">
      <path fill="#95bf46" d="M223.774 57.34c-.201-1.46-1.48-2.268-2.537-2.357a19614 19614 0 0 0-23.383-1.743s-15.507-15.395-17.209-17.099c-1.703-1.703-5.029-1.185-6.32-.805c-.19.056-3.388 1.043-8.678 2.68c-5.18-14.906-14.322-28.604-30.405-28.604c-.444 0-.901.018-1.358.044C129.31 3.407 123.644.779 118.75.779c-37.465 0-55.364 46.835-60.976 70.635c-14.558 4.511-24.9 7.718-26.221 8.133c-8.126 2.549-8.383 2.805-9.45 10.462C21.3 95.806.038 260.235.038 260.235l165.678 31.042l89.77-19.42S223.973 58.8 223.775 57.34M156.49 40.848l-14.019 4.339c.005-.988.01-1.96.01-3.023c0-9.264-1.286-16.723-3.349-22.636c8.287 1.04 13.806 10.469 17.358 21.32m-27.638-19.483c2.304 5.773 3.802 14.058 3.802 25.238c0 .572-.005 1.095-.01 1.624c-9.117 2.824-19.024 5.89-28.953 8.966c5.575-21.516 16.025-31.908 25.161-35.828m-11.131-10.537c1.617 0 3.246.549 4.805 1.622c-12.007 5.65-24.877 19.88-30.312 48.297l-22.886 7.088C75.694 46.16 90.81 10.828 117.72 10.828" />
      <path fill="#5e8e3e" d="M221.237 54.983a19614 19614 0 0 0-23.383-1.743s-15.507-15.395-17.209-17.099c-.637-.634-1.496-.959-2.394-1.099l-12.527 256.233l89.762-19.418S223.972 58.8 223.774 57.34c-.201-1.46-1.48-2.268-2.537-2.357" />
      <path fill="#fff" d="m135.242 104.585l-11.069 32.926s-9.698-5.176-21.586-5.176c-17.428 0-18.305 10.937-18.305 13.693c0 15.038 39.2 20.8 39.2 56.024c0 27.713-17.577 45.558-41.277 45.558c-28.44 0-42.984-17.7-42.984-17.7l7.615-25.16s14.95 12.835 27.565 12.835c8.243 0 11.596-6.49 11.596-11.232c0-19.616-32.16-20.491-32.16-52.724c0-27.129 19.472-53.382 58.778-53.382c15.145 0 22.627 4.338 22.627 4.338" />
    </svg>
  );
}
