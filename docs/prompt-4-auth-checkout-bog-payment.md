# Namieri — Prompt 4: Auth, Checkout & BOG Payment

Oct 10, 2026 · @beka

**How to use:** paste everything below the line into your AI agent, together with the _Namieri — Website Brief_ doc. Run after Prompts 1–3 are merged, and give the agent backend access and BOG test-environment credentials.

---

## Role and goal

You are a senior frontend engineer who has shipped high-converting checkouts. Build sign-in (phone, email, Google), checkout, the Bank of Georgia (BOG) payment hand-off, order confirmation and a small account area for Namieri. The backend, including the BOG payment integration, already exists. Use it; do not re-implement payment logic, and never touch card data in the frontend.

Namieri delivers **within Tbilisi only**, either itself or via Wolt. The product is fresh, perishable dairy, so delivery timing matters. Returns and refunds are **not** handled on the site: customers who want to cancel or change an order contact Namieri directly by phone or email.

## Step 0 — Backend discovery (then stop for review)

Extend `docs/API_MAP.md` with exact endpoints and shapes for:

1. **Auth:**
   - Phone OTP request and verify (code length, expiry, resend cooldown, rate limits).
   - Email: OTP, magic link or password.
   - Google: OAuth redirect flow or ID-token exchange.
   - Session model: httpOnly cookie or bearer token; refresh; logout.
   - Guest-cart-to-account merge.
2. **Customer:** profile and saved addresses (CRUD).
3. **Delivery:** Tbilisi zone or district validation, fee calculation, available dates and time slots, minimum order.
4. **Orders:** create order from cart (idempotency key?), get order by id, list my orders, statuses and their meanings.
5. **Payment:** initialise BOG payment for an order, which returns a redirect URL. Also capture:
   - The return/success/fail URLs the backend sends BOG.
   - How the frontend learns the final status (status endpoint; the backend receives BOG's callback).
   - Whether Apple Pay, Google Pay or saved cards are enabled, and whether cash on delivery exists.
6. Legal consent fields the order endpoint expects, if any.

Update `docs/BLOCKERS.md`. **Stop and show me both files before building.** Never invent endpoints. Use labelled mocks behind `lib/api/` interfaces for anything missing.

## UX principles (non-negotiable)

- **No sign-in wall before the cart.** Browsing and the cart are open to everyone. Sign-in happens as the first step of checkout, inline, and the cart is never lost.
- **Phone first.** Couriers need a phone number anyway, so "Continue with phone" is the primary option. Google and email are secondary buttons.
- **Ask once.** A verified phone pre-fills the contact step; saved addresses pre-fill delivery. Never ask for the same data twice.
- **One page, clear steps.** Use a single `/checkout` page with collapsible steps (completed steps show a summary and "Edit"), not separate pages. On mobile, keep the order total and "Pay" button in a sticky footer.
- **Errors are specific and recoverable,** in the user's language, next to the field, and never clear what the user typed.

## Sign-in (`/login` and inline at checkout step 1)

- **Phone:**
  - `PhoneInput` with +995 fixed and validation for a 9-digit mobile starting with 5.
  - "Send code", then the OTP field (`autocomplete="one-time-code"`, numeric keyboard, paste support, auto-submit when complete).
  - Resend countdown from the backend's cooldown. Clear messages for wrong code, expired code and too many attempts.
- **Google:** official button per Google branding guidelines. Before redirecting, persist cart and checkout progress, then return to `/checkout` at the same step.
- **Email:** implement whichever method the backend supports. Prefer a 6-digit code over a password if both exist, so the UI matches the phone flow.
- After sign-in: merge the guest cart into the account cart (backend merge if it exists, otherwise the Prompt 3 merge function) and show a toast if quantities changed.
- `/login?next=` redirects back after success. Signed-in users visiting `/login` go to `/account`.

## Checkout steps (`/checkout`)

1. **Contact:** name, phone (verified, locked with "Change"), email (optional, for the receipt).
2. **Delivery address (Tbilisi only):**
   - Saved-address picker or new address with these fields: district (select from backend zones), street, building, entrance, floor, apartment, intercom code, courier note.
   - Optional map pin if the backend stores coordinates.
   - Validate the zone with the backend. If it is outside Tbilisi, block with: "We currently deliver only within Tbilisi", plus Wolt and Contact links.
   - "Save this address" checkbox for signed-in users.
3. **Delivery time:** date and slot chips from the backend (disable full slots). Add a note that the product is fresh and someone should be available to receive it. Show "delivered chilled" only if Namieri confirms it `[CONFIRM]`.
4. **Payment:**
   - Default: "Pay by card (Bank of Georgia)", with Apple Pay / Google Pay and cash on delivery only if the backend enables them.
   - Show BOG and card-scheme logos and one line: "You'll be taken to Bank of Georgia's secure page."
5. **Review:**
   - Show items (editable link back to the cart), subtotal, delivery fee, discount if any, and total in GEL.
   - Terms/privacy consent checkbox if the backend or BOG requires it, linking to `/terms` and `/privacy`.
   - One quiet line: "Fresh dairy can't be returned. To cancel or change an order, call +995 574 07 77 79."
   - Primary button: "Pay {total} ₾" (e.g. "Pay 17.50 ₾"), always showing the live total.

**On "Pay":**

1. Disable the button and show a spinner.
2. Create the order with an idempotency key if supported.
3. Initialise the BOG payment.
4. Redirect to the BOG URL.

Double-clicks, refreshes and the back button must never create a second order. Reuse the pending order if one exists for this cart.

## Payment return (`/checkout/result`)

- Never trust query parameters alone. Read the order id, then poll the backend order or payment status every 2 s for up to 30 s.
- **Paid:** clear the cart, fire `purchase` once (deduplicate by order id), and go to `/order/:id`.
- **Pending:** "We're confirming your payment" with continued polling; after the timeout, say you'll get an SMS or email when confirmed and link to the order page.
- **Failed or cancelled:** say so plainly, keep the cart intact, and offer "Try again" (re-initialise payment for the same order) and "Order on Wolt instead".

## Order confirmation and account

- **`/order/:id`:** order number, status timeline (placed → paid → preparing → out for delivery → delivered, using backend status names), items, total, address and delivery slot. Add a "Need to cancel or change this order?" line with the phone (+995 574 07 77 79) and email (namieri.ge@gmail.com). There is no cancel or refund button. Only the order owner can view the page.
- **`/account`:** profile (name, phone, email; linked sign-in methods), saved addresses (add, edit, delete, set default), and `/account/orders` (list with status and total, plus a "Reorder" button that adds the same items to the cart). Logout.

## Security and reliability

- Prefer the backend's httpOnly cookie session; never store tokens in `localStorage` if the backend supports cookies. Follow its CSRF scheme.
- Card details are entered only on BOG's page, which keeps the site out of card-data (PCI) scope.
- Protect `/account` and `/order/:id` routes server-side. Return 404, not 403, for other people's orders.
- Log payment-flow errors to the monitoring tool with the order id and no personal data.

## Analytics

Use these events: `login` (method), `begin_checkout`, `add_shipping_info`, `add_payment_info`, `purchase` (transaction\_id = order id, GEL, items with `item_variant`), `payment_failed`, `delivery_zone_rejected`.

## Acceptance criteria

- [ ] `API_MAP.md` and `BLOCKERS.md` updated and approved before UI work
- [ ] Guest → phone OTP → address → slot → BOG test payment → confirmation works end to end in both languages
- [ ] Google sign-in mid-checkout returns to the same step with the cart intact
- [ ] Outside-Tbilisi addresses are blocked with the Wolt alternative shown
- [ ] Failed and cancelled BOG payments return to a recoverable state with the cart intact; retry works
- [ ] Refresh, back button or double-click never creates duplicate orders (covered by e2e test)
- [ ] `purchase` fires exactly once per paid order
- [ ] Reorder from order history refills the cart correctly
- [ ] No refund or return flow anywhere; cancellation is by contacting Namieri
- [ ] Playwright e2e covers: happy path, wrong OTP, expired OTP, payment failure, zone rejection, Google redirect
- [ ] All checkout screens meet WCAG 2.2 AA and work at 360 px width

## Out of scope

Backend changes, BOG merchant configuration, refunds, and writing legal texts (the `/terms` and `/privacy` shells exist from Prompt 2).
