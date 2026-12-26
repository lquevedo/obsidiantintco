# Design System — Obsidian Tint Co.

Source of truth for CSS tokens, component patterns, and naming rules. Read before implementing any UI change. For project constraints and section inventory, see `CLAUDE.md`.

---

## 1. Design Tokens

Never hardcode raw values. Always reference these custom properties.

### Colors

| Token | Value | Usage |
|---|---|---|
| `--color-bg` | `#0d0d0d` | Page background; alternating section base |
| `--color-surface` | `#1a1a1a` | Elevated surface; alternating section highlight |
| `--color-accent` | `#E5383B` | Brand red — CTAs, icons, featured borders |
| `--color-text` | `#f0f0f0` | Primary text |
| `--color-text-muted` | `#a0a0a0` | Secondary text, card body copy |
| `--color-border` | `#2e2e2e` | All borders and dividers |
| `--color-on-accent` | `#fff` | Text on accent red backgrounds |
| `--color-accent-soft` | `rgba(229, 56, 59, 0.08)` | Error message background |
| `--color-success` | `#4ade80` | Success message text and border |
| `--color-success-soft` | `rgba(74, 222, 128, 0.08)` | Success message background |
| `--overlay-light` / `--overlay-medium` / `--overlay-heavy` | black at 0.45 / 0.65 / 0.85 | Darkening layers over photos |

Exception: SVG data URIs can't read custom properties, so icon strokes inside `url("data:...")` use raw hex. Match them to a token value by hand.

### Typography

| Token | Value | Used on |
|---|---|---|
| `--font-heading` | `'Montserrat', sans-serif` | Headings, nav, badges, labels, buttons |
| `--font-body` | `'Open Sans', sans-serif` | Body copy, inputs, muted text |

Montserrat weights loaded: 400, 600, 700, 800. Open Sans: 400, 500, 600.

### Spacing

| Token | Value | When to use |
|---|---|---|
| `--space-xs` | `0.25rem` | Tight inline gaps |
| `--space-sm` | `0.5rem` | Small gaps |
| `--space-md` | `1rem` | Default |
| `--space-lg` | `1.5rem` | Card padding, intra-card gaps |
| `--space-xl` | `2rem` | Card padding (larger) |
| `--space-2xl` | `3rem` | Layout gaps, margin below section subheading |
| `--space-3xl` | `5rem` | Section `padding-block` |

### Layout

| Token | Value | Usage |
|---|---|---|
| `--container-max` | `1100px` | Max width on all `.container` wrappers |
| `--nav-height` | `68px` | Fixed header height; scroll offset in JS |
| `--banner-height` | `40px` | Fixed promo banner height (homepage only) |
| `--radius` | `4px` | All border radii — cards, buttons, inputs |

### Breakpoints

Two only. Mobile-first.

| Value | What changes |
|---|---|
| `min-width: 768px` | Nav → inline; most grids → 2-col; quote + footer → 2-col |
| `min-width: 1024px` | Why Us → 4-col; Packages → 3-col; blog cards → 3-col |

---

## 2. Component Patterns

Copy these exactly. Do not create one-off variants unless the pattern genuinely doesn't fit.

### 2.1 Section Scaffold

Every section follows this structure:

```html
<section id="[section-id]" class="[block-name]" aria-labelledby="[section-id]-heading">
  <div class="container">
    <h2 id="[section-id]-heading" class="section-heading">Section Title</h2>
    <p class="section-subheading">Supporting context — one or two sentences.</p>

    <!-- content here -->

  </div>
</section>
```

Rules:
- `id` on `<section>` = anchor target for nav/CTA links
- `aria-labelledby` on `<section>` = `id` of its `<h2>`
- `id` on `<h2>` = `[section-id]-heading`
- Only `<h1>` in hero; all other section titles use `<h2>`

### 2.2 Buttons

```html
<!-- Primary: filled red — main CTAs -->
<a class="btn btn--primary" href="#quote">Get a Free Quote</a>

<!-- Outline: transparent with white border — secondary CTAs -->
<a class="btn btn--outline" href="tel:+19804438393">Call Now</a>
```

- `min-height: 44px`, font `--font-heading`, weight 700, radius `--radius`
- Primary hover: transparent bg, accent red text
- Outline hover: white bg, `--color-bg` text

### 2.3 Why Us Card

```html
<li class="why-us__card">
  <span class="why-us__icon" aria-hidden="true">
    <i data-lucide="icon-name"></i>
  </span>
  <h3 class="why-us__card-heading">Card Title</h3>
  <p class="why-us__card-body">Supporting copy.</p>
</li>
```

### 2.4 Package Card

```html
<article class="package-card"><!-- add package-card--featured for accent border -->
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

### 2.5 Review Card

```html
<li class="review-card">
  <div class="review-card__stars" aria-label="5 out of 5 stars">
    <i data-lucide="star" aria-hidden="true"></i><!-- repeat x5 -->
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

### 2.6 Form Components

| Class | Element | Notes |
|---|---|---|
| `.form-group` | `<div>` | Flex column, `gap: --space-xs` |
| `.form-row` | `<div>` | Two-column grid at 768px+ |
| `.form-label` | `<label>` | Montserrat 600, 0.85rem |
| `.form-required` | `<span>` | Accent red asterisk |
| `.form-optional` | `<span>` | Muted, 0.8rem |
| `.form-input` | `<input>`, `<select>`, `<textarea>` | Base input style |
| `.form-select` | added to `<select>` | Custom chevron |
| `.form-textarea` | added to `<textarea>` | `resize: vertical`, `min-height: 120px` |
| `.form-fieldset` | `<fieldset>` | Bordered checkbox group |
| `.form-checkbox-label` | `<label>` | Flex row, accent checkbox |
| `.form-submit` | `<button>` | `align-self: flex-start`, `min-width: 220px` |
| `.form-error` | `<span>` (JS-injected) | Accent red, 0.8rem |
| `.form-message--success` | `<p>` (JS-injected) | Green border/text |
| `.form-message--error` | `<p>` (JS-injected) | Accent red border/text |

### 2.7 Icons

```html
<i data-lucide="icon-name" aria-hidden="true"></i>
```

- Always `aria-hidden="true"` — icons are decorative
- Color inherited from parent `color` property — set `color: var(--color-accent)` on container to tint red
- Icons already in use: `tag`, `wrench`, `shield-check`, `map-pin`, `check`, `star`, `phone`, `mail`, `clock`, `circle-dollar-sign`, `thermometer`, `sun`, `wifi`, `flame`, `eye`, `shield`, `instagram`, `music`, `arrow-left`, `arrow-right`
- Full set: lucide.dev
- Version is pinned to `0.577.0` on every page. Lucide 1.x dropped brand icons, including `instagram`, so do not switch back to `@latest`

---

## 3. Naming Conventions

### CSS — BEM

| Pattern | Example |
|---|---|
| `block` | `.packages` |
| `block__element` | `.packages__grid` |
| `block__element--modifier` | `.package-card--featured` |

- Blocks: kebab-case (`.why-us`, `.package-card`, `.review-card`)
- No generic utility classes inside components — scope to the block
- Global utilities only: `.container`, `.btn`, `.btn--primary`, `.btn--outline`, `.section-heading`, `.section-subheading`

### HTML IDs

- Section IDs: kebab-case, match block class where possible — `id="why-us"`, `id="how-it-works"`
- Heading IDs: `[section-id]-heading` — `id="why-us-heading"`
- Anchor links: `href="#[section-id]"`, or `href="/#[section-id]"` from subpages

### CSS File Organization

New section styles go in a new block comment above the first `@media` block:

```css
/* ============================================================
   Block Name
   ============================================================ */
```

Homepage blocks in `styles.css` roughly follow `index.html` order (FAQ comes after the footer), then blog blocks. `@media` blocks must remain last.

### File Naming

| Type | Convention | Example |
|---|---|---|
| HTML pages | lowercase kebab-case | `auto-tinting.html` |
| Images | lowercase kebab-case | `ceramic-tint-result.webp` |
| Docs | SCREAMING_SNAKE_CASE | `DESIGN_SYSTEM.md` |
