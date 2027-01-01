# Namieri — Prompt 3: Product Page & Cart

Oct 10, 2026 · @beka

**How to use:** paste everything below the line into your AI agent, together with the _Namieri — Website Brief_ doc. Run after Prompts 1 and 2 are merged, and give the agent access to the backend repository or its API documentation.

---

## Role and goal

You are a senior frontend engineer specialising in e-commerce UX. Build the **product page** and the **cart** for Namieri Greek yogurt, connected to the **existing backend**, which already powers the store at stenley.ge. The backend is finished; your job is the frontend and a clean API client. Do not change backend code.

Namieri sells one product. Two sizes are on sale now (150 g cup, 500 g tub) and a third size is **coming soon**.

## Step 0 — Backend discovery (do this first, then stop for review)

1. Find the API surface: OpenAPI/Swagger file, Postman collection, route definitions or controllers. Note the base URL, versioning, auth scheme, error format and pagination.
2. Write `docs/API_MAP.md` with, for each capability below, the exact endpoint, method, request and response shape, and an example. Mark anything missing as **MISSING**.
   - Product and variants (sizes): id, name, weight, price in GEL, stock or availability, images, and whether a variant can be flagged as not yet on sale.
   - Cart: server-side or client-side? Guest cart token or session? Add, update quantity, remove, get.
   - Delivery: zones or districts, fees, free-delivery threshold, minimum order, available days and slots.
   - Promotions or coupons, if any.
   - Anything checkout and auth will need later (list it, don't build it).
3. Write `docs/BLOCKERS.md` listing missing or unclear endpoints and the assumption you will use for each.
4. **Stop and show me `API_MAP.md` and `BLOCKERS.md` before writing UI.** Never invent an endpoint. If something is missing, put it behind an interface in `lib/api/` with a clearly labelled mock, so swapping it later touches one file.

## Data layer

- Typed API client in `lib/api/` (generated from OpenAPI if available), with fetch wrappers that normalise errors into `{ code, message, fieldErrors }` and map them to localized messages.
- Data fetching with TanStack Query (or the server-components pattern if the codebase already uses it): caching, retries for idempotent GETs only, optimistic cart updates with rollback.
- Prices, stock and delivery rules always come from the backend. `content/product.ts` supplies copy, images, fallback values and the `coming_soon` status. If the backend has no variant for the third size yet, show it from content only.

## Product page (`/product`)

- **Layout:**
  - Desktop: two columns, a sticky gallery on the left and buying details on the right.
  - Mobile: gallery swiper, then details, with a sticky bottom bar (size + price + "Add to cart").
- **Gallery:** cup renders on a plinth, lifestyle photos, nutrition-label image. Pinch-zoom on mobile, hover-zoom on desktop. When the size changes, the gallery switches to that size's images with a 300 ms crossfade.
- **Size selector:** `RadioCardGroup` (accessible radiogroup with arrow-key navigation).
  - Each available card shows weight, packaging line, price, price per 100 g, protein per pack and servings.
  - Preselect from `?size=` or default to 150 g.
  - Sold-out sizes are disabled with a "Sold out" label.
  - The coming-soon size appears as a disabled card with a "Coming soon" badge and no price. It is not selectable and is skipped by arrow keys. It is a different state from "Sold out".
- **Quantity:** `QuantityStepper`, minimum 1, maximum from backend stock or a configured cap.
- **Primary CTA:** "Add to cart" adds the item, opens the cart drawer, and fires `add_to_cart`.
- **Secondary CTA:** "Order on Wolt", an outline button that opens Wolt in a new tab and fires `click_wolt` with `source: product`.
- **Delivery note** under the CTAs, from backend data: "Delivery within Tbilisi · \[days/slots\] · free over X ₾". Show only the parts the backend provides; no invented promises.
- **Detail sections** (accordion on mobile, tabs on desktop): Nutrition (`NutritionTable` per 100 g and per 150 g serving), Ingredients, Storage and shelf life, Delivery, FAQ subset (include the cancellation question).
- **Value nudge:** on the 150 g view, a quiet line comparing price per 100 g with the 500 g tub. Show it only if the larger size really is cheaper per 100 g.
- **Reviews strip** from `content/testimonials.ts`, plus an Instagram link.
- **SEO:** `Product` structured data with one `Offer` per **available** size (GEL price, availability). Leave the coming-soon size out. Canonical URL and localized meta.

## Cart

- **Cart drawer** (right side on desktop, bottom sheet on mobile), opened from the header cart icon and after adding to cart. It contains:
  - Line items with thumbnail, size, unit price, quantity stepper, line total, and remove with a 5-second "Undo" toast.
  - Subtotal, delivery fee (from backend, or "calculated at checkout" if it depends on the address), and a free-delivery progress bar only if the backend has a threshold.
  - Minimum-order message if the backend has a minimum.
  - A "Delivery within Tbilisi only" notice.
  - Primary "Checkout" button, plus "Prefer Wolt? Order there" as a text link.
  - Empty state: a short line, the product image and a "Shop Greek yogurt" button.
- **Cart page (`/cart`):** the same content full-page, for direct links and no-JS fallback.
- **Header badge** shows the item count and updates optimistically.
- **Persistence:** use the backend cart if it exists (guest token stored as the backend expects). Otherwise use a versioned `localStorage` cart with a merge function ready for Phase 4 login.
- **Checkout** button links to `/checkout`, which in this phase shows a "Coming soon" placeholder, and fires `begin_checkout`.

## Edge cases to handle

- Price or stock changed since the item was added: refresh on drawer open, show a one-line notice, update totals.
- Size sold out while in the cart: mark the line, block checkout until the line is removed or reduced.
- API down: product page still renders from fallback content, with "Ordering is temporarily unavailable" and the Wolt button shown prominently.
- Network error on add: roll back the optimistic update and show an error toast.

## Analytics

Use GA4 ecommerce event names: `view_item`, `select_item` (size change), `add_to_cart`, `remove_from_cart`, `view_cart`, `begin_checkout`, `click_wolt`. Prices in GEL; `item_variant` = size id.

## Acceptance criteria

- [ ] `API_MAP.md` and `BLOCKERS.md` reviewed and approved before UI work
- [ ] Two sizes can be bought; the third shows as Coming soon and cannot be selected or added to the cart
- [ ] When the third size becomes available (backend variant + content status), it works with no code change
- [ ] Add, change quantity, remove and undo work in the drawer and on `/cart`; badge count is always correct
- [ ] Cart survives a page reload and a language switch
- [ ] All prices shown in the UI match the backend response exactly (spot-check in tests)
- [ ] Keyboard-only and screen-reader users can choose a size, set quantity and add to cart
- [ ] Unit tests for price formatting and cart reducer; Playwright e2e for add → change → remove → checkout click
- [ ] Lighthouse mobile ≥ 90 Performance and Accessibility on `/product`

## Out of scope

Sign-in, address entry, payment and order creation (Prompt 4).
