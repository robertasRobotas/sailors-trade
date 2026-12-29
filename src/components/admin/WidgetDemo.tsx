"use client";

import { useState } from "react";
import WidgetPreview from "@/components/app/AppWidget";
import { SAMPLE_TIERS, type AppWidget } from "@/lib/appWidgets";
import { buildDemoScript, demoSteps } from "./demoScript";

type Row = { amount: string; percent: string; shipping: boolean };

const toRows = () => SAMPLE_TIERS.map((t) => ({ amount: String(t.minCartAmount), percent: String(t.discountPercentage), shipping: false }));

export function WidgetDemo({ widget }: { widget: AppWidget }) {
  const [rows, setRows] = useState<Row[]>(toRows);
  const [theme, setTheme] = useState("");
  const [side, setSide] = useState<"left" | "right">("left");
  const [noBg, setNoBg] = useState(false);
  const [softEdges, setSoftEdges] = useState(false);
  const [auto, setAuto] = useState(false);
  const [toast, setToast] = useState(true);
  const [record, setRecord] = useState(true);
  const [note, setNote] = useState("");

  const tiers = rows
    .map((r) => ({ minCartAmount: Number(r.amount), discountPercentage: r.shipping ? 0 : Number(r.percent), freeShipping: r.shipping }))
    .filter((t) => t.minCartAmount > 0 && (t.discountPercentage > 0 || t.freeShipping) && t.discountPercentage >= 0 && t.discountPercentage <= 100)
    .sort((a, b) => a.minCartAmount - b.minCartAmount);
  const problem =
    tiers.length < rows.length
      ? "Every tier needs an amount above 0, and a discount from 1 to 100 or free shipping."
      : new Set(tiers.map((t) => t.minCartAmount)).size < tiers.length
        ? "Two tiers have the same cart amount."
        : "";

  const change = (work: () => void) => {
    work();
    setNote("");
  };
  const edit = (i: number, patch: Partial<Row>) => change(() => setRows(rows.map((r, n) => (n === i ? { ...r, ...patch } : r))));
  // Free shipping is given once, so ticking it on one tier moves it there. It takes the place of that tier's discount.
  const setShipping = (i: number, on: boolean) => change(() => setRows(rows.map((r, n) => ({ ...r, shipping: on && n === i }))));

  const copy = async () => {
    let text: string;
    try {
      text = await buildDemoScript(widget, { tiers, theme, side, noBg, softEdges, auto, toast, record });
    } catch {
      setNote("The script could not be made. Reload this page and try again.");
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      setNote("Script copied. Paste it into the store's console.");
    } catch {
      setNote("Copying was blocked by the browser. Click the button again.");
    }
  };

  return (
    <div className="ad-columns ad-even">
      <section className="ad-card ad-stack">
        <h2>Preview</h2>
        <WidgetPreview
          widgetId={widget.id}
          tiers={tiers.length ? tiers : SAMPLE_TIERS}
          cart={0}
          cycle={[0, ...demoSteps(tiers.length ? tiers : SAMPLE_TIERS)]}
          theme={theme}
          noBg={noBg}
          softEdges={softEdges}
          fitHeight={420}
          title={`${widget.name} preview`}
        />
      </section>

      <div className="ad-stack">
        <section className="ad-card ad-stack">
          <h2>Demo script</h2>
          <fieldset className="ad-tiers">
            <legend>Discount tiers, in the store&apos;s currency</legend>
            {rows.map((r, i) => (
              <div key={i} className="ad-tier">
                <input type="number" min="1" step="any" aria-label={`Tier ${i + 1} cart amount`} value={r.amount} onChange={(e) => edit(i, { amount: e.target.value })} />
                <span>in cart gives</span>
                <input type="number" min="1" max="100" step="any" aria-label={`Tier ${i + 1} discount percent`} disabled={r.shipping} value={r.shipping ? "" : r.percent} onChange={(e) => edit(i, { percent: e.target.value })} />
                <span>% off</span>
                <label>
                  <input type="checkbox" aria-label={`Tier ${i + 1} free shipping`} checked={r.shipping} onChange={(e) => setShipping(i, e.target.checked)} />
                  Free shipping
                </label>
                <button type="button" className="ad-btn" aria-label={`Remove tier ${i + 1}`} disabled={rows.length === 1} onClick={() => change(() => setRows(rows.filter((_, n) => n !== i)))}>
                  Remove
                </button>
              </div>
            ))}
            {rows.length < 10 && (
              <button
                type="button"
                className="ad-btn"
                onClick={() => {
                  const last = tiers.at(-1);
                  const top = Math.max(0, ...tiers.map((t) => t.discountPercentage));
                  change(() => setRows([...rows, { amount: String((last?.minCartAmount ?? 0) + 50), percent: String(Math.min(100, top + 5)), shipping: false }]));
                }}
              >
                Add tier
              </button>
            )}
          </fieldset>
          <div className="ad-row">
            <label className="ad-field">
              <span>The cart fills up</span>
              <select value={auto ? "auto" : "click"} onChange={(e) => change(() => setAuto(e.target.value === "auto"))}>
                <option value="click">When I click “Add to cart”</option>
                <option value="auto">By itself</option>
              </select>
            </label>
            {widget.themes.length > 0 && (
              <label className="ad-field">
                <span>Look</span>
                <select value={theme} onChange={(e) => change(() => setTheme(e.target.value))}>
                  <option value="">Original</option>
                  {widget.themes.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <label className="ad-field">
              <span>Side of the screen</span>
              <select value={side} onChange={(e) => change(() => setSide(e.target.value as "left" | "right"))}>
                <option value="left">Left</option>
                <option value="right">Right</option>
              </select>
            </label>
          </div>
          <div className="ad-checks">
            <label>
              <input type="checkbox" checked={record} onChange={(e) => change(() => setRecord(e.target.checked))} />
              Record a video and download it
            </label>
            {auto && (
              <label>
                <input type="checkbox" checked={toast} onChange={(e) => change(() => setToast(e.target.checked))} />
                Show an “Added to cart” message at each step
              </label>
            )}
            {!widget.keepBackground && (
              <label>
                <input type="checkbox" checked={!noBg} onChange={(e) => change(() => setNoBg(!e.target.checked))} />
                Background enabled
              </label>
            )}
            {(!noBg || widget.keepBackground) && (
              <label>
                <input type="checkbox" checked={softEdges} onChange={(e) => change(() => setSoftEdges(e.target.checked))} />
                Soft edges
              </label>
            )}
          </div>
          {problem && <p className="ad-warn">{problem}</p>}
          <div className="ad-row">
            <button className="ad-btn ad-primary" disabled={!!problem} onClick={copy}>
              Copy script
            </button>
            <span role="status" className="ad-muted">
              {note}
            </span>
          </div>
        </section>

        <section className="ad-card ad-stack">
          <h2>How to use it</h2>
          <ol className="ad-steps">
            <li>Open the store in Chrome, on a product page, and close any cookie banner or pop-up.</li>
            <li>Open the console: Cmd + Option + J on a Mac, Ctrl + Shift + J on Windows.</li>
            <li>Paste the script and press Enter. The first time, Chrome asks you to type “allow pasting”.</li>
            {record && <li>Choose to share this tab.</li>}
            {!auto && <li>Click the store&apos;s “Add to cart”. The widget goes up by the price of what you add.</li>}
            {record && <li>{auto ? "The video downloads when the demo ends." : "Click “Stop sharing” in Chrome when you are done. The video downloads."}</li>}
          </ol>
          <p className="ad-muted">
            {auto
              ? "The cart fills up tier by tier, then the widget closes and opens again. Nothing is added to the store's real cart."
              : "The widget starts at 0, even if the cart already has something in it. Products you add do go into your own cart on that store. Stay on the page: opening another one ends the demo."}{" "}
            Only you see the widget. You can also edit the tiers in the first lines of the script. Reload the page to remove it.
          </p>
        </section>
      </div>
    </div>
  );
}
