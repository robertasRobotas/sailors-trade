# Discount Widgets landing page

Next.js port of the "Landing page · live widget demo" artboard from the *Discount Widgets redesign* design canvas.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Layout

- `src/app/page.tsx` + `src/app/home.css` – the home page. It shows the Shopify app's real widgets.
- `src/components/home/HomeSections.tsx` – the interactive parts: hero, the widget gallery (chosen in `GALLERY` in `page.tsx`), cart sums, store sample.
- `src/components/app/` – runs the app's storefront widget code in a sandboxed frame with a fake cart (ported from the app's admin preview).
- `public/dw/` and `src/lib/app-widgets.json` – copied from `../discount-thermometer` by `npm run widgets:sync`. Run it again whenever the app's widgets change (set `DISCOUNT_APP_DIR` if the app lives elsewhere).
- `src/app/widgets/` – category pages. These still show the older design-canvas widgets in `src/components/widgets/`, which are not the ones the app ships.
- `design-source/` – the original design files (reference only, not used at runtime).

The home page has no stats or merchant quote, because no real figures exist yet. Prices are in `PLANS` (and `offers` in the structured data) in `src/app/page.tsx`; keep them equal to the plans in Shopify.

## SEO setup

Set these environment variables in production:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public origin, e.g. `https://www.example.com`. Used for canonical URLs, the sitemap, Open Graph and JSON-LD. Falls back to Vercel's production URL, then `http://localhost:3000`. |
| `NEXT_PUBLIC_SHOPIFY_APP_URL` | Shopify App Store listing. When set, every "Add to Shopify" button links there and the JSON-LD includes it. |

What is in place:

- Per-page titles, descriptions, canonical URLs, Open Graph and Twitter cards (`src/app/layout.tsx`, each `page.tsx`).
- Generated 1200×630 social images per page (`opengraph-image.tsx`, shared design in `src/lib/og.tsx`).
- `sitemap.xml`, `robots.txt`, web manifest and icons made from the app logo (`src/app/sitemap.ts`, `robots.ts`, `manifest.ts`, `icon.png`, `apple-icon.png`, `favicon.ico`).
- JSON-LD: Organization, WebSite, SoftwareApplication and FAQPage on the home page; BreadcrumbList and CollectionPage on category pages.
- Static landing pages for each store category at `/widgets/<slug>` plus an index at `/widgets`, all driven by `src/lib/catalog.ts` (copy, keywords, widgets per category, FAQ).
- Widgets pause their animation while off screen to keep the pages light.

## Admin panel

`/admin` is a small CRM for finding and writing to stores. Sign in with the value of `API_KEY`.

- **Customers**: paste store links; the name, picture, email, phone and social links are read from each site. Open a store to correct its details, write its message and track its status.
- **Generic message**: the text every store starts from, with details like `{{store}}` filled in.

Nothing is sent from here. "Open in email" opens your own mail program with the message ready.

| Variable | Purpose |
| --- | --- |
| `API_KEY` | The key for signing in. Without it nobody can. Changing it signs everyone out. |
| `MONGODB_URI` | Where customers are kept. Required in production. Without it, local development uses `data/crm.json`. |
| `MONGODB_DB_NAME` | Optional database name, `sailors_trade` by default. |

Code: `src/app/admin/`, `src/components/admin/`, `src/lib/crm/`.

`vercel.json` runs the server in Frankfurt (`fra1`), next to the database. If the database moves, change the region too.
