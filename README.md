# مسك و عنبر — Arabic RTL storefront

A responsive React storefront for perfumes, handmade soap, and natural body care. The interface is Arabic/RTL and uses Vite, Tailwind CSS, React Router, Lucide React, and Supabase.

**No mock products or image assets are included.** Catalog rows, variants, and optional image URLs come from your Supabase tables.

## Run locally

```bash
npm install
cp .env.example .env.local   # Windows: copy .env.example .env.local
npm run dev
```

The storefront works without environment variables, but catalog reads are empty and order/newsletter writes require a configured backend.

## Connect Supabase

1. Create a Supabase project.
2. Open the SQL editor and run [`supabase_schema.sql`](./supabase_schema.sql).
3. Copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from the project API settings.
4. Add categories first, then products. Keep `is_active = true` for rows that should appear publicly.
5. Restart the Vite dev server after changing environment variables.

See [`docs/DATA_MODEL.md`](./docs/DATA_MODEL.md) for accepted product and variant fields.

## Included flows

- Supabase categories, product listing, search, category filters, and sorting
- Product details, optional galleries, variants, stock, related products
- Persisted local cart and wishlist
- Accessible search dialog and cart drawer
- Validated checkout with shipping/payment options and promo codes
- Order confirmation and newsletter subscription
- Responsive loading, error, and empty states
- Authenticated remote-cart service methods and RLS policies

## Production notes

- Use only the anon/publishable key in Vite. Never expose `service_role`.
- Catalog administration is intended for the Supabase dashboard or a trusted server.
- Client-submitted prices and totals must not be trusted for a production payment flow. Before accepting real payments, replace direct order insertion with a server function/RPC that reloads current prices and stock, validates promotion rules, calculates totals server-side, and writes the order transactionally.
- The included payment options are cash on delivery and bank transfer; no card processor is connected.
- Product image URLs may point to Supabase Storage or another trusted HTTPS host. Empty URLs render a neutral brand placeholder.

## Deployment

The production site is available at [meskwanbar.vercel.app](https://meskwanbar.vercel.app).

Vercel is connected to the GitHub repository. Every push to `main` automatically installs dependencies with `npm ci`, builds the assets with `npm run build`, and publishes the `dist` directory to production. Other branches and pull requests create preview deployments. No separate GitHub Actions workflow is required.

## Commands

```bash
npm run dev
npm run build
npm run preview
```
