# Implementation Plan – Obsidian Tint Co.

This is the master build checklist for the Obsidian Tint Co. website. Each phase is ordered so that later phases build on earlier ones. Check items off as you go.

Reference docs: `INITIAL_WIREFRAME.md` · `TECHNICAL_SPEC.md` · `SEO_STRATEGY.md` · `LAUNCH_CHECKLIST.md`

---

## Phase 1 — Project Scaffolding

Set up the file structure, external dependencies, and local dev environment.

- [ ] Create the project directory structure:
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
- [ ] Add Google Fonts link in `<head>` (choose 1–2 fonts that fit the brand — confirm with owner)
- [ ] Add Lucide Icons CDN script (`unpkg.com/lucide`)
- [ ] Add viewport meta tag: `<meta name="viewport" content="width=device-width, initial-scale=1">`
- [ ] Confirm the site can be opened locally in a browser with no build step

---

## Phase 2 — HTML Structure (index.html)

Build out every section in `index.html` with semantic markup, correct heading hierarchy, and anchor IDs. Use placeholder text/images where real content isn't available yet.

### 2a. Head & Meta
- [ ] `<title>` — `Car Window Tinting in Charlotte, NC | Obsidian Tint Co.`
- [ ] `<meta name="description">` — 130–160 chars, includes Charlotte + CTA
- [ ] Open Graph tags (`og:title`, `og:description`, `og:image`)
- [ ] Canonical link (`<link rel="canonical">` — placeholder URL until domain is set)
- [ ] LocalBusiness JSON-LD schema block (template from `SEO_STRATEGY.md` §8.1)

### 2b. Navigation
- [ ] Sticky/fixed top nav with logo + anchor links: `#hero`, `#why-us`, `#packages`, `#reviews`, `#quote`
- [ ] Mobile hamburger menu (markup + toggle button; JS wired in Phase 4)
- [ ] "Call Now" button in nav (tap-to-call `<a href="tel:">`, phone number TBD)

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

- [ ] Hero section built
- [ ] Why Choose Us section built
- [ ] Packages section built
- [ ] Carbon vs Ceramic section built
- [ ] How It Works section built
- [ ] Testimonials section built
- [ ] Service Area section built
- [ ] Quote Form section built (form markup only — submission wired in Phase 5)
- [ ] Footer built

---

## Phase 3 — Styling (styles.css)

Design a clean, modern, mobile-first layout. No CSS framework — custom CSS only.

### 3a. Foundations
- [ ] CSS reset / normalize
- [ ] Define CSS custom properties (colors, fonts, spacing, border-radius) — establish brand palette (dark/obsidian tones, accent color — confirm with owner)
- [ ] Base typography styles (body, headings, links)
- [ ] Utility classes if needed (container widths, text alignment, etc.)

### 3b. Component Styles
- [ ] Navigation (desktop + mobile hamburger menu)
- [ ] Hero section (background image/overlay, CTA buttons)
- [ ] Value-prop cards (Why Choose Us)
- [ ] Package cards (Packages section)
- [ ] Comparison block (Carbon vs Ceramic)
- [ ] Numbered steps (How It Works)
- [ ] Testimonial cards
- [ ] Service area + map embed
- [ ] Quote form + contact info block
- [ ] Footer

### 3c. Responsive Design
- [ ] Mobile-first base styles
- [ ] Tablet breakpoint (~768px)
- [ ] Desktop breakpoint (~1024px)
- [ ] Test: contact info block stacks above form on mobile (per wireframe note)
- [ ] Test: phone number is prominent and tap-to-call on mobile
- [ ] Test: all buttons and form inputs are easily tappable (min 44×44px touch targets)

### 3d. Typography & Fonts
- [ ] Google Fonts loaded with `font-display: swap`
- [ ] Heading and body font pairings applied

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

- [ ] Create a Web3Forms account (or Formspree as fallback)
- [ ] Get the access key and add it as a hidden `<input>` in the form
- [ ] Set the form `action` to the Web3Forms endpoint
- [ ] Set the submission destination email (domain email, e.g. `quotes@obsidiantintco.com` — confirm with owner)
- [ ] Add honeypot / spam protection field (Web3Forms provides this)
- [ ] Test: submit the form and confirm the email arrives
- [ ] Add a success/thank-you message or redirect after submission

---

## Phase 6 — SEO & Technical Finalization

Implement everything from `SEO_STRATEGY.md` and `LAUNCH_CHECKLIST.md`.

### 6a. On-Page SEO
- [ ] Verify H1 is set and matches primary keyword
- [ ] Verify primary keyword appears in first 1–2 paragraphs
- [ ] Verify all images have descriptive `alt` attributes
- [ ] Verify phone number uses `<a href="tel:+1704XXXXXXX">`
- [ ] Verify Charlotte + nearby cities are mentioned naturally in copy

### 6b. Technical SEO
- [ ] `sitemap.xml` created (single URL entry for `/`)
- [ ] `robots.txt` created (`User-agent: * / Disallow:`)
- [ ] Canonical URL updated to final domain
- [ ] JSON-LD schema updated with real NAP, hours, and geo coordinates

### 6c. Performance
- [ ] Compress all images (<200KB each, prefer WebP)
- [ ] No autoplay video
- [ ] Fonts use `font-display: swap`
- [ ] Run Lighthouse audit — target **≥ 90 Performance on mobile**
- [ ] Inline critical CSS if Lighthouse flags render-blocking resources

---

## Phase 7 — Content & Assets (Owner Input Required)

These items require information or assets from the business owner. Nothing ships without them.

- [ ] Business phone number
- [ ] Business email address (GoDaddy domain email — confirm exact address)
- [ ] Business address + Google Maps embed code
- [ ] Business hours
- [ ] Carbon tint pricing (sedan, SUV, etc.)
- [ ] Ceramic tint pricing
- [ ] Film brand name(s)
- [ ] Available tint shade percentages (e.g. 5%, 20%, 35%, 50%)
- [ ] Typical install time estimate
- [ ] Real customer testimonials (replace the 3 placeholders)
- [ ] Hero image(s) and gallery photos (before/after tint jobs)
- [ ] Logo file (SVG preferred + PNG fallback)

---

## Phase 8 — Hosting & Deployment

Get the site live on Netlify with the custom domain.

- [ ] Create a Netlify account and new site
- [ ] Deploy the site (drag-and-drop or connect Git repo)
- [ ] Verify the site works on the `.netlify.app` subdomain
- [ ] In GoDaddy DNS panel: add **A record** (`@` → Netlify load balancer IP)
- [ ] In GoDaddy DNS panel: add **CNAME record** (`www` → `obsidian-tint.netlify.app`)
- [ ] Wait for DNS propagation (up to 24–48 hrs)
- [ ] Verify Netlify auto-provisions SSL certificate (HTTPS working)
- [ ] Update canonical URL, OG tags, and JSON-LD schema with final production domain

---

## Phase 9 — Analytics & Search Console

- [ ] Set up Google Analytics 4 property
- [ ] Add GA4 snippet to `<head>` (use Netlify env variable or config comment for measurement ID)
- [ ] Set up Google Search Console and verify ownership
- [ ] Submit `sitemap.xml` to Search Console
- [ ] Set up Google Business Profile (category: "Window tinting service", add URL, hours, services, photos)

---

## Phase 10 — Pre-Launch QA

Final checks before going live.

### Functional
- [ ] All anchor links scroll to correct sections
- [ ] Mobile nav opens, closes, and links work
- [ ] Quote form submits successfully and email is received
- [ ] Tap-to-call works on mobile
- [ ] Google Maps embed loads correctly

### Visual / Responsive
- [ ] Test on iPhone (Safari), Android (Chrome), desktop (Chrome, Firefox, Safari)
- [ ] No horizontal overflow or broken layouts at any viewport
- [ ] All placeholder content has been replaced with real content

### SEO / Technical
- [ ] Each section has correct heading hierarchy (H1 → H2 → H3)
- [ ] Meta title and description render correctly in browser tab and social previews
- [ ] JSON-LD schema validates (use Google's Rich Results Test)
- [ ] `sitemap.xml` is accessible at `/sitemap.xml`
- [ ] `robots.txt` is accessible at `/robots.txt`
- [ ] HTTPS is enforced (HTTP redirects to HTTPS)
- [ ] Lighthouse mobile score ≥ 90

### Content
- [ ] NAP is consistent across footer, contact block, and Google Business Profile
- [ ] All prices, hours, and contact info are accurate
- [ ] No `[ADD ... LATER]` placeholder text remains anywhere on the page
- [ ] Testimonials are real (or clearly marked as coming soon)

---

## Post-Launch

- [ ] Monitor Google Search Console for indexing and crawl errors
- [ ] Collect real Google reviews and update testimonials section
- [ ] Consider adding 3–5 blog articles for long-tail SEO (see `SEO_STRATEGY.md` §6.2)
- [ ] Re-run Lighthouse quarterly and address any regressions
