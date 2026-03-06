# Design System — Obsidian Tint Co.

This document is the single reference for building new pages or sections without needing to read the full codebase. All values are sourced directly from `css/styles.css`.

---

## 1. Design Tokens

All tokens are CSS custom properties defined in `:root` and should be used by name — never hardcode raw values.

### 1.1 Colors

| Token | Value | Usage |
|---|---|---|
| `--color-bg` | `#0d0d0d` | Page background; used on alternating sections |
| `--color-surface` | `#1a1a1a` | Elevated surface; cards, nav, footer, alternating sections |
| `--color-accent` | `#E5383B` | Primary brand red; CTAs, icons, active states, borders on featured elements |
| `--color-text` | `#f0f0f0` | Primary text |
| `--color-text-muted` | `#a0a0a0` | Secondary/supporting text, body copy inside cards |
| `--color-border` | `#2e2e2e` | All borders and dividers |

**Section background pattern:** sections alternate between `--color-bg` and `--color-surface` down the page. Always check what the previous section uses and pick the opposite.

Current order in `index.html`:
1. Hero → `--color-surface` (with hero image overlay)
2. Why Choose Us → `--color-bg`
3. Packages → `--color-surface`
4. Comparison → `--color-bg`
5. How It Works → `--color-surface`
6. Reviews → `--color-bg`
7. Service Area → `--color-surface`
8. Quote Form → `--color-bg`
9. Footer → `--color-surface`

---

### 1.2 Typography

| Token | Value | Usage |
|---|---|---|
| `--font-heading` | `'Montserrat', sans-serif` | All headings (`h1`–`h3`), nav links, badges, labels, buttons |
| `--font-body` | `'Open Sans', sans-serif` | Body copy, form inputs, muted text |

**Montserrat weights loaded:** 400, 600, 700, 800  
**Open Sans weights loaded:** 400, 500, 600

Both fonts are loaded from Google Fonts using a non-render-blocking `media="print"` + `onload` pattern (see `<head>` in `index.html`).

---

### 1.3 Spacing Scale

| Token | Value |
|---|---|
| `--space-xs` | `0.25rem` |
| `--space-sm` | `0.5rem` |
| `--space-md` | `1rem` |
| `--space-lg` | `1.5rem` |
| `--space-xl` | `2rem` |
| `--space-2xl` | `3rem` |
| `--space-3xl` | `5rem` |

Use `--space-3xl` for `padding-block` on full-width sections. Use `--space-2xl` for internal layout gaps. Use `--space-lg` for card padding and intra-card gaps.

---

### 1.4 Layout

| Token | Value | Usage |
|---|---|---|
| `--container-max` | `1100px` | Max width for all `.container` wrappers |
| `--nav-height` | `68px` | Fixed header height; used for scroll offset in JS and `padding-block-start` on hero |
| `--radius` | `4px` | All border radii — cards, buttons, badges, inputs |

---

### 1.5 Breakpoints

The stylesheet uses **two breakpoints**, mobile-first:

| Breakpoint | Value | What changes |
|---|---|---|
| Tablet / Desktop | `min-width: 768px` | Nav switches from hamburger to inline; most grids go 2-column; quote layout and footer go 2-column |
| Wide Desktop | `min-width: 1024px` | Why Us grid → 4 columns; Packages grid → 3 columns |

There is intentionally no breakpoint between 768px and 1024px. Keep new sections consistent with this two-breakpoint pattern.

---

## 2. Component Inventory

These are the reusable building blocks used throughout `index.html`. Use them as-is on new pages — do not create one-off variants unless the pattern genuinely doesn't fit.

---

### 2.1 Buttons

Two variants, both sharing the base `.btn` class.

```html
<!-- Primary: filled red — main CTAs -->
<a class="btn btn--primary" href="#quote">Get a Free Quote</a>

<!-- Outline: transparent with white border — secondary CTAs -->
<a class="btn btn--outline" href="tel:+19804438393">Call Now</a>
```

- `min-height: 44px` (touch target safe)
- Font: `--font-heading`, `0.95rem`, weight 700
- Radius: `--radius` (4px)
- `.btn--primary` hover: background becomes transparent, text turns accent red
- `.btn--outline` hover: background fills white, text turns `--color-bg`

---

### 2.2 Section Header Pattern

Every content section opens with this two-element pattern inside `.container`:

```html
<h2 id="section-heading" class="section-heading">Section Title</h2>
<p class="section-subheading">One or two sentences of supporting context.</p>
```

- `.section-heading`: Montserrat 800, `clamp(1.6rem, 4vw, 2.25rem)`, `--color-text`
- `.section-subheading`: Open Sans 1rem, `--color-text-muted`, `max-width: 60ch`, `margin-block-end: --space-2xl`
- The `id` on the `<h2>` must match the `aria-labelledby` on the parent `<section>`.

---

### 2.3 Card Patterns

All cards share the same base recipe: `--color-surface` or `--color-bg` background, `1px solid --color-border`, `--radius`, `padding: --space-xl`. Three variants exist:

#### Why Us Card (`.why-us__card`)
Icon → heading → body copy. Icon container is 48×48px, bg `--color-bg`, border `--color-border`, accent-colored Lucide icon inside.

```html
<li class="why-us__card">
  <span class="why-us__icon" aria-hidden="true">
    <i data-lucide="icon-name"></i>
  </span>
  <h3 class="why-us__card-heading">Card Title</h3>
  <p class="why-us__card-body">Supporting copy.</p>
</li>
```

#### Package Card (`.package-card`)
Badge → name → tagline → price block → description → feature list → CTA button. Featured variant adds `package-card--featured` which applies `border-color: --color-accent`.

```html
<article class="package-card">                        <!-- add package-card--featured for accent border -->
  <div class="package-card__header">
    <span class="package-card__badge">Label</span>
    <h3 class="package-card__name">Package Name</h3>
    <p class="package-card__tagline">Short tagline</p>
  </div>
  <div class="package-card__price">
    <span class="package-card__price-label">Starting from</span>
    <span class="package-card__price-amount">$000*</span>
  </div>
  <p class="package-card__description">Description copy.</p>
  <ul class="package-card__features" role="list">
    <li><i data-lucide="check" aria-hidden="true"></i> Feature text</li>
  </ul>
  <a class="btn btn--primary package-card__cta" href="#quote">Get a Quote</a>
</article>
```

#### Review Card (`.review-card`)
Stars → blockquote → author footer.

```html
<li class="review-card">
  <div class="review-card__stars" aria-label="5 out of 5 stars">
    <i data-lucide="star" aria-hidden="true"></i>
    <!-- repeat x5 -->
  </div>
  <blockquote class="review-card__quote">
    <p>"Review text."</p>
  </blockquote>
  <footer class="review-card__author">
    <span class="review-card__name">Full Name</span>
    <span class="review-card__location">City, NC</span>
  </footer>
</li>
```

---

### 2.4 Form Components

All form elements share `.form-input` for consistent styling (background `--color-surface`, border `--color-border`, accent focus ring). Available sub-classes:

| Class | Element | Notes |
|---|---|---|
| `.form-group` | `<div>` wrapper | Flex column, `gap: --space-xs` |
| `.form-row` | `<div>` wrapper | Two-column grid at 768px+ |
| `.form-label` | `<label>` | Montserrat 600, `0.85rem` |
| `.form-required` | `<span>` | Accent red asterisk |
| `.form-optional` | `<span>` | Muted, `0.8rem` |
| `.form-input` | `<input>`, `<select>`, `<textarea>` | Base input style |
| `.form-select` | added to `<select>` | Custom chevron via `background-image` |
| `.form-textarea` | added to `<textarea>` | `resize: vertical`, `min-height: 120px` |
| `.form-fieldset` | `<fieldset>` | Bordered group for checkboxes |
| `.form-checkbox-label` | `<label>` | Flex row, `accent-color: --color-accent` |
| `.form-submit` | `<button>` | `align-self: flex-start`, `min-width: 220px` |
| `.form-error` | `<span>` injected by JS | Accent red, `0.8rem`, shown on invalid fields |
| `.form-message--success` | `<p>` injected by JS | Green border/text on submit success |
| `.form-message--error` | `<p>` injected by JS | Accent red border/text on submit failure |

---

### 2.5 Icons

Icons use **Lucide** loaded via CDN. Declare them with a `data-lucide` attribute and they are replaced with inline SVGs by `lucide.createIcons()` in `main.js`.

```html
<i data-lucide="icon-name" aria-hidden="true"></i>
```

- Always add `aria-hidden="true"` — icons are decorative; labels belong on the parent element.
- SVG stroke color is inherited from `color` on the parent — set `color: var(--color-accent)` on the container to tint the icon red.
- Common icons already in use: `tag`, `wrench`, `shield-check`, `map-pin`, `check`, `star`, `phone`, `mail`, `clock`, `circle-dollar-sign`, `thermometer`, `sun`, `wifi`, `flame`, `eye`, `shield`, `map`
- Browse the full icon set at [lucide.dev](https://lucide.dev).

---

## 3. Adding a New Page

For the full HTML scaffold (head boilerplate, nav, section pattern, footer, scripts), see **[`PAGE_TEMPLATE.md`](PAGE_TEMPLATE.md)**.

---

## 4. Naming Conventions

### 4.1 CSS — BEM-inspired class naming

Classes follow a `block__element--modifier` pattern. Rules:

| Pattern | Example | Usage |
|---|---|---|
| `block` | `.packages` | The section or component root |
| `block__element` | `.packages__grid` | A child element scoped to the block |
| `block__element--modifier` | `.package-card--featured` | A variant of an element |

- Block names use **kebab-case**: `.why-us`, `.package-card`, `.review-card`, `.quote-section`
- Never use generic utility classes for layout inside a component — scope everything to the block (e.g. `.why-us__grid`, not `.grid-2col`)
- The only shared utility classes are `.container`, `.btn`, `.btn--primary`, `.btn--outline`, `.section-heading`, and `.section-subheading` — these are intentionally global

### 4.2 HTML — IDs and anchor targets

- Section IDs use **kebab-case** and match the block class name where possible: `id="why-us"`, `id="how-it-works"`, `id="quote"`
- The `id` on an `<h2>` is always `[section-id]-heading`: `id="why-us-heading"`, `id="packages-heading"`
- Anchor links always use `#[section-id]`: `href="#quote"`, `href="/#packages"` (from subpages)

### 4.3 CSS file organization

Sections in `styles.css` are separated by block comments and follow the same top-to-bottom order as the page:

```css
/* ============================================================
   Block Name  (optional phase label)
   ============================================================ */
```

When adding styles for a new section, append a new block comment section at the bottom of the file — above the `@media` breakpoint blocks, which must always remain last.

### 4.4 File naming

| Type | Convention | Example |
|---|---|---|
| HTML pages | lowercase kebab-case | `auto-tinting.html` |
| Images | lowercase kebab-case | `ceramic-tint-result.webp` |
| Docs | SCREAMING_SNAKE_CASE | `DESIGN_SYSTEM.md` |
