# Implementation Plan – Obsidian Tint Co.

This is the master build checklist for the Obsidian Tint Co. website. Each phase is ordered so that later phases build on earlier ones. Check items off as you go.

Reference docs: `INITIAL_WIREFRAME.md` · `TECHNICAL_SPEC.md` · `SEO_STRATEGY.md` · `LAUNCH_CHECKLIST.md`

---

## Phase 1 — Project Scaffolding

Set up the file structure, external dependencies, and local dev environment.

- [x] Create the project directory structure:
  ```
  obsidian-tint/
  ├── index.html
  ├── css/
  │   └── styles.css
  ├── js/
  │   └── main.js
  ├── images/
  │   ├── hero/
  │   ├── gallery/
  │   └── logo/
  ├── sitemap.xml
  ├── robots.txt
  └── docs/
  ```
- [x] Add Google Fonts link in `<head>` (Montserrat + Open Sans)
- [x] Add Lucide Icons CDN script (`unpkg.com/lucide`)
- [x] Add viewport meta tag: `<meta name="viewport" content="width=device-width, initial-scale=1">`
- [x] Confirm the site can be opened locally in a browser with no build step

---

## Phase 2 — HTML Structure (index.html)

Build out every section in `index.html` with semantic markup, correct heading hierarchy, and anchor IDs. Use placeholder text/images where real content isn't available yet.

### 2a. Head & Meta
- [x] `<title>` — `Car Window Tinting in Charlotte, NC | Obsidian Tint Co.`
- [x] `<meta name="description">` — 130–160 chars, includes Charlotte + CTA
- [x] Open Graph tags (`og:title`, `og:description`, `og:image`)
- [x] Canonical link (`<link rel="canonical">` — placeholder URL until domain is set)
- [x] LocalBusiness JSON-LD schema block (template from `SEO_STRATEGY.md` §8.1)

### 2b. Navigation
- [x] Sticky/fixed top nav with logo + anchor links: `#hero`, `#why-us`, `#packages`, `#reviews`, `#quote`
- [x] Mobile hamburger menu (markup + toggle button; JS wired in Phase 4)
- [x] "Call Now" button in nav (tap-to-call `<a href="tel:">`, phone number TBD)

### 2c. Sections (in page order)

| # | Section | Anchor ID | Key elements |
|---|---------|-----------|--------------|
| 1 | **Hero** | `#hero` | H1 ("Car Window Tinting in Charlotte, NC"), sub-headline, body paragraph, two CTAs ("Get a Free Quote" → `#quote`, "Call Now" → `tel:`) |
| 2 | **Why Choose Us** | `#why-us` | Section heading, 4 value-prop cards/bullets (Affordable, Experience, Quality Films, Local Service) |
| 3 | **Packages** | `#packages` | Section heading, 3 sub-sections (Carbon, Ceramic, Partial) with H3s, price placeholders, CTA linking to `#quote` |
| 4 | **Carbon vs Ceramic** | `#comparison` | Side-by-side or stacked comparison block, plain-English copy from wireframe |
| 5 | **How It Works** | `#how-it-works` | 3-step numbered process (Quote → Shade → Drop Off) |
| 6 | **Testimonials** | `#reviews` | 3 placeholder review cards (replace before launch) |
| 7 | **Service Area** | `#service-area` | Charlotte + nearby cities copy, Google Maps embed placeholder |
| 8 | **Quote Form** | `#quote` | Form fields per wireframe (name, phone, email, vehicle type, package interest, windows needed, message), submit button, contact info block beside/above form |
| 9 | **Footer** | — | NAP (name, address, phone), nav links, copyright, social links if applicable |

- [x] Hero section built
- [x] Why Choose Us section built
- [x] Packages section built
- [x] Carbon vs Ceramic section built
- [x] How It Works section built
- [x] Testimonials section built
- [x] Service Area section built
- [x] Quote Form section built (form markup only — submission wired in Phase 5)
- [ ] Footer built

---

## Phase 3 — Styling (styles.css)

Design a clean, modern, mobile-first layout. No CSS framework — custom CSS only.

### 3a. Foundations
- [x] CSS reset / normalize
- [x] Define CSS custom properties (colors, fonts, spacing, border-radius) — establish brand palette (dark/obsidian tones, accent color — confirm with owner)
- [x] Base typography styles (body, headings, links)
- [x] Utility classes if needed (container widths, text alignment, etc.)

### 3b. Component Styles
- [x] Navigation (desktop + mobile hamburger menu)
- [x] Hero section (background image/overlay, CTA buttons)
- [x] Value-prop cards (Why Choose Us)
- [x] Package cards (Packages section)
- [x] Comparison block (Carbon vs Ceramic)
- [x] Numbered steps (How It Works)
- [x] Testimonial cards
- [x] Service area + map embed
- [x] Quote form + contact info block
- [x] Footer

### 3c. Responsive Design
- [x] Mobile-first base styles
- [x] Tablet breakpoint (~768px)
- [x] Desktop breakpoint (~1024px)
- [x] Test: contact info block stacks above form on mobile (per wireframe note)
- [x] Test: phone number is prominent and tap-to-call on mobile
- [x] Test: all buttons and form inputs are easily tappable (min 44×44px touch targets)

### 3d. Typography & Fonts
- [x] Google Fonts loaded with `font-display: swap`
- [x] Heading and body font pairings applied

---

## Phase 4 — JavaScript (main.js)

Minimal vanilla JS — no frameworks.

- [ ] Smooth scroll for all anchor links (`#quote`, `#packages`, etc.)
- [ ] Mobile nav hamburger toggle (open/close menu)
- [ ] Active nav link highlighting on scroll (optional, nice-to-have)
- [ ] Basic client-side form validation (required fields: name, phone) with user-friendly error messages
- [ ] Close mobile nav on anchor link click

---

## Phase 5 — Form Submission

Wire the quote form to a third-party service so submissions reach the business inbox.

- [x] Create a Web3Forms account (or Formspree as fallback)
- [x] Get the access key and add it as a hidden `<input>` in the form
- [x] Set the form `action` to the Web3Forms endpoint
- [x] Set the submission destination email (domain email, e.g. `quotes@obsidiantintco.com` — confirm with owner)
- [x] Add honeypot / spam protection field (Web3Forms provides this)
- [x] Test: submit the form and confirm the email arrives
- [x] Add a success/thank-you message or redirect after submission

---

## Phase 6 — SEO & Technical Finalization

Implement everything from `SEO_STRATEGY.md` and `LAUNCH_CHECKLIST.md`.

### 6a. On-Page SEO
- [x] Verify H1 is set and matches primary keyword
- [x] Verify primary keyword appears in first 1–2 paragraphs
- [x] Verify all images have descriptive `alt` attributes (no `<img>` tags yet — revisit when real photos are added)
- [x] Verify phone number uses `<a href="tel:+1704XXXXXXX">` (updated all instances to E.164 format: `tel:+19804438393`)
- [x] Verify Charlotte + nearby cities are mentioned naturally in copy

### 6b. Technical SEO
- [x] `sitemap.xml` created (single URL entry for `/`)
- [x] `robots.txt` created (`User-agent: * / Disallow:`)
- [x] Canonical URL updated to final domain (`https://obsidiantint.co/`)
- [x] JSON-LD schema updated with real NAP, hours, and geo coordinates (14224 Crown Harbor Dr, Charlotte NC 28278 · Mo-Su 08:00-18:00 · 35.1212425, -81.0291926)

### 6c. Performance
- [ ] Compress all images (<200KB each, prefer WebP)
- [x] No autoplay video (no `<video>` elements in the page)
- [x] Fonts use `font-display: swap` (Google Fonts URL includes `&display=swap`)
- [x] Run Lighthouse audit — target **≥ 90 Performance on mobile**
- [] Inline critical CSS if Lighthouse flags render-blocking resources

---

## Phase 7 — Content & Assets (Owner Input Required)

These items require information or assets from the business owner. Nothing ships without them.

- [x] Business phone number
- [x] Business email address (GoDaddy domain email — confirm exact address)
- [x] Business address + Google Maps embed code
- [x] Business hours
- [x] Carbon tint pricing (sedan, SUV, etc.)
- [x] Ceramic tint pricing
- [x] Film brand name(s)
- [x] Available tint shade percentages (e.g. 5%, 20%, 35%, 50%)
- [x] Typical install time estimate
- [x] Real customer testimonials (replace the 3 placeholders)
- [x] Hero image(s) and gallery photos (before/after tint jobs)
- [x] Logo file (SVG preferred + PNG fallback)

---

## Phase 8 — Hosting & Deployment

Get the site live on Netlify with the custom domain.

- [x] Create a Netlify account and new site
- [x] Deploy the site (drag-and-drop or connect Git repo)
- [x] Verify the site works on the `.netlify.app` subdomain
- [x] In GoDaddy DNS panel: add **A record** (`@` → Netlify load balancer IP)
- [x] In GoDaddy DNS panel: add **CNAME record** (`www` → `obsidian-tint.netlify.app`)
- [x] Wait for DNS propagation (up to 24–48 hrs)
- [x] Verify Netlify auto-provisions SSL certificate (HTTPS working)
- [x] Update canonical URL, OG tags, and JSON-LD schema with final production domain

---

## Phase 9 — Analytics & Search Console

- [x] Set up Google Analytics 4 property
- [x] Add GA4 snippet to `<head>` (use Netlify env variable or config comment for measurement ID)
- [x] Set up Google Search Console and verify ownership
- [x] Submit `sitemap.xml` to Search Console
- [ ] Set up Google Business Profile (category: "Window tinting service", add URL, hours, services, photos)

---

## Phase 10 — Pre-Launch QA

Final checks before going live.

### Functional
- [x] All anchor links scroll to correct sections
- [x] Mobile nav opens, closes, and links work
- [x] Quote form submits successfully and email is received
- [x] Tap-to-call works on mobile
- [x] Google Maps embed loads correctly (removed from final design)

### Visual / Responsive
- [x] Test on iPhone (Safari), Android (Chrome), desktop (Chrome, Firefox, Safari)
- [x] No horizontal overflow or broken layouts at any viewport
- [x] All placeholder content has been replaced with real content

### SEO / Technical
- [x] Each section has correct heading hierarchy (H1 → H2 → H3)
- [x] Meta title and description render correctly in browser tab and social previews
- [x] JSON-LD schema validates (use Google's Rich Results Test)
- [x] `sitemap.xml` is accessible at `/sitemap.xml`
- [x] `robots.txt` is accessible at `/robots.txt`
- [x] HTTPS is enforced (HTTP redirects to HTTPS)
- [x] Lighthouse mobile score ≥ 90

### Content
- [x] NAP is consistent across footer, contact block, and Google Business Profile
- [x] All prices, hours, and contact info are accurate
- [x] No `[ADD ... LATER]` placeholder text remains anywhere on the page
- [x] Testimonials are real (or clearly marked as coming soon)

---

## Post-Launch

- [ ] Monitor Google Search Console for indexing and crawl errors
- [ ] Collect real Google reviews and update testimonials section
- [ ] Consider adding 3–5 blog articles for long-tail SEO (see `SEO_STRATEGY.md` §6.2)
- [ ] Re-run Lighthouse quarterly and address any regressions
