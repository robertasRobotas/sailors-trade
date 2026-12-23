"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import AppWidget from "@/components/app/AppWidget";
import { getAppWidget } from "@/lib/appWidgets";
import { INSTALL_HREF } from "@/lib/site";
import { checkTiers, cleanInput, money, validTiers, type EditableTier, type Tier } from "@/lib/tiers";

const STAGE = "#F2F3F8";
const installProps = INSTALL_HREF.startsWith("http") ? { href: INSTALL_HREF, rel: "noopener" } : { href: INSTALL_HREF };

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

/** A storefront widget at the size shoppers see. New tiers rebuild it, so off screen it waits until it is scrolled to. */
export function LiveWidget({ id, height, backdrop = STAGE, badge = false }: { id: string; height: number; backdrop?: string; badge?: boolean }) {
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
        tiers={shown}
        cart={cart}
        fitHeight={height}
        maxZoom={1}
        backdrop={backdrop}
        radius={backdrop === "transparent" ? 0 : 20}
        interactive={!badge}
        minimized={badge}
        lazy
        title={badge ? `${name} widget, closed to a badge` : `${name} widget`}
      />
    </div>
  );
}

/** The gallery has a cart of its own, which slowly climbs to the top tier, waits, and starts again. */
const CLIMB_MS = 28000;
const HOLD_MS = 4000;
const CLIMB_TICK = 150;

export function ClimbingGallery({ children }: { children: ReactNode }) {
  const shared = useTiers();
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    // Reduced motion: the widgets keep following the sample cart.
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    let time = 0;
    const tick = () => {
      // Hold still while someone points at a widget or tabs into one.
      if (document.hidden || el.matches(":hover, :focus-within")) return;
      time = (time + CLIMB_TICK) % (CLIMB_MS + HOLD_MS);
      setProgress(Math.min(1, time / CLIMB_MS));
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
    const position = progress * shared.tiers.length;
    return { ...shared, position, cart: cartAt(shared.tiers, position) };
  }, [shared, progress]);
  return (
    <TierContext.Provider value={value}>
      <div className="dl-gallery" ref={ref}>
        {children}
      </div>
    </TierContext.Provider>
  );
}

/* ---------- Opening: the sample cart ---------- */

export function CartSlider() {
  const { cart, position, setPosition, tiers } = useTiers();
  const n = tiers.length;
  const reached = tiers.filter((t) => cart >= t.minCartAmount);
  const percent = reached[reached.length - 1]?.discountPercentage ?? 0;
  return (
    <div className="dw-cart">
      <label htmlFor="cart">
        <span>Drag the sample cart</span>
        <output htmlFor="cart">{money(cart)}</output>
      </label>
      <div className="dw-cart-rail">
        <input
          id="cart"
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

export function InstallButton() {
  return (
    <a {...installProps} className="dw-button">
      Add to Shopify
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 8h10M9 4l4 4-4 4" />
      </svg>
    </a>
  );
}
