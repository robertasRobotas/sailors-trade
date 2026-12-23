"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import AppWidget from "@/components/app/AppWidget";
import { APP_TAGS, APP_WIDGETS, DEFAULT_WIDGET_ID, SAMPLE_TIERS, TOP_TIER, getAppWidget } from "@/lib/appWidgets";
import { INSTALL_HREF } from "@/lib/site";

const STAGE = "#ECEEF3";
const STORE_KEY = "dw-landing-widget";
const CART_MAX = TOP_TIER + 30;
const money = (v: number) => "$" + v.toFixed(2);
const installProps = INSTALL_HREF.startsWith("http") ? { href: INSTALL_HREF, rel: "noopener" } : { href: INSTALL_HREF };

/** What the sample tiers give at a cart total. */
function progress(cart: number) {
  const reached = SAMPLE_TIERS.filter((t) => cart >= t.minCartAmount);
  const current = reached[reached.length - 1] ?? null;
  const next = SAMPLE_TIERS[reached.length] ?? null;
  const percent = current?.discountPercentage ?? 0;
  const saved = (cart * percent) / 100;
  return { current, next, percent, saved, toPay: cart - saved, remaining: next ? next.minCartAmount - cart : 0 };
}

function useMedia(query: string) {
  return useSyncExternalStore(
    (notify) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", notify);
      return () => mq.removeEventListener("change", notify);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

// The picked widget is kept in localStorage so it is still picked on the next visit.
let memoryPick = "";
const PICK_EVENT = "dw-pick";
const readPick = () => {
  try {
    return window.localStorage.getItem(STORE_KEY) ?? memoryPick;
  } catch {
    return memoryPick;
  }
};
const writePick = (id: string) => {
  memoryPick = id;
  try {
    window.localStorage.setItem(STORE_KEY, id);
  } catch {}
  window.dispatchEvent(new Event(PICK_EVENT));
};
const subscribePick = (notify: () => void) => {
  window.addEventListener(PICK_EVENT, notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener(PICK_EVENT, notify);
    window.removeEventListener("storage", notify);
  };
};

/* ---------- Shared choice: the picked widget, its colour and the sample cart ---------- */

type Choice = {
  chosen: string;
  choose: (id: string) => void;
  theme: string;
  setTheme: (id: string) => void;
  cart: number;
  setCart: (v: number) => void;
};
const ChoiceContext = createContext<Choice | null>(null);
const useChoice = () => {
  const c = useContext(ChoiceContext);
  if (!c) throw new Error("ChoiceProvider is missing");
  return c;
};

export function ChoiceProvider({ children }: { children: ReactNode }) {
  const saved = useSyncExternalStore(subscribePick, readPick, () => "");
  const chosen = getAppWidget(saved) ? saved : DEFAULT_WIDGET_ID;
  const [theme, setTheme] = useState("");
  const [cart, setCart] = useState(110);

  const value = useMemo<Choice>(
    () => ({
      chosen,
      choose: (id) => {
        writePick(id);
        setTheme("");
      },
      theme,
      setTheme,
      cart,
      setCart,
    }),
    [chosen, theme, cart],
  );
  return <ChoiceContext.Provider value={value}>{children}</ChoiceContext.Provider>;
}

function CartSlider({ id }: { id: string }) {
  const { cart, setCart } = useChoice();
  const p = progress(cart);
  return (
    <div className="dw-cart">
      <label htmlFor={id}>
        Sample cart <output htmlFor={id}>{money(cart)}</output>
      </label>
      <input id={id} type="range" min={0} max={CART_MAX} step={5} value={cart} onChange={(e) => setCart(Number(e.target.value))} />
      <div className="dw-cart-marks" aria-hidden="true">
        {SAMPLE_TIERS.map((t) => (
          <span key={t.minCartAmount} style={{ left: `${(t.minCartAmount / CART_MAX) * 100}%` }} data-on={cart >= t.minCartAmount}>
            {t.discountPercentage}%
          </span>
        ))}
      </div>
      <p className="dw-cart-result" aria-live="polite">
        {p.current ? `${p.percent}% off unlocked.` : "No discount yet."} {p.next ? `${money(p.remaining)} more for ${p.next.discountPercentage}%.` : "That is the top tier."}
      </p>
    </div>
  );
}

/* ---------- Full-width tier bar (after the "Progress bar" widget design) ---------- */

export function TierBar() {
  const { cart, setCart } = useChoice();
  const p = progress(cart);
  const value = Math.min(cart, TOP_TIER);
  const fill = (value / TOP_TIER) * 100;
  const ref = useRef<HTMLDivElement>(null);
  const [touched, setTouched] = useState(false);
  const touchedRef = useRef(false);

  // The first time the bar scrolls into view, fill it from empty up to the sample cart.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const target = cart; // the cart as it was when the page loaded
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          if (touchedRef.current) return;
          const k = Math.min(1, (now - start) / 1800);
          const eased = 1 - Math.pow(1 - k, 3);
          setCart(Math.round((target * eased) / 5) * 5);
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const touch = () => {
    touchedRef.current = true;
    setTouched(true);
  };
  return (
    <div className="dw-bar" ref={ref} data-touched={touched || undefined}>
      <div className="dw-bar-head">
        <strong className="ts-title">{p.percent}% off</strong>
        <span aria-live="polite">
          {p.next ? (
            <>
              <b>{money(p.remaining)}</b> more for <b>{p.next.discountPercentage}% off</b>
            </>
          ) : (
            <b>Best price unlocked</b>
          )}
        </span>
      </div>
      <div className="dw-bar-rail">
        <div className="dw-bar-labels" aria-hidden="true">
          {SAMPLE_TIERS.map((t) => (
            <span
              key={t.minCartAmount}
              style={{ left: `${(t.minCartAmount / TOP_TIER) * 100}%` }}
              data-state={p.current === t ? "current" : cart >= t.minCartAmount ? "reached" : p.next === t ? "next" : "ahead"}
            >
              {t.discountPercentage}%
            </span>
          ))}
        </div>
        <div className="dw-bar-track" aria-hidden="true">
          <i style={{ width: `${fill}%` }} />
          {SAMPLE_TIERS.map((t) => (
            <b key={t.minCartAmount} style={{ left: `${(t.minCartAmount / TOP_TIER) * 100}%` }} data-state={cart >= t.minCartAmount ? "reached" : p.next === t ? "next" : "ahead"} />
          ))}
          <em style={{ left: `${fill}%` }} />
        </div>
        <input
          type="range"
          aria-label="Sample cart total"
          aria-valuetext={`${money(value)} in the cart, ${p.percent}% off`}
          min={0}
          max={TOP_TIER}
          step={5}
          value={value}
          onPointerDown={touch}
          onKeyDown={touch}
          onChange={(e) => setCart(Number(e.target.value))}
        />
      </div>
      <p className="dw-bar-foot">
        Sample cart <b>{money(value)}</b>. Drag the bar to change it.
      </p>
    </div>
  );
}

/* ---------- Opening ---------- */

const HERO_STEPS = [
  { cart: 20, join: 5 },
  { cart: 60, join: 17 },
  { cart: 110, join: 30 },
  { cart: 160, join: 44 },
];

export function HeroWork() {
  const small = useMedia("(max-width: 760px)");
  const short = useMedia("(max-height: 780px)");
  const still = useMedia("(prefers-reduced-motion: reduce)");
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (still) return;
    const id = window.setInterval(() => setTick((n) => n + 1), 2200);
    return () => window.clearInterval(id);
  }, [still]);

  // Reduced motion: hold one settled state instead of looping.
  const { cart, join } = HERO_STEPS[still ? 2 : tick % HERO_STEPS.length];
  return (
    <div className="work" data-still={still || undefined} style={{ "--join": `${join}%` } as CSSProperties}>
      <div className="dw-field" />
      <div className="dw-subject">
        <AppWidget
          widgetId="iw-thermo"
          tiers={SAMPLE_TIERS}
          cart={cart}
          fitHeight={small ? 330 : short ? 470 : 600}
          maxZoom={small ? 1.3 : short ? 1.75 : 2.2}
          backdrop="transparent"
          radius={0}
          title="The Pastel thermometer widget filling up as a sample cart grows from $20 to $160"
        />
      </div>
    </div>
  );
}

/* ---------- Try it: every widget, one cart ---------- */

const GENERAL = "general";
const FILTERS = [
  { id: "all", label: "All", count: APP_WIDGETS.length },
  ...APP_TAGS.map((t) => ({ id: t.id, label: t.label, count: APP_WIDGETS.filter((w) => w.tags.includes(t.id)).length })),
  { id: GENERAL, label: "Any store", count: APP_WIDGETS.filter((w) => w.tags.length === 0).length },
].filter((f) => f.count > 0);

export function WidgetTool() {
  const { chosen, choose, theme, setTheme, cart } = useChoice();
  const small = useMedia("(max-width: 760px)");
  const [filter, setFilter] = useState("all");
  const widget = getAppWidget(chosen) ?? APP_WIDGETS[0];
  const shown = APP_WIDGETS.filter((w) => filter === "all" || (filter === GENERAL ? w.tags.length === 0 : w.tags.includes(filter)));
  const tagNames = widget.tags.map((t) => APP_TAGS.find((x) => x.id === t)?.label).filter(Boolean);

  return (
    <div className="dw-tool">
      <div className="dw-stage">
        <div className="dw-stage-frame">
          <AppWidget
            widgetId={widget.id}
            tiers={SAMPLE_TIERS}
            cart={cart}
            theme={theme}
            fitHeight={small ? 230 : 400}
            maxZoom={small ? 1.05 : 1.9}
            backdrop={STAGE}
            radius={18}
            title={`Live preview of the ${widget.name} widget`}
          />
        </div>
        <div className="dw-stage-info">
          <h3 className="ts-title">{widget.name}</h3>
          <p>{tagNames.length ? tagNames.join(", ") : "For any store"}</p>
          {widget.themes.length > 1 && (
            <fieldset className="dw-themes">
              <legend>Widget theme</legend>
              {widget.themes.map((t, i) => {
                const on = theme ? theme === t.id : i === 0;
                return (
                  <label key={t.id} data-on={on}>
                    <input type="radio" name="dw-theme" checked={on} onChange={() => setTheme(t.id)} />
                    <span aria-hidden="true" style={{ background: t.swatch ?? "#fff" }} />
                    {t.label}
                  </label>
                );
              })}
            </fieldset>
          )}
          <CartSlider id="dw-cart-tool" />
        </div>
      </div>

      <div className="dw-browse">
        <div className="dw-filters" role="group" aria-label="Filter widgets by store category">
          {FILTERS.map((f) => (
            <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label}
            </button>
          ))}
        </div>
        <ul className="dw-grid">
          {shown.map((w) => (
            <li key={w.id} data-on={w.id === widget.id}>
              <AppWidget widgetId={w.id} tiers={SAMPLE_TIERS} cart={cart} fitHeight={small ? 170 : 210} backdrop={STAGE} radius={14} lazy />
              <button type="button" aria-pressed={w.id === widget.id} onClick={() => choose(w.id)}>
                <span>{w.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------- Evidence: what the cart gets ---------- */

export function CartMath() {
  const { cart } = useChoice();
  const p = progress(cart);
  return (
    <div className="dw-math">
      <CartSlider id="dw-cart-math" />
      <table>
        <caption>Sample tiers at a cart of {money(cart)}</caption>
        <thead>
          <tr>
            <th scope="col">Spend</th>
            <th scope="col">Discount</th>
            <th scope="col">At this cart</th>
          </tr>
        </thead>
        <tbody>
          {SAMPLE_TIERS.map((t) => {
            const on = cart >= t.minCartAmount;
            return (
              <tr key={t.minCartAmount} data-on={on} data-current={p.current === t}>
                <td>{money(t.minCartAmount)}</td>
                <td>{t.discountPercentage}% off</td>
                <td>{on ? (p.current === t ? "Applied" : "Passed") : `${money(t.minCartAmount - cart)} to go`}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <dl>
        <div>
          <dt>Cart</dt>
          <dd>{money(cart)}</dd>
        </div>
        <div>
          <dt>Discount, {p.percent}%</dt>
          <dd>−{money(p.saved)}</dd>
        </div>
        <div>
          <dt>Shopper pays</dt>
          <dd>{money(p.toPay)}</dd>
        </div>
      </dl>
    </div>
  );
}

/* ---------- Alternative: two colours of one widget ---------- */

export function ThemePair() {
  const { cart } = useChoice();
  const small = useMedia("(max-width: 760px)");
  const h = small ? 300 : 440;
  return (
    <>
      <figure className="work">
        <AppWidget widgetId="thermomeeter-default" theme="light" tiers={SAMPLE_TIERS} cart={cart} fitHeight={h} maxZoom={small ? 1.3 : 1.9} backdrop="#F4F1EA" radius={0} lazy title="Basic widget, White theme" />
        <figcaption>White, on a light store</figcaption>
      </figure>
      <figure className="other">
        <AppWidget widgetId="thermomeeter-default" theme="dark" tiers={SAMPLE_TIERS} cart={cart} fitHeight={h} maxZoom={small ? 1.3 : 1.9} backdrop="#17181F" radius={0} lazy title="Basic widget, Black theme" />
        <figcaption>Black, on a dark store</figcaption>
      </figure>
    </>
  );
}

/* ---------- Continue: the picked widget next to the install step ---------- */

export function ChosenName() {
  const { chosen } = useChoice();
  return <>{(getAppWidget(chosen) ?? APP_WIDGETS[0]).name}</>;
}

export function ChosenWidget() {
  const { chosen, theme, cart } = useChoice();
  const small = useMedia("(max-width: 760px)");
  const widget = getAppWidget(chosen) ?? APP_WIDGETS[0];
  return (
    <AppWidget
      widgetId={widget.id}
      theme={theme}
      tiers={SAMPLE_TIERS}
      cart={cart}
      fitHeight={small ? 300 : 420}
      maxZoom={small ? 1.4 : 2}
      backdrop="transparent"
      radius={0}
      lazy
      title={`The ${widget.name} widget`}
    />
  );
}

export function InstallButton({ children = "Add to Shopify" }: { children?: ReactNode }) {
  return (
    <a {...installProps} className="ts-button">
      {children}
    </a>
  );
}
