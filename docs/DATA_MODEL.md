# Supabase data model

The SQL source of truth is [`../supabase_schema.sql`](../supabase_schema.sql). `src/services/api.js` maps snake_case rows to the camelCase objects consumed by React.

## Categories

Required storefront fields:

- `slug`: unique URL identifier, for example your own Latin-character slug.
- `name_ar`: Arabic display name.
- `sort_order`: ascending display order.
- `is_active`: only active rows are publicly readable.

Optional: `name_en`, `tagline_ar`, `description_ar`, and `image_url`.

## Products

`name_ar`, `slug`, and `price` are the primary content fields. Set `stock` above zero to allow purchase, or supply variants with their own stock values. `category_id` should reference a category UUID.

Optional content:

- Arabic/English names, short and full descriptions, and usage instructions.
- `scent_notes`: text array displayed as tags.
- `ingredients`: text array displayed as a list.
- `image_url`: primary image URL; `gallery`: text array of additional URLs.
- `rating` (0–5), `reviews_count`, `sku`.
- `is_bestseller`, `is_new`, `is_featured`, `is_active`.

### Variant JSON

Variants are stored in the `products.variants` JSONB array. IDs must be unique within a product. A variant uses this shape:

```json
[
  {
    "id": "size-50",
    "label": "٥٠ مل",
    "price": 185,
    "compareAtPrice": 210,
    "stock": 12
  }
]
```

`price` is required for a meaningful variant. `compareAtPrice` may be `null`; `stock` defaults to 99 when omitted. If no variants exist, the product-level `price`, `compare_at_price`, and `stock` are used. Variant IDs are strings in the cart and order records.

## Orders

The browser writes customer contact/address data, a JSONB snapshot of cart items, chosen shipping/payment methods, totals, and a pending status. RLS permits guest inserts but does not expose guest order reads. Confirmation data is retained locally on the same device.

For real payments or high-integrity inventory handling, move price, promo, stock, and total calculation to a trusted database function or server endpoint.

## Cart items

Authenticated remote carts use `(user_id, product_id, variant_id)` as a unique line. The current UI persists guest carts locally; `getRemoteCart` and `saveRemoteCart` are available when authentication is introduced.

## Newsletter

Only `email` is required from the UI. `source` defaults to `website`; a unique constraint prevents duplicate subscriptions.
