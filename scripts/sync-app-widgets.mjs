// Copies the Shopify app's storefront widget code and catalog into this site,
// so the landing page shows exactly the widgets the app ships.
// Run `npm run widgets:sync` after the app's widgets change.
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const app = process.env.DISCOUNT_APP_DIR || join(here, "../../discount-thermometer");
const assets = join(app, "extensions/discount-widget/assets");
const out = join(here, "../public/dw");

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const files = readdirSync(assets).filter((f) => /\.(js|css)$/.test(f));
for (const f of files) cpSync(join(assets, f), join(out, f));

const catalog = JSON.parse(readFileSync(join(app, "widgets/catalog.json"), "utf8"));
const widgets = catalog.widgets
  .filter((w) => !w.hidden)
  .map((w) => ({
    id: w.id,
    name: w.name,
    renderer: w.renderer,
    css: files.includes(`dw-r-${w.renderer}.css`),
    tags: w.tags ?? [],
    free: w.isPremium === false,
    keepBackground: !!w.keepBackground,
    themes: (w.themes ?? []).map((t) => ({ id: t.id, label: t.label, swatch: t.swatch ?? null, renderer: t.renderer ?? null })),
  }));

writeFileSync(
  join(here, "../src/lib/app-widgets.json"),
  JSON.stringify({ defaultId: catalog.defaultId, tags: catalog.tags, widgets }, null, 2) + "\n",
);
console.log(`Synced ${files.length} files and ${widgets.length} widgets from ${app}`);
