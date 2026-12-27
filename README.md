# Obsidian Tint Co.

A modern, SEO-optimized marketing website for a local window tinting business in Charlotte, NC. Built with vanilla HTML, CSS, and JavaScript for maximum performance and simplicity.

## 🚀 Overview

Obsidian Tint Co. is a brochure site (one main page plus a small blog) designed to generate leads for a Charlotte-based automotive window tinting service. The site features carbon and ceramic tint packages, customer testimonials, service area information, and a quote request form.

**Live Site:** [obsidiantint.co](https://obsidiantint.co)

## 🛠️ Tech Stack

- **HTML5** — Semantic markup for accessibility and SEO
- **CSS3** — Custom properties, mobile-first responsive design
- **Vanilla JavaScript** — Smooth scroll, mobile nav, form validation
- **Lucide Icons** — SVG icon library via CDN
- **Web3Forms** — Serverless form handling
- **Google Analytics 4** — Traffic and conversion tracking
- **Netlify** — Hosting, SSL, and CDN

**No build step. No framework. No dependencies.**

## 📁 Project Structure

```
obsidiantintco/
├── index.html          # Homepage — all main sections
├── carbon-window-tint-charlotte.html  # Carbon tint service page
├── ceramic-window-tint-charlotte.html  # Ceramic tint service page
├── blog/               # Blog index and posts
├── css/
│   └── styles.css      # All styles, BEM-inspired naming
├── js/
│   ├── main.js         # Nav toggle, smooth scroll, form handling
│   └── vehicles.js     # Make/model data for the quote form
├── images/
│   ├── hero/           # Hero background images
│   ├── gallery/        # Before/after tint photos
│   └── logo/           # Logo variants (PNG, WebP)
├── docs/
│   ├── DESIGN_SYSTEM.md       # Design tokens, components, naming conventions
│   ├── PAGE_TEMPLATE.md       # HTML scaffold for new pages
│   └── SEO_STRATEGY.md        # Keyword map and local SEO reference
├── scripts/
│   └── check.py        # Consistency checks (run before committing)
├── CLAUDE.md           # Context and rules for AI agents
├── netlify.toml        # Hides internal files from the live site
├── sitemap.xml
├── robots.txt
└── README.md
```

## 🎨 Design System

The site uses a consistent design system documented in `docs/DESIGN_SYSTEM.md`:

- **Colors:** Dark theme with red accent (`#E5383B`)
- **Typography:** Montserrat (headings) + Open Sans (body)
- **Spacing:** 7-step scale (`--space-xs` through `--space-3xl`)
- **Breakpoints:** 768px (tablet/desktop), 1024px (wide desktop)
- **Naming:** BEM-inspired (`block__element--modifier`)

## 📄 Adding a New Page

1. Copy the scaffold from `docs/PAGE_TEMPLATE.md`
2. Reference `docs/DESIGN_SYSTEM.md` for components and tokens
3. Follow the BEM naming convention for new CSS
4. Update navigation links in header and footer
5. Add the page to `sitemap.xml`
6. Run `python3 scripts/check.py`

## 🔧 Local Development

No build step required. Just open `index.html` in a browser or use a local server:

```bash
# Python 3
python -m http.server 8000

# Node.js (if you have http-server installed)
npx http-server -p 8000
```

Then visit `http://localhost:8000`

## 🚀 Deployment

The site is deployed to **Netlify** with automatic SSL and CDN. Any push to the `main` branch triggers a new deploy.

**DNS:** Managed through GoDaddy (A record + CNAME for www)

## 📊 SEO & Analytics

- **Google Analytics 4** tracking ID: `G-DXF92P4R8P`
- **Google Business Profile** optimized for "window tinting Charlotte NC"
- **LocalBusiness schema** markup for rich results
- **Sitemap** submitted to Google Search Console

See `docs/SEO_STRATEGY.md` for full local SEO guidelines.

## 📝 Form Handling

Quote requests are handled by **Web3Forms** (serverless, no backend required). Submissions are forwarded to `alex@obsidiantint.co`.

- Client-side validation (name, phone, vehicle, package and windows required)
- Honeypot spam protection
- Success/error messaging via JS

## 📞 Contact

**Business Owner:** Alex  
**Email:** alex@obsidiantint.co  
**Phone:** 980-443-8393  
**Location:** Charlotte, NC

---

Built with care for local business growth. No bloat, just results.
