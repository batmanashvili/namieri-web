# Namieri — Prompt 2: Landing & Information Pages

Oct 10, 2026 · @beka

**How to use:** paste everything below the line into your AI agent, together with the _Namieri — Website Brief_ doc. Run after Prompt 1 is merged.

---

## Role and goal

You are a senior frontend engineer and art director. Using only the Phase 1 tokens and components, build Namieri's **premium landing page** and the information pages. A visitor should feel within five seconds that this is the most carefully made yogurt in Georgia. Within one scroll they should know it is just milk and cultures, with 18 g protein per serving, 0% fat, made in Tbilisi. Then they should be able to order on the site or on Wolt.

Cart and checkout don't exist yet. Every "Order now" button links to `/[locale]/product`. "Order on Wolt" opens `NEXT_PUBLIC_WOLT_URL` in a new tab and fires the `click_wolt` event.

## Design direction

- Calm, editorial and confident, closer to a luxury skincare or chocolate site than a supermarket brand. One idea per screen, large type, lots of navy and cream space.
- Alternate navy and cream sections, joined by the `YogurtWave` transition. Use the gold meander only as hairline dividers and frames, never as a background pattern.
- Product renders always stand on the line-art `Plinth`, echoing the pitch deck's Greek columns.
- Photography: warm natural light, food styling with honey, walnuts and berries. Use placeholders from `/public/media/placeholder-*` with exact aspect ratios, so real photos and the hero video can be dropped in later without code changes.
- Promotions appear only in the `AnnouncementBar`. No price slashes or sticker graphics anywhere else.

## Home page (`/`): build these sections in order

1. **AnnouncementBar** (content-driven, hidden when empty).
2. **Hero (navy, 100svh):**
   - Left: eyebrow, H1, subtitle, two CTAs.
   - Right: the 150 g cup render on a plinth with slow parallax, with the 500 g tub slightly behind it. The yogurt wave drifts along the bottom edge.
   - Mobile: text first, product below; CTAs full width.
   - A `VideoLoop` slot sits behind the product, off by default via content flag `hero.video.enabled`.
3. **Two ingredients (cream, pinned scene ≤ 1.5 screens):**
   - A milk-drop icon and a culture icon (line-art) move into the cup as the user scrolls, then the headline lands.
   - Below it, a one-line "what's not in it" list.
4. **The numbers (navy):** four `StatCounter`s: 18 g protein per 150 g serving / 0% fat / 64 kcal per 100 g / 2 ingredients. Gold numerals, white labels, separated by meander hairlines.
5. **How it's made (cream):** four line-art steps in a horizontal row on desktop and a vertical timeline on mobile, each revealed on scroll. `[CONFIRM]` the process wording with Namieri.
6. **Why Namieri (navy):** four `FeatureCard`s with factual nutrition and health claims only (copy below). Do not use the words "probiotic", "immunity", "detox", "cure" or "treat".
7. **Made for your day (cream):** three moments, each with a photo, a line, and a link to the matching size: after training (150 g), breakfast (either size), family table and cooking (500 g).
8. **Choose your size (white):** one `SizeCard` per size from `content/product.ts`.
   - **Available** sizes (150 g, 500 g) show price, price per 100 g, protein per pack and servings, and link to the product page with `?size=<id>`.
   - The **coming-soon** size shows the Coming soon card: image or silhouette, a "Coming soon" badge, no price, no link.
   - Switching that size to `available` in content must show its full card with no code change. Layout: 3 columns on desktop; horizontal snap-scroll on mobile.
9. **Quality you can trust (navy):** four cards (local milk from partner farmers; every batch tested for cleanliness, fat and microbiology; same taste every batch; clean composition), plus a quiet credentials row with HACCP and the National Food Agency recognition.
10. **In the kitchen (cream):** three `RecipeCard`s from `content/recipes.ts` (seed three from the Instagram recipe series, marked `[CONFIRM]`), plus a link to Instagram.
11. **What people say (white):** 3–6 `TestimonialCard`s from `content/testimonials.ts`. Hide the section if the file is empty.
12. **Where to buy (navy):** Wolt (primary), Instagram DM, Facebook DM, and a "Stores" teaser that appears only when `content/stores.ts` has entries.
13. **FAQ (cream):** the first six FAQ questions below in an `Accordion`, linking to `/faq`. Output `FAQPage` structured data.
14. **Footer.**

On mobile, show `StickyMobileCTA` ("Order now" + "from" the lowest available size price in `content/product.ts`) after the hero leaves the viewport.

## Other pages

- **About (`/about`):**
  - Hero with the founder story: "we were Greek-yogurt eaters and couldn't find one that met our standards, so we made it".
  - The three values (quality, purity, trust) and the sourcing and testing details.
  - The mission: the everyday, healthy and delicious choice for every Georgian family.
  - Credentials and company facts.
- **Where to buy (`/where-to-buy`):** Wolt card with button, Instagram and Facebook order buttons, and a store-list template.
  - Store fields: name, district, address, map link, hours.
  - When the list is empty, show an `EmptyState`: "Stores coming soon".
- **Contact (`/contact`):**
  - Address (Niko Buri St 25, Tbilisi), phone as a `tel:` link, email as a `mailto:` link, and a map. Load the map only after a click or after consent.
  - B2B wholesale form for shops, cafés, restaurants and gyms with these fields:
    - Business name and contact person.
    - Phone (`PhoneInput`) and email.
    - Business type (shop / café / restaurant / gym / other).
    - District, sizes of interest, estimated weekly volume.
    - Message and a consent checkbox.
  - Validate on blur and show a success state. Submit to the backend if a contact/lead endpoint exists; otherwise to a pluggable `submitLead()` adapter and list it in `BLOCKERS.md`.
  - Fire `b2b_form_submit`. Never show wholesale prices.
- **FAQ (`/faq`):** full list; content from `content/faq.ts`.
- **Legal (`/terms`, `/privacy`):** page shells that render Markdown from `content/legal/{locale}/*.md`, with a visible "Draft" banner until the texts are supplied. There is **no** returns or refund page; cancellations are covered in the FAQ.

## Copy (ka / en): use as message values; Namieri will proof the Georgian

| Key                 | ქართული                                                                                                                                              | English                                                                                                                  |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `hero.eyebrow`      | ბერძნული იოგურტი · დამზადებულია თბილისში                                                                                                             | Greek yogurt · Made in Tbilisi                                                                                           |
| `hero.title`        | ბერძნული იოგურტი, როგორიც უნდა იყოს                                                                                                                  | Greek yogurt, the way it should be                                                                                       |
| `hero.subtitle`     | 18 გ ცილა ერთ პორციაში, 0% ცხიმი და მხოლოდ ორი ინგრედიენტი.                                                                                          | 18 g of protein per serving, 0% fat and just two ingredients.                                                            |
| `cta.order`         | შეუკვეთე ახლა                                                                                                                                        | Order now                                                                                                                |
| `cta.wolt`          | შეუკვეთე Wolt-ზე                                                                                                                                     | Order on Wolt                                                                                                            |
| `ingredients.title` | რძე და ცოცხალი კულტურები. სულ ეს არის.                                                                                                               | Milk and live cultures. That's all.                                                                                      |
| `ingredients.not`   | არანაირი შემასქელებელი, დამატებული შაქარი, მცენარეული ცხიმი ან კონსერვანტი.                                                                          | No thickeners, no added sugar, no vegetable fat, no preservatives.                                                       |
| `process.title`     | ნელა მზადდება, სქლად იწურება                                                                                                                         | Made slowly, strained thick                                                                                              |
| `process.steps`     | ქართული რძე, რომელიც მიღებისთანავე მოწმდება · ემატება ცოცხალი კულტურები · ნელი ფერმენტაცია · შრატისგან იწურება, სანამ სქელი და კრემისებრი არ გახდება | Georgian milk, tested on arrival · Live cultures are added · Slow fermentation · Strained of whey until thick and creamy |
| `why.title`         | რატომ ნამიერი                                                                                                                                        | Why Namieri                                                                                                              |
| `why.protein`       | მაღალი ცილა — ცილა ხელს უწყობს კუნთოვანი მასის შენარჩუნებას                                                                                          | High in protein — protein contributes to the maintenance of muscle mass                                                  |
| `why.fat`           | 0% ცხიმი, 64 კკალი 100 გრამში                                                                                                                        | Fat-free, 64 kcal per 100 g                                                                                              |
| `why.sugar`         | დამატებული შაქრის გარეშე — მხოლოდ რძის ბუნებრივი შაქარი                                                                                              | No added sugar — only milk's natural sugar                                                                               |
| `why.cultures`      | დამზადებულია ცოცხალი კულტურებით                                                                                                                      | Made with live cultures                                                                                                  |
| `moments`           | ვარჯიშის შემდეგ · საუზმეზე · ოჯახის სუფრაზე                                                                                                          | After training · At breakfast · At the family table                                                                      |
| `sizes.title`       | აირჩიე ზომა                                                                                                                                          | Choose your size                                                                                                         |
| `sizes.150`         | ერთი პორცია, გზაშიც                                                                                                                                  | One serving, on the go                                                                                                   |
| `sizes.500`         | ოჯახური ფორმატი, ხელახლა იხურება                                                                                                                     | Family size, resealable                                                                                                  |
| `sizes.comingSoon`  | მალე · ახალი ზომა მალე გამოჩნდება                                                                                                                    | Coming soon · A new size is on its way                                                                                   |
| `quality.title`     | ხარისხი, რომელსაც ენდობი                                                                                                                             | Quality you can trust                                                                                                    |
| `about.title`       | ბრენდი, რომელიც საკუთარი საჭიროებიდან დაიბადა                                                                                                        | We made the yogurt we couldn't find                                                                                      |

Use the full About text from the info sheet for the About page body (Georgian and English versions are both supplied). Replace "raw milk" with "fresh Georgian milk" until Namieri confirms the wording.

## FAQ seed (answers from verified facts only)

1. How should I store it? Keep it in the fridge at +2…+6 °C. It keeps 28 days unopened; eat it within 5 days of opening.
2. Is it really fat-free? Yes: 0 g fat per 100 g.
3. Does it contain sugar? 4 g per 100 g, all natural milk sugar (lactose). No sugar is added.
4. Is it lactose-free? No. It is made from milk and contains lactose.
5. Where do you deliver? Within Tbilisi, through our own delivery or Wolt.
6. Do you supply shops and cafés? Yes. Use the wholesale form on the Contact page.
7. Can I cancel or return an order? Namieri is a fresh dairy product, so we can't accept returns once delivered. To cancel or change an order, contact us directly by phone (+995 574 07 77 79) or email (namieri.ge@gmail.com) and we'll help.

## SEO and analytics

- Unique localized title and description per page, Open Graph image per page, `Organization` and `FAQPage` structured data. Product structured data comes in Phase 3.
- Events: `click_wolt`, `cta_order_click` (with section id), `b2b_form_submit`, `select_size_from_landing`.

## Acceptance criteria

- [ ] Home renders all 14 sections in both languages at 360, 768, 1280 and 1920 px with no overflow or orphaned Georgian words in headings
- [ ] Hero LCP < 2.5 s on simulated 4G; total home page weight < 1.5 MB before user interaction
- [ ] Swapping a placeholder image or enabling the hero video needs only a content change
- [ ] Two sizes are orderable and the third shows as Coming soon; changing its status to `available` in content needs no code change
- [ ] No health claim beyond the approved copy above; no wholesale prices anywhere
- [ ] B2B form validates, submits (or queues via the adapter) and shows success and error states
- [ ] Reduced motion: the pinned scene becomes a static illustration; counters show final values
- [ ] Lighthouse mobile ≥ 90 on all four categories for Home and About

## Out of scope

Product page logic, cart, authentication, checkout.
