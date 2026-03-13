# Developer Implementation Checklist — Obsidian Tint Co.

> Technical tasks for building out new sections and improvements on obsidiantint.co. Each task includes implementation notes, file locations, and acceptance criteria. Check off items as you complete them.
>
> **Tech stack:** Static HTML, CSS custom properties, Lucide icons (CDN), vanilla JS, Web3Forms, Google Analytics
>
> **File structure:**
> ```
> index.html       ← all sections live here
> css/styles.css   ← all styles
> js/main.js       ← smooth scroll, mobile nav, form UX, Lucide init
> ```

---

## 1. Full Street Address + Google Maps Embed

**Why first:** Blocks citation building and weakens local SEO signals until it's done. Footer currently just says "Charlotte, NC."

### Tasks

- [ ] Get the exact street address from Alex — must match Google Business Profile exactly
- [ ] **Footer:** Replace "Charlotte, NC" with full street address in the `.site-footer` brand block
- [ ] **Quote contact block:** Add full street address to the `quote-contact` section (alongside phone, email, hours)
- [ ] **Service area section:** Uncomment the Google Maps `<iframe>` embed in `#service-area` and insert the correct embed URL
  - Generate embed URL: Google Maps → Search address → Share → Embed a map → Copy `<iframe>`
  - Add `loading="lazy"` and `title="Obsidian Tint Co. location in Charlotte, NC"` to the iframe for performance and accessibility
- [ ] **Schema:** Update the `AutomotiveBusiness` JSON-LD in `<head>` to include full `address` object:
  ```json
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "[STREET ADDRESS]",
    "addressLocality": "Charlotte",
    "addressRegion": "NC",
    "postalCode": "[ZIP]",
    "addressCountry": "US"
  }
  ```
- [ ] Verify NAP (name, address, phone) is identical in: footer, quote contact block, schema JSON-LD, and the Google Maps listing

### Acceptance Criteria
- Full address visible in footer and quote section on all breakpoints
- Google Map renders in service area section with correct pin location
- Schema validates at https://validator.schema.org/ with complete address
- `loading="lazy"` on map iframe confirmed (check page speed impact)

---

## 2. FAQ Section + FAQPage Schema

**Where it goes:** New `#faq` section between `#reviews` and `#service-area`

### Tasks

- [ ] **HTML:** Add new section to `index.html` with anchor ID `#faq`
  ```html
  <section id="faq" class="faq">
    <div class="container">
      <h2>Frequently Asked Questions</h2>
      <p class="section-subtitle">Common questions about window tinting in Charlotte.</p>
      <div class="faq__list">
        <!-- Accordion items here -->
      </div>
    </div>
  </section>
  ```
- [ ] **Accordion markup:** Use `<details>` / `<summary>` elements for each Q&A (native HTML, no JS needed, accessible by default)
  ```html
  <details class="faq__item">
    <summary class="faq__question">How much does window tinting cost in Charlotte?</summary>
    <div class="faq__answer">
      <p>Our carbon tint packages start at $180 for sedans and our ceramic tint starts at $280...</p>
    </div>
  </details>
  ```
- [ ] **Questions to include:**
  - [ ] How much does window tinting cost in Charlotte?
  - [ ] What are the window tint laws in North Carolina?
  - [ ] How long does window tinting take?
  - [ ] Carbon vs ceramic tint — which should I get?
  - [ ] Will window tint mess with my phone or GPS?
  - [ ] How long does window tint last?
  - [ ] Do you offer mobile window tinting in Charlotte?
  - [ ] How do I care for new window tint?
- [ ] **CSS:** Style the accordion in `styles.css` — match the existing section design language (dark background, white text, consistent spacing). Add smooth open/close transition if desired.
- [ ] **Schema:** Add `FAQPage` JSON-LD in `<head>` alongside existing `AutomotiveBusiness` schema. Use a separate `<script type="application/ld+json">` block:
  ```json
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How much does window tinting cost in Charlotte?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our carbon tint packages start at $180 for sedans..."
        }
      }
    ]
  }
  ```
- [ ] **Nav:** Add "FAQ" link to the main navigation and footer nav if desired (optional — could crowd the nav)
- [ ] Validate schema at https://search.google.com/test/rich-results

### Acceptance Criteria
- All 8 FAQ items render with working accordion behavior (no JS required)
- FAQPage schema passes Google Rich Results Test
- Section is responsive and matches site design language
- Accordion is keyboard-accessible (native `<details>` handles this)

---

## 3. Expanded Service Area

**Where:** Update existing `#service-area` section in `index.html`

### Tasks

- [ ] Add the following cities to the service area grid (each with `map-pin` Lucide icon, matching existing markup pattern):
  - [ ] Indian Trail, NC
  - [ ] Pineville, NC
  - [ ] Mooresville, NC
  - [ ] Kannapolis, NC
  - [ ] Cornelius, NC
  - [ ] Waxhaw, NC
  - [ ] Rock Hill, SC
  - [ ] Stallings, NC
  - [ ] Monroe, NC
- [ ] Write a natural sentence or two for each city below the grid. Example: "We regularly tint cars for drivers coming from Indian Trail — it's a quick drive to our shop, or we can come to you."
- [ ] **CSS:** Adjust the grid layout to accommodate 15 cities (currently 6). Consider a 3-column or 4-column grid on desktop, 2-column on tablet, single column on mobile.
- [ ] Update `sitemap.xml` if you add any new pages (not needed if content stays on `index.html`)

### Acceptance Criteria
- All 15 cities listed and visible on all breakpoints
- Grid layout doesn't break at any screen width
- Each city has a natural-language sentence (not just a name in a list)
- Rock Hill, SC clearly marked as SC (not NC)

---

## 4. Before/After Photo Gallery

**Where:** New `#gallery` section. Suggested placement: between `#how-it-works` and `#reviews`, or between `#reviews` and `#service-area`.

### Tasks

- [ ] Get 6–12 before/after photos from Alex (high quality, good lighting, variety of vehicles)
- [ ] **Image processing:**
  - Compress all images to <200KB each
  - Convert to WebP with PNG/JPG fallback using `<picture>` element
  - Resize to reasonable display dimensions (e.g., 800px wide max)
  - Save to `images/gallery/`
- [ ] **HTML:** Add new section to `index.html`:
  ```html
  <section id="gallery" class="gallery">
    <div class="container">
      <h2>Our Work</h2>
      <p class="section-subtitle">Recent tint jobs on cars in the Charlotte area.</p>
      <div class="gallery__grid">
        <!-- Gallery items -->
      </div>
    </div>
  </section>
  ```
- [ ] **Alt text:** Write descriptive, keyword-rich alt text for every image. Pattern: `"[tint type] window tint on [color] [make] [model] in Charlotte NC"`. Examples:
  - `"ceramic window tint on black Honda Accord sedan in Charlotte NC"`
  - `"carbon window tint on white Toyota RAV4 SUV — before and after"`
- [ ] **CSS:** Grid layout for the gallery. Consider a simple CSS Grid with `auto-fill` and `minmax()` for responsive behavior. Optional: lightbox on click (could use a simple CSS-only modal or a small vanilla JS lightbox — keep it lightweight).
- [ ] **Lazy loading:** Add `loading="lazy"` to all gallery images
- [ ] **Nav:** Optionally add "Gallery" or "Our Work" to the main navigation

### Acceptance Criteria
- At least 6 photos displayed in a responsive grid
- All images <200KB, WebP format with fallback
- All images have descriptive alt text (no generic "photo1" type alt text)
- Images lazy load (verify with DevTools Network tab)
- Gallery renders cleanly on mobile, tablet, and desktop

---

## 5. Meta Description Update (Quick Win)

**Why:** Current meta description doesn't mention pricing. Pricing in search snippets drives higher CTR, especially when undercutting competitors ($180 vs $299+ for Window Tint CLT).

### Tasks

- [ ] Update `<meta name="description">` in `<head>` of `index.html`. Suggested copy (keep within 130–160 characters):
  ```
  Professional car window tinting in Charlotte, NC. Carbon tint from $180, ceramic from $280. Drop off or mobile service. Get a free quote today.
  ```
  Character count: ~139 characters — within the target range.
- [ ] Update the `og:description` Open Graph tag to match
- [ ] Verify in Google Search Console that the new description is picked up after next crawl

### Acceptance Criteria
- Meta description includes pricing and is within 130–160 characters
- OG description matches
- No duplicate meta description tags in `<head>`

---

## 6. NC Tint Law Content Section

**Where:** New `#tint-laws` section. Suggested placement: after `#comparison` (carbon vs ceramic) and before `#how-it-works`. Alternatively, fold it into the FAQ answers for the tint law question.

### Tasks

- [ ] **Research:** Confirm current NC tint law limits (verify these are still accurate):
  - Front side windows: must allow 35%+ VLT
  - Rear side windows: 35%+ VLT
  - Rear window: 35%+ VLT
  - Windshield: non-reflective tint allowed above the AS-1 line
  - Medical exemptions exist
- [ ] **HTML:** Add section to `index.html`:
  ```html
  <section id="tint-laws" class="tint-laws">
    <div class="container">
      <h2>North Carolina Window Tint Laws</h2>
      <p class="section-subtitle">We'll help you pick a shade that looks good and keeps you legal.</p>
      <!-- 3-5 paragraphs of content -->
      <!-- Optional: simple table showing legal limits by window position -->
    </div>
  </section>
  ```
- [ ] **Content:** Write 3–5 short paragraphs. Keep the tone consistent with the rest of the site (plain English, no legalese). Include a CTA like "Not sure what's legal for your car? We'll walk you through it when you get a quote."
- [ ] **Optional table:** Simple table showing window position vs. legal VLT percentage. Style with existing table patterns or keep it minimal.
- [ ] **Nav:** Consider adding to footer nav but probably not the main nav (don't want to crowd it)

### Acceptance Criteria
- Content is accurate per current NC law (double-check before publishing)
- Section matches site design language
- Includes at least one internal CTA linking to `#quote`
- Responsive on all breakpoints

---

## 7. Instagram Link in Footer

**Quick win — 5 minutes.**

### Tasks

- [ ] Add Instagram icon link to the footer brand block, near the phone and email
- [ ] Use Lucide `instagram` icon (already loaded via CDN)
- [ ] Link to `https://www.instagram.com/obsidiantint/`
- [ ] Add `target="_blank"` and `rel="noopener noreferrer"` to the link
- [ ] Style to match existing footer link/icon patterns

### Acceptance Criteria
- Instagram icon visible in footer on all breakpoints
- Link opens in new tab
- Icon matches visual weight of existing phone/email icons

---

## 8. "What to Expect on Install Day" Section

**Where:** New section. Suggested placement: after `#how-it-works` and before `#reviews` (or before the gallery if you add one).

### Tasks

- [ ] **HTML:** Add section to `index.html` with anchor ID `#install-day`
- [ ] **Content from wireframe:** Use the auto tinting page wireframe content as a starting point:
  - Typical timeframe (get estimate from Alex)
  - Prep process (glass cleaning, film fitting)
  - Aftercare instructions (how long to keep windows up, how to clean, what's normal during curing)
- [ ] **Layout:** Consider a simple 3-card layout similar to "How It Works" or a straightforward prose section. Icons from Lucide could work well here (e.g., `clock`, `sparkles`, `shield-check`).
- [ ] **CTA:** End with a link to `#quote`

### Acceptance Criteria
- Content covers prep, install, and aftercare
- Matches site design language
- Responsive on all breakpoints
- Includes at least one CTA to `#quote`

---

## 9. Blog Setup (Minimal — No Framework Needed)

**Approach:** Static HTML pages. No Astro migration needed yet. Keep it simple.

### Tasks

- [ ] Create `blog/` directory in project root
- [ ] Create `blog/index.html` — simple listing page with links to individual posts
- [ ] Create first post: `blog/nc-window-tint-laws-2026.html`
  - Can reuse/expand the NC tint law section content
  - Include full site header and footer (copy from `index.html` or use a shared include if you set up a simple build step later)
- [ ] Add consistent `<head>` content to all blog pages: meta tags, OG tags, canonical URL, schema
- [ ] Add "Blog" link to footer nav (and optionally main nav)
- [ ] Update `sitemap.xml` to include new blog URLs
- [ ] Update `robots.txt` if needed (should already allow all crawlers)

### File Structure After Blog
```
obsidian-tint/
├── index.html
├── blog/
│   ├── index.html                        ← blog listing page
│   ├── nc-window-tint-laws-2026.html     ← first post
│   └── carbon-vs-ceramic-tint.html       ← second post (when ready)
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── images/
│   ├── hero/
│   ├── gallery/
│   └── logo/
├── sitemap.xml
└── robots.txt
```

### Acceptance Criteria
- Blog listing page renders with at least one post link
- Individual post pages have full meta tags, OG tags, and canonical URLs
- Blog pages share the same header/footer as the main site
- Sitemap updated and validated
- Navigation includes a link to the blog

---

## 10. Schema Markup Enhancements

### Tasks

- [ ] **Review existing schema:** Audit the current `AutomotiveBusiness` JSON-LD in `<head>`. Make sure it includes all available fields:
  - `name`, `url`, `telephone`, `email`
  - `address` (full — see task #1)
  - `openingHours` (e.g., `"Mo-Su 08:00-18:00"`)
  - `priceRange` (e.g., `"$$"` or `"$180-$280"`)
  - `image` (logo URL)
  - `sameAs` (array of social links — add Instagram URL)
  - `areaServed` (list of cities)
  - `geo` (latitude/longitude of shop location)
- [ ] **Add FAQPage schema** (covered in task #2 above)
- [ ] **Add Review/AggregateRating schema** if you have enough Google reviews to justify it (optional — Google sometimes pulls this automatically from GBP)
- [ ] **Validate all schema** at https://validator.schema.org/ and https://search.google.com/test/rich-results

### Acceptance Criteria
- All schema validates with no errors
- FAQPage schema earns rich results (check in Google Search Console after crawl)
- No warnings for missing recommended fields

---

## Performance Checklist (Run After Each Major Change)

After adding new sections, images, or scripts, run through this:

- [ ] **Lighthouse audit:** Mobile performance score ≥ 90
- [ ] **Image sizes:** All images <200KB, WebP format preferred
- [ ] **Lazy loading:** All below-the-fold images have `loading="lazy"`
- [ ] **Font loading:** Confirm `font-display: swap` is still set on Google Fonts import
- [ ] **No layout shift:** New sections don't cause CLS issues (check Lighthouse or Web Vitals)
- [ ] **Mobile responsive:** Test all new sections at 320px, 375px, 768px, 1024px, 1440px
- [ ] **Accessibility:** Run axe DevTools or Lighthouse accessibility audit — aim for 90+
- [ ] **Links:** All internal anchor links (`#faq`, `#gallery`, etc.) scroll correctly
- [ ] **Forms:** Quote form still submits successfully after any layout changes
- [ ] **Schema:** Re-validate all JSON-LD after any changes to structured data

---

## Section Order Reference (After All Additions)

Updated section flow for `index.html` once all new sections are added:

| Order | Section | Anchor ID | Status |
|---|---|---|---|
| 1 | Hero | `#hero` | Live |
| 2 | Why Choose Us | `#why-us` | Live |
| 3 | Packages | `#packages` | Live |
| 4 | Carbon vs. Ceramic | `#comparison` | Live |
| 5 | NC Tint Laws | `#tint-laws` | To build |
| 6 | How It Works | `#how-it-works` | Live |
| 7 | What to Expect on Install Day | `#install-day` | To build |
| 8 | Our Work (Gallery) | `#gallery` | To build |
| 9 | Reviews | `#reviews` | Live |
| 10 | FAQ | `#faq` | To build |
| 11 | Service Area | `#service-area` | Live (needs address + map + expanded cities) |
| 12 | Quote Form | `#quote` | Live |
| 13 | Footer | — | Live (needs address + Instagram link) |

> **Note:** Section order is a suggestion. Test different arrangements and see what feels right for the user flow. The key constraint is that all "Get a Quote" CTAs should scroll to `#quote`, which should remain near the bottom.
