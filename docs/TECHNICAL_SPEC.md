# Technical Spec – Obsidian Tint Co.

## 1. Project Overview

A local business marketing site for Obsidian Tint Co., a window tinting shop in Charlotte, NC. The site is a single-page design with anchor-linked navigation, a quote request form, and strong local SEO requirements. No user accounts, no CMS, no dynamic backend.

---

## 2. Tech Stack

### Core
- **HTML5** – Semantic markup for SEO and accessibility
- **CSS3** – Custom stylesheet, no utility framework
- **Vanilla JavaScript** – Smooth scroll, mobile nav toggle, minor form UX enhancements

### Rationale
The site is a brochure/lead-gen page. A JavaScript framework (React, Vue, etc.) would add unnecessary build complexity and runtime overhead with no benefit. Vanilla HTML/CSS/JS gives the fastest load times and simplest maintenance.

### Future consideration
If a blog is added (recommended in `SEO_STRATEGY.md`), migrate to **Astro** — it outputs pure static HTML, supports Markdown-based blog posts, and has zero JS runtime by default.

---

## 3. External Dependencies (CDN, no build step)

| Dependency | Purpose | Source |
|---|---|---|
| Google Fonts | Typography | `fonts.googleapis.com` |
| Lucide Icons | UI icons (SVG) | `unpkg.com/lucide` via CDN |

No npm, no bundler, no build pipeline at launch.

---

## 4. Form Handling

The quote request form (fields: name, phone, email, vehicle type, package interest, windows needed, message) will be handled by a third-party form service — no backend required.

**Recommended service:** [Web3Forms](https://web3forms.com/) (free tier, no server-side code, spam protection included)  
**Fallback option:** [Formspree](https://formspree.io/)

Implementation: The `<form>` action points to the Web3Forms endpoint with an access key stored in a hidden input. Submissions are forwarded to the business email address.

---

## 5. Hosting & Deployment

**Platform:** [Netlify](https://netlify.com/) — free tier  
**Why:** Free SSL (HTTPS), global CDN, simple drag-and-drop or Git-based deploy, custom domain support.

**SSL:** Handled automatically by Netlify (Let's Encrypt). Site must be served over HTTPS per `SEO_STRATEGY.md`.

**Custom domain:** Domain is registered through **GoDaddy**. Do NOT transfer nameservers to Netlify. Instead, configure DNS in the GoDaddy DNS panel:
- Add an **A record** pointing `@` → Netlify's load balancer IP (provided in Netlify site settings under "Domain management")
- Add a **CNAME record** pointing `www` → your Netlify subdomain (e.g. `obsidian-tint.netlify.app`)
- Netlify will automatically provision the SSL certificate once DNS propagates (can take up to 24–48 hours)

---

## 6. File Structure

```
obsidian-tint/
├── index.html          ← full single-page site
├── css/
│   └── styles.css      ← all styles
├── js/
│   └── main.js         ← smooth scroll, mobile nav toggle, form UX
├── images/
│   ├── hero/           ← hero background or car photos
│   ├── gallery/        ← before/after tint job photos
│   └── logo/           ← logo variants
├── sitemap.xml         ← single-page sitemap, submitted to Google Search Console
├── robots.txt          ← allow all crawlers
└── docs/               ← planning and reference documents (not deployed)
```

---

## 7. Page Structure & Sections

All content lives in `index.html`. Sections use anchor IDs for nav linking and CTA scroll targets.

| Section | Anchor ID | Notes |
|---|---|---|
| Hero | `#hero` | H1, two CTAs (quote + call) |
| Why Choose Us | `#why-us` | 4 bullet value props |
| Packages | `#packages` | Carbon, Ceramic, Partial — prices TBD |
| Carbon vs Ceramic | `#comparison` | Simple comparison copy |
| How It Works | `#how-it-works` | 3-step process |
| Testimonials | `#reviews` | 3 placeholder reviews → replace with real Google reviews |
| Service Area | `#service-area` | Charlotte + nearby cities, embedded Google Map (address TBD) |
| Quote Form | `#quote` | Hero CTA and all "Get a Quote" buttons anchor here |
| Footer | — | NAP, nav links, copyright |

---

## 8. SEO Implementation

Refer to `SEO_STRATEGY.md` for full strategy. Technical implementation checklist:

- [ ] `<title>` tag: `Car Window Tinting in Charlotte, NC | Obsidian Tint Co.` (≤60 chars)
- [ ] `<meta name="description">` — 130–160 chars, includes city + CTA
- [ ] One `<h1>` per page matching primary keyword
- [ ] `<meta name="viewport" content="width=device-width, initial-scale=1">` for mobile
- [ ] `<link rel="canonical" href="https://yourdomain.com/">` once domain is set
- [ ] Open Graph tags (`og:title`, `og:description`, `og:image`) for social sharing
- [ ] `LocalBusiness` JSON-LD schema in `<head>` (template in `SEO_STRATEGY.md`)
- [ ] `sitemap.xml` generated and submitted to Google Search Console
- [ ] `robots.txt` — allow all crawlers
- [ ] All images have descriptive `alt` attributes
- [ ] Phone number uses `<a href="tel:+1704XXXXXXX">` for tap-to-call on mobile

---

## 9. Performance Guidelines

- Compress all images before committing (target: <200KB per image, use WebP where possible)
- No autoplay video on homepage
- Fonts loaded with `font-display: swap` to avoid render blocking
- Inline critical CSS in `<head>` if Lighthouse score needs improvement
- Target: **Lighthouse Performance score ≥ 90** on mobile

---

## 10. Professional Email

Email is hosted through **GoDaddy's email package** tied to the business domain (e.g. `quotes@obsidiantintco.com` or `info@obsidiantintco.com`).

- The contact info block on the site and footer should display this domain email, not a Gmail address — this builds trust and looks professional.
- The **Web3Forms** submission destination should be set to this domain email so quote requests land in the business inbox.
- Confirm the exact email address with the business owner before hardcoding it into the HTML.

---

## 11. Analytics

**Recommended:** Google Analytics 4 (free, integrates with Google Search Console)  
**Privacy-friendly alternative:** [Plausible](https://plausible.io/) (paid, no cookies, GDPR-compliant)

GA4 snippet goes in `<head>` before closing tag. Do not hardcode measurement IDs in public repos — add via Netlify environment variable or a config comment noting where to insert.

---

## 12. Placeholder Items (resolve before launch)

These are referenced throughout the wireframe and must be filled in before going live:

- [ ] Business phone number
- [ ] Business email address (GoDaddy domain email — confirm exact address, e.g. `quotes@obsidiantintco.com`)
- [ ] Business address + Google Maps embed code
- [ ] Business hours
- [ ] Carbon tint pricing (sedan, SUV, etc.)
- [ ] Ceramic tint pricing
- [ ] Film brand name(s)
- [ ] Available tint shade percentages
- [ ] Install time estimate
- [ ] Real customer testimonials (replace placeholders)
- [ ] Hero/gallery photos
- [ ] Logo file
- [ ] Domain name + Netlify DNS configuration
- [ ] Web3Forms access key (from account setup)
- [ ] GA4 measurement ID

---

## 13. Out of Scope (for now)

- Blog / articles (revisit after launch if SEO growth is a priority)
- Online booking / scheduling system
- Payment processing
- CMS (Contentful, Sanity, etc.)
- Any server-side code or database
