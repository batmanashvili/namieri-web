# Namieri — Prompt 1: Foundation & Design System

Oct 10, 2026 · @beka

**How to use:** paste everything below the line into your AI agent, together with the _Namieri — Website Brief_ doc. Run this first.

---

## Role

You are a senior frontend engineer with strong visual-design judgement. You are building the website for **Namieri (ნამიერი)**, a premium Greek yogurt made in Tbilisi. The attached Website Brief is the source of truth for brand, palette, typography, motion and sitemap. Where this prompt and the Brief disagree, follow this prompt and tell me.

## Goal of this phase

Build the foundation every later page will use: project setup, Georgian/English routing, design tokens, fonts, motion primitives and a complete component library, all shown on a `/styleguide` page. **Do not build real pages, product, cart or auth yet.** No backend calls in this phase.

## Stack

Use Next.js (latest stable, App Router), TypeScript (strict), Tailwind CSS, Motion (Framer Motion) and next-intl. If the existing backend repository already defines a frontend stack or conventions, stop and tell me before choosing differently. Use pnpm, ESLint and Prettier. Deploy previews on Vercel or equivalent.

## Tasks

1. **Project setup**
   - Folder structure: `app/[locale]/…`, `components/ui`, `components/sections`, `content/`, `lib/`, `styles/`, `public/brand`.
   - Environment variables (with `.env.example`): `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_API_BASE_URL`, `NEXT_PUBLIC_WOLT_URL`, `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_FACEBOOK_URL`.
2. **Bilingual routing**
   - Locales `ka` (default) and `en`; routes `/ka/…` and `/en/…`; `/` redirects by `Accept-Language`, falling back to `ka`.
   - Every visible string lives in `messages/ka.json` and `messages/en.json`. No hard-coded copy in components.
   - Language switcher keeps the current path. Set `<html lang>`, `hreflang` alternates and localized metadata.
   - Format prices with `Intl.NumberFormat` in GEL (`ka-GE` / `en-GE`), so they render with the ₾ sign.
3. **Content model:** create `content/product.ts` as the single source of truth, typed:
   - `sizes[]`: `id`, `weightGrams`, `label {ka, en}`, `packaging {ka, en}`, `status` (`'available' | 'coming_soon'`), `fallbackPriceGel` (optional for coming-soon sizes), `image`.
   - Seed two available sizes: 150 g (4.50 ₾, single cup) and 500 g (13 ₾, resealable tub). Seed a third entry with `status: 'coming_soon'`, no price, and placeholder label and image. Its details will be added when it launches.
   - Derived helpers for available sizes: `proteinPerPack = weightGrams × 0.12`, `servings = weightGrams / 150`, `pricePer100g`.
   - `nutritionPer100g`: energy 268 kJ / 64 kcal, protein 12 g, carbohydrate 4.0 g, of which sugars 4.0 g, fat 0 g, of which saturated 0 g, salt 0.12 g.
   - `ingredients`, `storage` (+2…+6 °C, 28 days unopened, 5 days opened), `company` (შპს ნამიერი, ID 422781181, Niko Buri St 25, Tbilisi 0159, +995 574 07 77 79, namieri.ge@gmail.com, recognition code `GE 01.10.51.0.3050` `[CONFIRM]`), `links`.
4. **Design tokens:** map every palette token in the Brief to CSS variables on `:root` and to the Tailwind theme, using the Brief's token names (`navy-900`, `gold-500`, `cream-50`, …).
   - Spacing on a 4/8 px scale. Section padding: 96–160 px desktop, 64–96 px mobile.
   - Radii: 6 px buttons and inputs, 12 px cards. No heavy shadows; use hairline borders (1 px gold or ink at 12% opacity).
   - Fluid type scale with `clamp()`: display 48→104 px, h1 40→64, h2 32→48, h3 24→30, body 17→18, small 14. Georgian line-height +0.1 over Latin (body 1.7 vs 1.6).
5. **Fonts:** self-host via `next/font`. Use Noto Serif Georgian and Cormorant Garamond for display, FiraGO for body and UI. Use `font-display: swap` and preload only the display face and the body regular. Keep font families in CSS variables so the designer's fonts can replace them. Do not apply `text-transform: uppercase` to Georgian unless the font has Mtavruli glyphs (U+1C90–U+1CBF).
6. **Brand assets:** put placeholders for the logo SVGs in `public/brand/` (`logo-ka.svg`, `logo-en.svg`, `badge.svg`). Build the **Greek meander** border and the **yogurt wave** as SVG components, and a **line-art column/plinth** SVG in the style of fine pen sketches.
7. **Components:** build these, with every state (default, hover, focus-visible, active, disabled, loading, error), in both languages and on navy, cream and white backgrounds:
   - Primitives: `Button` (primary gold, secondary outline, ghost, link; sm/md/lg), `IconButton`, `Container`, `Section` (navy | cream | white, optional wave transition top/bottom), `Eyebrow`, `Heading`, `Text`, `MeanderDivider`, `YogurtWave` (static or slow drift), `Plinth`.
   - Content: `StatCounter`, `SizeCard` (weight, packaging, price, price per 100 g, protein per pack, servings; plus a **Coming soon** state with a badge, no price and no button), `NutritionTable` (accessible `<table>`, per 100 g and per 150 g serving), `IngredientList`, `FeatureCard`, `TestimonialCard`, `RecipeCard`, `Accordion` (FAQ), `ResponsiveImage`, `VideoLoop` (poster, `muted playsinline`, pauses off-screen, respects reduced motion and Save-Data).
   - Navigation: `Header` (transparent over a navy hero, solid navy after 80 px scroll; logo, nav, language switch, cart icon with a count badge placeholder; full-screen navy mobile menu), `Footer` (company and legal data from `content/product.ts`), `AnnouncementBar` (dismissible), `StickyMobileCTA`.
   - Forms: `Input`, `Textarea`, `Select`, `Checkbox`, `RadioCardGroup`, `PhoneInput` (+995 prefix, 9-digit Georgian mobile starting with 5), `QuantityStepper`, `FormField` with label, hint and error.
   - Feedback: `Toast`, `Skeleton`, `Drawer`, `Modal`, `Spinner`, `EmptyState`.
8. **Motion primitives:** `Reveal` (fade + 16 px rise, 600 ms, ease-out, once), `Parallax`, `CountUp`, `PinnedScene`. All are disabled under `prefers-reduced-motion`.
9. **`/styleguide` page** (`noindex`): shows every token with its hex and contrast ratio, the type scale in Georgian and English, and every component and state.
10. **App shell:** root layout, default SEO metadata and Open Graph template, favicons from the badge, on-brand 404 and 500 pages, and an analytics wrapper that sends no events until cookie consent is given.

## Quality bar

- WCAG 2.2 AA: contrast as in the Brief, visible focus ring (`glacier-300` on navy, ink on light), full keyboard support, 44 px minimum touch targets.
- Lighthouse mobile ≥ 90 for Performance, Accessibility, Best Practices and SEO on `/styleguide`.
- No layout shift from fonts or images (CLS < 0.05).
- Premium feel: generous whitespace, few elements per screen, gold used sparingly. If a component looks busy, simplify it.

## Acceptance criteria

- [ ] `/ka/styleguide` and `/en/styleguide` render every token, type style and component state listed above, including the Coming soon `SizeCard`
- [ ] Switching language keeps the path; all strings come from message files
- [ ] Long Georgian headings wrap cleanly at 360 px width with no overflow
- [ ] Reduced-motion mode removes all animation
- [ ] Lighthouse mobile scores ≥ 90 on all four categories
- [ ] README explains setup, env vars, how to add a locale string, and how to swap fonts, colours and logos

## Out of scope

Real page content, product page, cart, authentication, checkout and any backend integration.
