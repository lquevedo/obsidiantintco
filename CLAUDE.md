# Obsidian Tint Co. — Agent Context

Static lead-gen site for a Charlotte, NC automotive window tinting business. Live at obsidiantint.co. Deployed via Netlify; any push to `main` triggers a deploy.

## Key Files

| File | Role |
|---|---|
| `index.html` | Homepage — all main sections. Source of truth for prices, business info, nav, footer |
| `carbon-window-tint-charlotte.html` | Carbon tint service page. Pattern for future service pages (`.service-*` styles) |
| `ceramic-window-tint-charlotte.html` | Ceramic tint service page, same structure |
| `blog/index.html` | Blog listing page |
| `blog/*.html` | Blog posts, one file each |
| `css/styles.css` | All styles — BEM, CSS custom properties |
| `js/main.js` | Nav toggle, smooth scroll, Lucide init, form UX, GA4 lead events (loaded on every page) |
| `js/vehicles.js` | Make/model data for the quote form (homepage only) |
| `netlify.toml` | Returns 404 for internal files (docs, scripts, config) |
| `scripts/check.py` | Consistency checks — run after every change |
| `sitemap.xml` | Update when adding new pages |
| `docs/DESIGN_SYSTEM.md` | Read before touching any UI |
| `docs/PAGE_TEMPLATE.md` | Copy-paste scaffold for new HTML pages |
| `docs/SEO_STRATEGY.md` | Keyword map, local signals, technical checklist |

## Verify Every Change

```bash
python3 scripts/check.py
```

Must pass before a change is done. A Claude Code Stop hook (`.claude/settings.json`) and a GitHub Action (`.github/workflows/check.yml`) also run it. It checks local links and anchors, business info, prices, nav/footer sync, sitemap, raw CSS colors and image sizes. It does not check layout: view UI changes at mobile, 768px and 1024px widths.

## Git Workflow

- Work on a branch and open a pull request. A push to `main` goes live immediately.
- Never commit to, push to or merge into `main` unless the user asks for it.

## Change Map — "Change X, Also Touch Y"

There is no templating, so shared content is copied by hand.

| Changing | Also update |
|---|---|
| Package price | `index.html` cards, `carbon-window-tint-charlotte.html` and `ceramic-window-tint-charlotte.html` (text, cards, table, meta description, `Service` JSON-LD), `blog/carbon-vs-ceramic-tint.html` (body text and table), example in `docs/SEO_STRATEGY.md` |
| Nav or footer link | `index.html`, both service pages, every `blog/*.html`, `docs/PAGE_TEMPLATE.md`. Subpages use `/#id`, homepage uses `#id` |
| Phone, email, address, hours | All pages (visible text and JSON-LD), `docs/PAGE_TEMPLATE.md`, `README.md`, this file |
| FAQ answer | Visible FAQ and the `FAQPage` JSON-LD, both in `index.html`. `carbon-window-tint-charlotte.html` and `ceramic-window-tint-charlotte.html` repeat some answers |
| New internal file or folder | Block it in `netlify.toml`; the whole repo is published |
| New blog post | Copy the newest post, add a card to `blog/index.html`, add URL to `sitemap.xml` |
| Section ID | Nav and footer links on all pages, CTA links, table below |
| Quote form field | `ERROR_MESSAGES` and validation in `js/main.js` if required |
| Design token | `:root` in `css/styles.css`, table in `docs/DESIGN_SYSTEM.md` |

Known differences, not mistakes:
- Only the homepage has the promo banner. Subpages have a `.nav__cta` call button instead.
- The footer shows "Charlotte, NC", not the street address. The street address is in JSON-LD only.

## Hard Constraints

- No npm, no build step, no frameworks. CDN only (Lucide, Google Fonts).
- Never hardcode raw color/spacing values — always use CSS custom properties. Only exception: colors inside SVG data URIs.
- CSS naming: BEM (`block__element--modifier`). No utility classes except `.container`, `.btn`, `.btn--primary`, `.btn--outline`, `.section-heading`, `.section-subheading`.
- New CSS goes above the `@media` breakpoint blocks in `styles.css` — breakpoints must remain last.
- Images: WebP + `<picture>` fallback, `loading="lazy"` below fold, <200KB each.
- Icons: Lucide via `data-lucide="icon-name"`, always `aria-hidden="true"`.
- Two breakpoints only: `768px` (tablet) and `1024px` (wide desktop).

## Current Section Inventory (`index.html`)

The fixed promo banner (`.promo-banner`) sits between the header and `<main>`.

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
2. Add HTML to `index.html` using the section scaffold in `docs/DESIGN_SYSTEM.md` § 2.1.
3. Add CSS to `styles.css` in a new block comment section, above the first `@media` block.
4. If a new nav link is needed: update the header `<nav>` and footer `<nav>` on every page (see Change Map).
5. If a new page: start from `docs/PAGE_TEMPLATE.md`, update `sitemap.xml`.
6. Run `python3 scripts/check.py`.

## Business Info (use for copy/schema/NAP)

- **Name:** Obsidian Tint Co.
- **Phone:** 980-443-8393 / `tel:+19804438393`
- **Email:** alex@obsidiantint.co
- **Address:** 14224 Crown Harbor Dr, Charlotte, NC 28278
- **Hours:** Mon–Sun 8:00 AM – 6:00 PM
- **GA4 ID:** G-DXF92P4R8P
- **Web3Forms key:** in the hidden `input[name="access_key"]` in `index.html`
