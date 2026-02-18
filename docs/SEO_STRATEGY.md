# SEO guide for Obsidian Tint Co.

This file outlines practical SEO basics and how to apply them specifically to your window tinting site.

---

## 1. Core keyword strategy

### 1.1 Pick main “money” keywords

Focus on a small set of primary phrases:

- car window tinting charlotte nc  
- window tint charlotte nc  
- auto window tinting charlotte  
- ceramic window tint charlotte  
- carbon window tint charlotte  

Use these naturally in copy; don’t stuff them.

### 1.2 Map keywords to page sections

Since the site is a single page, all keywords map to one URL. Use H2 section headings to signal topic coverage to Google:

- H1 / hero: "car window tinting charlotte nc", "window tint charlotte nc"  
- Auto tinting section (H2): "auto window tinting charlotte", "car window tinting"  
- Ceramic/carbon section (H2): "ceramic window tint charlotte", "carbon window tint charlotte"  
- Blog/resources later (separate pages if added): long‑tail questions (laws, care, etc.)

---

## 2. On‑page SEO basics

### 2.1 Titles (meta title)

Guidelines:

- Keep around 50–60 characters.  
- Include main keyword + brand + city.

Examples:

- Home: `Car Window Tinting in Charlotte, NC | Obsidian Tint Co.`  
- Auto tint: `Auto Window Tinting – Carbon & Ceramic | Charlotte, NC`  

### 2.2 Meta descriptions

Guidelines:

- 130–160 characters.  
- Use benefits + CTA, include city.

Example (Home):  
`Affordable carbon & ceramic car window tinting in Charlotte, NC. Stay cooler, protect your interior, and get a clean look. Free quote from Obsidian Tint Co.`

### 2.3 Headings (H1–H3)

- One H1 per page, containing the main keyword.  
- Use H2s for sections (“Why choose…”, “Packages”, “FAQ”).  
- Use H3s for sub‑sections (carbon vs ceramic, individual packages).

Align headings with target keywords, but keep them human‑sounding.

### 2.4 Body copy

- Include your target keyword in the first 1–2 paragraphs.  
- Use related phrases: “heat rejection”, “UV protection”, “North Carolina tint laws”, “affordable tint”.  
- Aim for at least ~500–800 words on main service pages (Home + Auto Tint).

---

## 3. Local SEO foundations

### 3.1 NAP consistency

- Make sure Name, Address, Phone (NAP) appear in the footer and Contact page exactly as they appear in Google Business Profile.  
- Use local phone number (704‑…) if possible.

### 3.2 Google Business Profile (GBP)

Set up or optimize:

- Category: “Window tinting service”.  
- Add website URL, hours, services (carbon tint, ceramic tint, auto tint, etc.).  
- Upload real photos of jobs and your workspace.  
- Ask happy customers to leave Google reviews and mention “window tint” and “Charlotte” in their review if natural.

### 3.3 Service area signals

On Home/Contact pages:

- Mention Charlotte plus nearby areas in natural sentences (Matthews, Mint Hill, Huntersville, Concord, etc.).  
- Include an embedded Google Map on the Contact page.

---

## 4. Site structure & internal linking

### 4.1 Clear structure

- Home  
- Services  
  - Auto Window Tinting (carbon & ceramic)  
- Gallery  
- Reviews  
- FAQ  
- Contact  

### 4.2 Anchor links (single-page)

Since the site is a single page, use anchor IDs on each section and link to them from the nav and CTAs:

- Nav links: `#services`, `#packages`, `#faq`, `#quote`  
- Hero CTA → `#quote`  
- Any mention of services in copy → `#packages`  
- Keep the URL clean: `/` is the only URL that matters for SEO.  

---

## 5. Technical SEO basics

### 5.1 Mobile‑friendly

- Use responsive design; test on mobile first.  
- Make phone number tap‑to‑call.  
- Ensure buttons and forms are easy to tap.

### 5.2 Speed

- Compress images (before/after photos) and use appropriate sizes.  
- Avoid heavy video autoplay on the homepage.  
- Use caching if your platform supports it.

### 5.3 Clean URLs & navigation

- No random IDs or long query strings in URLs.  
- Simple top navigation: Home, Services, Gallery, Reviews, FAQ, Contact.

### 5.4 SSL

- Make sure the site is served over HTTPS.

### 5.5 Sitemap & robots.txt

- Generate a `sitemap.xml` (even for a single page) and submit it to Google Search Console — this is the highest-impact action for a brand-new domain with no authority.
- Include a `robots.txt` that allows all crawlers: `User-agent: * / Disallow:`

---

## 6. Content that builds trust (and rankings)

### 6.1 FAQs

Include questions users actually search, for example:

- How much does window tinting cost in Charlotte, NC?  
- Is ceramic tint worth it?  
- How dark can I tint my windows in North Carolina?  
- How long does window tint last?  
- How do I care for new tint?

Answer briefly and clearly; this can help with featured snippets.

### 6.2 Blog / resources (optional, nice‑to‑have)

Later, add a few articles:

- “Carbon vs Ceramic Window Tint: What’s Best for Charlotte Drivers?”  
- “North Carolina Window Tint Laws Explained in Simple Terms”  
- “How to Take Care of Your New Window Tint”

Post 3–5 solid articles rather than many thin ones. Each article should link back to the homepage with anchor text like "window tinting in Charlotte" to pass authority to the main page.

---

## 7. On‑page examples for your copy

### 7.1 Home page keyword usage

- Title: `Car Window Tinting in Charlotte, NC | Obsidian Tint Co.`  
- H1: `Car Window Tinting in Charlotte, NC`  
- First paragraph: mention “car window tinting in Charlotte” once, then use variations naturally.

### 7.2 Auto tint page keyword usage

- Title: `Auto Window Tinting – Carbon & Ceramic | Charlotte, NC`  
- H1: `Auto Window Tinting in Charlotte, NC`  
- Early paragraph: mention “carbon and ceramic window tint in Charlotte” once.  
- Sub‑heading: `Carbon vs. Ceramic Window Tint`  

---

## 8. Schema & rich results (optional but helpful)

### 8.1 LocalBusiness schema

Add JSON‑LD (your dev can paste this into `<head>`):

```json
{
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  "name": "Obsidian Tint Co.",
  "image": "https://yourdomain.com/path-to-main-photo.jpg",
  "telephone": "704-XXX-XXXX",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "[ADD STREET]",
    "addressLocality": "Charlotte",
    "addressRegion": "NC",
    "postalCode": "[ZIP]",
    "addressCountry": "US"
  },
  "url": "https://yourdomain.com",
  "priceRange": "$$",
  "openingHours": "[ADD HOURS LATER e.g. Mo-Fr 09:00-18:00]",
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "[LAT]",
    "longitude": "[LON]"
  }
}
