# Discount Widgets landing page

Next.js port of the "Landing page · live widget demo" artboard from the *Discount Widgets redesign* design canvas.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Layout

- `src/app/page.tsx` – the landing page (static sections, server-rendered).
- `src/components/landing/Demo.tsx` – the interactive "One cart, three widgets" section (niche tabs, cart slider, tier ladder).
- `src/components/landing/WidgetFrame.tsx` – renders an embedded widget at a given scale.
- `src/components/widgets/kit.ts` – the animation engine shared by every widget (cart loop, easing, tier bursts, confetti).
- `src/components/widgets/<Name>.tsx/.css` – the 24 widgets. Pass `cart` to drive one from outside; omit it and it auto-plays. `embed` hides the standalone stage and preview controls.
- `design-source/` – the original design files the port was made from (reference only, not used at runtime).

The design's placeholder stats, merchant quote and `[YOUR PRICE]` line are not rendered. Add them back to `src/app/page.tsx` once real figures, a real quote and a price exist; the header has no Pricing link until then.

## SEO setup

Set these environment variables in production:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public origin, e.g. `https://www.example.com`. Used for canonical URLs, the sitemap, Open Graph and JSON-LD. Falls back to Vercel's production URL, then `http://localhost:3000`. |
| `NEXT_PUBLIC_SHOPIFY_APP_URL` | Shopify App Store listing. When set, every "Add to Shopify" button links there and the JSON-LD includes it. |

What is in place:

- Per-page titles, descriptions, canonical URLs, Open Graph and Twitter cards (`src/app/layout.tsx`, each `page.tsx`).
- Generated 1200×630 social images per page (`opengraph-image.tsx`, shared design in `src/lib/og.tsx`).
- `sitemap.xml`, `robots.txt`, web manifest and SVG icon (`src/app/sitemap.ts`, `robots.ts`, `manifest.ts`, `icon.svg`).
- JSON-LD: Organization, WebSite, SoftwareApplication and FAQPage on the home page; BreadcrumbList and CollectionPage on category pages.
- Static landing pages for each store category at `/widgets/<slug>` plus an index at `/widgets`, all driven by `src/lib/catalog.ts` (copy, keywords, widgets per category, FAQ).
- Widgets pause their animation while off screen to keep the pages light.
