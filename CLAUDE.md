# Obsidian Tint Co. — Agent Context

Static lead-gen site for a Charlotte, NC automotive window tinting business. Live at obsidiantint.co. Deployed via Netlify; any push to `main` triggers a deploy.

## Key Files

| File | Role |
|---|---|
| `index.html` | Entire site — all sections live here |
| `css/styles.css` | All styles — BEM, CSS custom properties |
| `js/main.js` | Nav toggle, smooth scroll, Lucide init, form UX |
| `sitemap.xml` | Update when adding new pages |
| `docs/DESIGN_SYSTEM.md` | Read before touching any UI |
| `docs/PAGE_TEMPLATE.md` | Copy-paste scaffold for new HTML pages |
| `docs/SEO_STRATEGY.md` | Keyword map, local signals, technical checklist |

## Hard Constraints

- No npm, no build step, no frameworks. CDN only (Lucide, Google Fonts).
- Never hardcode raw color/spacing values — always use CSS custom properties.
- CSS naming: BEM (`block__element--modifier`). No utility classes except `.container`, `.btn`, `.btn--primary`, `.btn--outline`, `.section-heading`, `.section-subheading`.
- New CSS goes above the `@media` breakpoint blocks in `styles.css` — breakpoints must remain last.
- Images: WebP + `<picture>` fallback, `loading="lazy"` below fold, <200KB each.
- Icons: Lucide via `data-lucide="icon-name"`, always `aria-hidden="true"`.
- Two breakpoints only: `768px` (tablet) and `1024px` (wide desktop).

## Current Section Inventory (`index.html`)

| Order | Section | ID | CSS block | Background |
|---|---|---|---|---|
| 1 | Hero | `#hero` | `.hero` | `--color-surface` |
| 2 | Why Choose Us | `#why-us` | `.why-us` | `--color-bg` |
| 3 | Packages | `#packages` | `.packages` | `--color-surface` |
| 4 | Carbon vs. Ceramic | `#comparison` | `.comparison` | `--color-bg` |
| 5 | How It Works | `#how-it-works` | `.how-it-works` | `--color-surface` |
| 6 | Reviews | `#reviews` | `.reviews` | `--color-bg` |
| 7 | FAQ | `#faq` | `.faq` | `--color-surface` |
| 8 | Service Area | `#service-area` | `.service-area` | `--color-surface` |
| 9 | Quote Form | `#quote` | `.quote-section` | `--color-bg` |
| — | Footer | — | `.site-footer` | `--color-surface` |

Note: FAQ and Service Area both use `--color-surface` (adjacent, no alternation between them).

## Adding a New Section — Procedure

1. Pick background: check the section above in the table — use the opposite token.
2. Add HTML to `index.html` using the section scaffold in `docs/DESIGN_SYSTEM.md` § 2.2.
3. Add CSS to `styles.css` in a new block comment section, above the first `@media` block.
4. If a new nav link is needed: update both the `<nav>` in `<header>` and the footer `<nav>`.
5. If a new page: start from `docs/PAGE_TEMPLATE.md`, update `sitemap.xml`.

## Business Info (use for copy/schema/NAP)

- **Name:** Obsidian Tint Co.
- **Phone:** 980-443-8393 / `tel:+19804438393`
- **Email:** alex@obsidiantint.co
- **Address:** 14224 Crown Harbor Dr, Charlotte, NC 28278
- **Hours:** Mon–Sun 8:00 AM – 6:00 PM
- **GA4 ID:** G-DXF92P4R8P
- **Web3Forms key:** in the hidden `input[name="access_key"]` in `index.html`
