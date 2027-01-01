# Namieri — Website Brief

Oct 9, 2026 · @beka

## How to use this doc

This doc is the shared brief: brand analysis, palette, features and sitemap. The four agent prompts are separate docs. Paste one at a time into your AI coding agent, in order, together with this brief.

| Phase | Prompt doc                                        | Ships                                                                                             |
| ----- | ------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 1     | [Prompt 1](prompt-1-foundation-design-system.md)  | Project setup, ka/en routing, design tokens, fonts, core components, `/styleguide` page           |
| 2     | [Prompt 2](prompt-2-landing-information-pages.md) | Home (premium landing), About, Where to buy, Contact + B2B form, FAQ, terms and privacy shells    |
| 3     | [Prompt 3](prompt-3-product-page-cart.md)         | Product page with size selector (third size as Coming soon), cart, Wolt alternative               |
| 4     | [Prompt 4](prompt-4-auth-checkout-bog-payment.md) | Phone / email / Google sign-in, checkout, BOG payment hand-off, order confirmation, order history |

Rules for running them:

1. Give the agent **this brief plus one prompt doc**. Each prompt assumes the brief is in context.
2. Finish and review a phase before starting the next. Each prompt ends with acceptance criteria; check them yourself on a phone and a laptop.
3. Prompts 3 and 4 start with a backend-discovery step. The agent must map your existing API before writing UI and must not invent endpoints.
4. Anything marked **\[CONFIRM\]** is a fact I could not verify. Resolve it before launch (see _Inconsistencies_ and _Open questions_).
5. Every doc exports to Markdown, so you can also drop each prompt into the repo as a `.md` file for the agent.

## Brand analysis

Namieri (ნამიერი) is a Tbilisi-made, two-ingredient, high-protein Greek yogurt. The website should sell it as **the honest premium choice**: simple, pure and trustworthy, not as a fitness supplement or a discount dairy product.

### Product facts (from your info sheet and labels)

| Item                 | Value                                                                                                                  |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Ingredients          | Milk + live cultures (YO-MIX® GREEK 01, YO-MIX® S32, HOLDBAC® YM-C). No additives, no preservatives, no vegetable fats |
| Per 100 g            | 64 kcal / 268 kJ · protein 12 g · carbs 4.0 g (sugars 4.0 g) · fat 0 g (saturated 0 g) · salt 0.12 g                   |
| Per 150 g serving    | 18 g protein                                                                                                           |
| Storage              | +2…+6 °C · 28 days unopened · 5 days after opening                                                                     |
| Sizes & retail price | 150 g cup — 4.50 ₾ · 500 g resealable tub — 13 ₾ · third size **coming soon (details when it launches)**               |
| Producer             | შპს ნამიერი / Namieri LLC, ID 422781181, Niko Buri St 25, Tbilisi 0159 · HACCP in place                                |
| Sales channels       | Wolt (venue "Namieri Saburtalo"), Instagram/Facebook DMs, retail partners (B2B)                                        |

### Positioning and audiences

Your B2B deck names three customer groups and three brand values. The website should use the same ones.

| Audience                         | What they want                          | Message that lands                                      |
| -------------------------------- | --------------------------------------- | ------------------------------------------------------- |
| Active / sport                   | Protein for recovery and energy         | 18 g protein in one 150 g cup, nothing else added       |
| Healthy eaters, weight-conscious | Low calorie, clean label                | 64 kcal, 0% fat, two ingredients                        |
| Families                         | Natural dairy for everyone at the table | Georgian milk, every batch tested, the 500 g family tub |

Brand values: **quality (ხარისხი), purity (სისუფთავე), trust (სანდოობა)**. Founder story: _we were Greek-yogurt eaters ourselves and couldn't find one that met our standards, so we made it._ That story is the emotional core of the About page and one landing section.

### What Instagram tells us (@namieri.ge · 65 posts · 2,380 followers)

- **Best-performing look:** warm, natural-light lifestyle shots: breakfast tables, honey, walnuts, berries, linen. They feel premium and should set the photo style for the website.
- **Recipe series (ნამიერის რეცეპტი):** a strong, ownable content format. It is worth a recipes section on the site (see sitemap, optional).
- **Origin cues:** a village/mountain landscape post supports the "Georgian milk from partner farmers" story.
- **UGC and influencer reels:** real faces and reviews ("Tags and Reviews" highlight). Use as curated testimonials, with permission.
- **Promo graphics:** loud Georgian display type, price slashes (21 → 15.50 ₾), Wolt announcements. They are fine for social, but they would cheapen a premium site. Keep promotions to a slim announcement bar.

### Strengths to lead with

1. A genuinely short ingredient list: milk and cultures. Few competitors can say this.
2. Strong, easy numbers: 18 g, 0%, 64 kcal, 2 ingredients.
3. Local and verifiable: made in Tbilisi, HACCP, National Food Agency recognition, partner farmers.
4. Distinctive new packaging: navy, gold Greek meander and a white yogurt wave. This is the most premium asset you have.

### Gaps and risks

- **Two visual identities in market.** Instagram shows the current black/cream glass jar; the info sheet and labels show the new navy/gold cups. The site should lead with the new identity and keep Instagram's warm photography style.
- **No real photos of the new cups yet** (7–10 weeks away). Phase 2 must launch on the 3D renders and be built so that swapping in photos and a hero video is a content change, not a code change.
- **Health wording.** Use factual nutrition claims ("high protein", "fat-free", "no added sugar", "made with live cultures"). Avoid "probiotic", "boosts immunity" or any disease claim. Georgia is aligning with EU food-labelling rules, where those claims need approval. **\[CONFIRM with your food-safety adviser\]**

## Inconsistencies to resolve before launch

Five facts disagreed across your files; the sizes question is now settled. The prompts tell the agent to load these from content files, so fixing one later is a text edit.

| #   | Topic              | What the sources say                                                                                                          | Why it matters                                                      | Placeholder used in prompts                                               |
| --- | ------------------ | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| 1   | Number of sizes    | Settled: 150 g and 500 g on sale now; a third size is coming soon                                                             | The size selector and pricing UI                                    | Third size shown as a "Coming soon" card; goes live with a content change |
| 2   | Milk wording       | Info sheet: "raw milk" (ნედლი რძე). Pitch deck: "pasteurized milk". Label: "milk"                                             | "Raw milk" on a yogurt site worries customers and may be inaccurate | "Fresh Georgian milk" until confirmed                                     |
| 3   | Recognition code   | Info sheet and deck: GE 01.10.51.0.3050. Label: N 09/8527                                                                     | The legal footer must be correct                                    | GE 01.10.51.0.3050 **\[CONFIRM\]**                                        |
| 4   | Final label design | Two navy label variants: (A) white script logo with gold "GREEK", (B) light-blue gradient logo with yogurt wave at the bottom | Hero renders and the accent colour                                  | Variant A as primary; glacier blue kept as a minor accent                 |
| 5   | Prices             | Retail (info sheet): 4.50 ₾ / 13 ₾. B2B deck: wholesale prices (left out here because this repository is public)              | Wholesale prices must never appear on the public site               | Retail prices from the backend                                            |

## Colour palette

The palette is taken from the new label: midnight navy carries the brand, yogurt cream gives calm light sections, and gold is used sparingly as the premium signal. Treat the hex values as working values. When the designer (Irakli Kosashvili) sends the official codes, update the tokens and keep the role names.

| Token                      | Hex       | Role                                                                        | Contrast (WCAG)                         |
| -------------------------- | --------- | --------------------------------------------------------------------------- | --------------------------------------- |
| `navy-900` Midnight Navy   | `#0B1B36` | Primary brand background, hero, header on dark pages                        | White text 17:1                         |
| `navy-950` Deep Ink        | `#060F22` | Footer, darkest sections, video overlay                                     | White text \~19:1                       |
| `gold-500` Aegean Gold     | `#C8A35A` | Meander borders, hairlines, primary button fill, key numbers on navy        | On navy 7.1:1 · navy text on gold 7.1:1 |
| `gold-300` Pale Gold       | `#E3C887` | Hover state, small highlights on navy                                       | On navy 10.5:1                          |
| `gold-700` Deep Gold       | `#7A5C22` | Gold-coloured text on light backgrounds (eyebrows, prices)                  | On cream 5.6:1                          |
| `cream-50` Yogurt Cream    | `#F6F2EA` | Light section background, cards on navy                                     | Ink text 14.7:1                         |
| `white` Pure White         | `#FFFFFF` | Yogurt highlights, text on navy, input fields                               | —                                       |
| `ink-900` Ink              | `#13203A` | Body text and headings on light backgrounds                                 | On cream 14.7:1                         |
| `stone-600` Stone          | `#5C606B` | Secondary text on light backgrounds                                         | On cream 5.6:1                          |
| `glacier-300` Glacier Blue | `#8CCFE3` | From label variant B: focus rings and links on navy only, never large fills | On navy 9.9:1                           |
| `success`                  | `#276B4E` | Confirmations, "in stock"                                                   | On cream 5.7:1                          |
| `error`                    | `#B3412F` | Form errors, payment failure                                                | On cream 5.0:1                          |

Usage rules:

- **Proportion:** about 60% navy, 30% cream/white, 8% gold, 2% glacier blue. Gold should feel rare.
- **Never** put gold text on cream or white (2.1:1, unreadable); use `gold-700` instead.
- Primary CTA: gold fill with navy text. Secondary CTA: transparent with a 1 px gold border and white text on navy (ink text and an ink border on cream).
- Do not reuse the pitch deck's bright royal blue, yellow numbers or pink glow. They work for a sales deck but read as mass-market on the website.
- Signature motifs: the **gold Greek meander** as a thin border or divider, and the **white yogurt wave** as a section transition between navy and cream.

## Typography, imagery and motion

Premium here means restraint: big calm type, lots of space, slow precise motion, and real food photography. It does not mean effects on every scroll.

### Typography

| Use                     | Georgian                          | Latin (English)              | Notes                                                            |
| ----------------------- | --------------------------------- | ---------------------------- | ---------------------------------------------------------------- |
| Logo                    | Designer's SVG wordmark           | Designer's SVG wordmark      | Never re-typeset the script logo in a font                       |
| Display headings        | Noto Serif Georgian (600)         | Cormorant Garamond (500–600) | Both free (OFL). Large sizes only (≥ 32 px)                      |
| Body, UI, forms         | FiraGO (400/500)                  | FiraGO (400/500)             | One family covers both scripts with matching metrics; free (OFL) |
| Eyebrow labels, numbers | FiraGO 500, letter-spacing 0.08em | Same                         | Numbers in tabular figures                                       |

- These are placeholders until the designer confirms the brand fonts; keep them as CSS variables.
- **Georgian caps gotcha:** `text-transform: uppercase` turns Georgian into Mtavruli capitals (Unicode 11+). If the font lacks Mtavruli glyphs you get empty boxes. Either check the font covers U+1C90–U+1CBF or don't uppercase Georgian.
- Georgian words are long. Design headings to wrap gracefully, test every heading in Georgian first, and avoid fixed-width buttons.

### Imagery

- **Now (before the new cups arrive):** use the 3D renders of the 150 g cup and 500 g tub from the label file, cut out on transparent backgrounds, plus Instagram-style lifestyle shots that don't show old packaging (yogurt in bowls, spoons, honey, walnuts, berries).
- **Photo style:** warm natural light, linen and stone surfaces, macro texture of thick yogurt. Grade photos slightly cool in the shadows so they sit on navy.
- **Illustration:** fine line-art Greek columns and pedestals, like the pitch deck sketches, in gold or white at low opacity. Use them as product plinths and section decoration.
- **Later shoot list (when cups arrive):** spoon pulling through thick yogurt (macro, slow-motion), cup on a stone plinth, breakfast table top-down, a farm/milk origin shot, a 500 g tub at a family table.

### Motion

| Element           | Behaviour                                                                                                                   | Why                                                           |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| Hero              | Product render floats with a slow parallax; the yogurt wave at the bottom drifts gently (SVG). Video loop replaces it later | Signals premium in the first second without a heavy video yet |
| Section reveals   | Fade + 16 px rise, 600 ms, ease-out, once per element                                                                       | Calm, not bouncy                                              |
| Number counters   | 18 g / 0% / 64 kcal / 2 count up once when in view                                                                          | Makes the key facts memorable                                 |
| "Two ingredients" | Milk drop + culture icon merge into the cup as you scroll (pinned section, ≤ 1.5 screens)                                   | Turns the main claim into a moment                            |
| Size selector     | Cup scales between sizes with a 300 ms transition                                                                           | Shows the size difference physically                          |
| Reduced motion    | `prefers-reduced-motion`: all animations off, video shows its poster                                                        | Accessibility, battery                                        |

Video specs (Phase 2 slot, filled later): 6–10 s silent loop, MP4 H.264 + WebM, ≤ 2.5 MB, 1080p desktop / 720p mobile, poster image, `muted playsinline`, paused when off-screen or when Save-Data is on.

## Sitemap and features

The site has 14 page groups (16 routes) across the four phases. All routes live under `/ka/` (default) and `/en/`. It merges the five pages in your info sheet with the ordering flow you asked for.

| Route                         | Page                      | Phase      | Key features                                                                                                                  |
| ----------------------------- | ------------------------- | ---------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `/`                           | Home (landing)            | 2          | Premium scroll story, size cards, Wolt + order CTAs, recipes teaser, reviews, FAQ                                             |
| `/about`                      | About us (ჩვენ შესახებ)   | 2          | Founder story, values, sourcing and batch testing, HACCP and recognition                                                      |
| `/where-to-buy`               | Where to buy (სად ვიყიდო) | 2          | Wolt button, Instagram/Facebook order buttons, store-list template (empty for now)                                            |
| `/contact`                    | Contact                   | 2          | Address, phone, email, map; **B2B wholesale form** for shops and cafés                                                        |
| `/faq`                        | FAQ                       | 2          | Storage, shelf life, delivery area, payment, lactose, cancellations (contact Namieri directly; fresh dairy can't be returned) |
| `/recipes` (optional)         | Recipes                   | 2+         | Cards from the Instagram recipe series; each recipe links its size to the cart                                                |
| `/terms`, `/privacy`          | Legal                     | 2 (shells) | Usually required by BOG for card payments **\[CONFIRM with BOG\]**                                                            |
| `/product`                    | Greek Yogurt              | 3          | Gallery, size selector, quantity, price, nutrition table, ingredients, storage, add to cart, "Order on Wolt"                  |
| `/cart` + cart drawer         | Cart                      | 3          | Line items, quantity edit, subtotal, delivery fee, Tbilisi-only notice, checkout + Wolt                                       |
| `/login`                      | Sign in                   | 4          | Phone OTP (primary), email, Google; also embedded in checkout                                                                 |
| `/checkout`                   | Checkout                  | 4          | Contact → address (zone check) → delivery slot → review → pay with BOG                                                        |
| `/checkout/result`            | Payment return            | 4          | Polls order status: success, pending, failed + retry                                                                          |
| `/order/:id`                  | Order confirmation        | 4          | Summary, delivery window, support contacts                                                                                    |
| `/account`, `/account/orders` | Account                   | 4          | Profile, saved addresses, order history, reorder                                                                              |

_Diagram: Two ways to buy: checkout with BOG on the site, or hand off to Wolt (ordering flow · on-site checkout and Wolt hand-off)_

Landing / product · choose a size\
Cart · sizes and quantities\
Sign in · phone · email · Google\
Delivery details · Tbilisi address + slot\
BOG payment page · via your backend\
Paid?\
Order confirmed · delivery window shown\
Order on Wolt · opens Wolt, external\
yes\
no: retry payment\
or

Sign-in happens inside checkout, after the cart, never before browsing. The Wolt button sits on the product page and in the cart for people who already order through Wolt.

### Landing page section order

1. **Announcement bar** (optional, dismissible): free delivery threshold or a promo, one line.
2. **Hero:** navy, floating cup on a line-art plinth, yogurt wave. Headline + two CTAs: _Order now_ and _Order on Wolt_.
3. **Two ingredients:** "Just milk and live cultures". The pinned scroll moment.
4. **The numbers:** 18 g protein / 0% fat / 64 kcal / 2 ingredients, with counters.
5. **How it's made:** milk → cultures → slow ferment → strained thick, in four line-art steps.
6. **Why it's good for you:** satiety, muscle recovery, light, no added sugar, using factual claims only.
7. **Made for your day:** three moments (after training, breakfast, family table/cooking), each mapped to a size.
8. **Choose your size:** size cards for 150 g and 500 g with price, protein per pack and servings per pack, plus a "Coming soon" card for the third size.
9. **Quality you can trust:** partner Georgian farmers, every batch tested, same taste every batch, HACCP.
10. **In the kitchen:** three recipes from Instagram, with a link to all recipes / Instagram.
11. **What people say:** 3–6 curated reviews (with permission).
12. **Where to buy:** Wolt, Instagram/Facebook DM, stores (when added).
13. **FAQ:** the six most-asked questions, with a link to the full FAQ.
14. **Footer:** legal entity, ID, address, phone, email, socials, recognition code, legal links, language switch.

### Cross-cutting features

- Bilingual ka/en with a language switch that keeps the current page, `hreflang` and localized meta tags.
- Mobile-first: sticky bottom "Order" bar on mobile product and landing pages.
- SEO: Product structured data (name, sizes, price in GEL, availability), Organization data, Open Graph images per page.
- Analytics events: `view_item`, `select_size`, `add_to_cart`, `click_wolt`, `begin_checkout`, `login`, `add_shipping_info`, `purchase`, `b2b_form_submit`.
- Performance budget: Lighthouse ≥ 90 on mobile, LCP < 2.5 s on 4G, hero image ≤ 200 KB.
- Accessibility: WCAG 2.2 AA, keyboard navigable, visible focus, alt text in both languages.
- Consent banner for analytics cookies.

## Missing assets and open questions

Nothing below blocks Phase 1. Items 1–4 are needed before Phase 2 goes live; items 8–12 before Phase 4.

- [ ] 1\. Logo SVGs (Georgian + Latin wordmarks, round badge), label artwork and meander pattern from Irakli Kosashvili
- [ ] 2\. Official colour codes and font files from the designer
- [ ] 3\. Wolt venue link, Instagram and Facebook links (Instagram: instagram.com/namieri.ge)
- [ ] 4\. Cut-out PNG/WebP renders of the 150 g cup and 500 g tub (and the third size, if any)
- [ ] 5\. Third-size details when it launches: weight, packaging, price, renders
- [ ] 6\. Raw vs pasteurized milk wording, and the correct recognition code
- [ ] 7\. Review quotes you have permission to use (with first names)
- [ ] 8\. Backend API docs for the stenley.ge backend (OpenAPI/Swagger or Postman), or repo access for the agent
- [ ] 9\. Delivery rules: fee, free-delivery threshold, minimum order, delivery days and time slots, Tbilisi zone boundary
- [ ] 10\. Which sign-in methods the backend already supports (phone OTP / email OTP or password / Google)
- [ ] 11\. BOG payment flow details: hosted page or embedded, success/fail return URLs, Apple Pay/Google Pay on or off
- [ ] 12\. Legal texts: terms and privacy policy. No returns policy; cancellations go through you, as the FAQ says

The stenley.ge site blocks automated reading, so I could not inspect its cart or checkout. Prompts 3 and 4 make the agent read the backend first instead.
