# SEO Reference — Obsidian Tint Co.

Keyword map, local signals, and technical checklist. For NAP/business info, see `CLAUDE.md`.

---

## 1. Target Keywords

**Primary (money keywords):**
- car window tinting charlotte nc
- window tint charlotte nc
- auto window tinting charlotte
- ceramic window tint charlotte
- carbon window tint charlotte

**Keyword → section mapping:**

| Section | Target keyword |
|---|---|
| H1 / Hero | car window tinting charlotte nc |
| Packages (H2) | carbon window tint charlotte, ceramic window tint charlotte |
| `carbon-window-tint-charlotte.html` | carbon window tint charlotte, carbon window tinting charlotte nc |
| `ceramic-window-tint-charlotte.html` | ceramic window tint charlotte, ceramic window tinting charlotte nc |
| Comparison (H2) | carbon vs ceramic window tint |
| FAQ answers | nc window tint laws, how long does tint last, carbon vs ceramic, tint cost charlotte |
| Service Area | charlotte + nearby city names in natural sentences |
| Blog (`blog/`) | long-tail: "nc tint laws 2026", "carbon vs ceramic tint", "how to care for new tint" |

---

## 2. Local SEO Signals

**NAP consistency** — Name, Address, Phone must match across:
- Footer `<address>` block (shows "Charlotte, NC" only, not the street address)
- Quote contact block
- `AutomotiveBusiness` JSON-LD schema
- Google Business Profile listing

**Google Business Profile:**
- Category: "Window tinting service"
- Services: carbon tint, ceramic tint, auto tint
- Upload real job photos + workspace photos
- Ask customers to mention "window tint" and "Charlotte" in reviews

**Service area cities** (mention naturally in copy, not as a raw list):
Charlotte, Matthews, Mint Hill, Huntersville, Concord, Indian Trail, Pineville, Mooresville, Cornelius, Waxhaw, Rock Hill SC, Stallings, Monroe, Kannapolis

---

## 3. Schema

`AutomotiveBusiness` JSON-LD is live on every page and pre-filled in `docs/PAGE_TEMPLATE.md`. If business info changes, update all of them; `scripts/check.py` catches mismatches.

**FAQPage schema** — live in `index.html` in its own `<script type="application/ld+json">` block. When a visible FAQ answer changes, update the matching schema entry. Blog posts also carry an `Article` block. FAQ entry format:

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
        "text": "Carbon tint packages start at $180 for sedans. Ceramic starts at $280."
      }
    }
  ]
}
```

Validate at: validator.schema.org and search.google.com/test/rich-results

---

## 4. Technical Checklist

Run `python3 scripts/check.py` first; it covers image sizes, sitemap entries, links and business info. Then check the rest by hand after any significant change:

- [ ] `<title>` ≤60 chars total, includes primary keyword + city
- [ ] Meta description 130–160 chars, includes city + pricing + CTA
- [ ] One `<h1>` per page, contains primary keyword
- [ ] All images: descriptive alt text (`"ceramic window tint on black Honda Accord in Charlotte NC"`)
- [ ] All images: <200KB, WebP with `<picture>` fallback
- [ ] Below-fold images: `loading="lazy"`
- [ ] Phone number: `<a href="tel:+19804438393">` for tap-to-call
- [ ] Sitemap updated and submitted to Google Search Console
- [ ] Schema validates with no errors
- [ ] Lighthouse mobile performance ≥90
