# Page Template — Obsidian Tint Co.

Copy-paste scaffold for new `.html` pages. Replace every `[bracketed]` placeholder before using.

## What to customize per page

| Placeholder | Replace with |
|---|---|
| `[Page Title]` | Page-specific title, ~50–60 chars total with ` \| Obsidian Tint Co.` suffix |
| `[page-path]` | URL path, e.g. `blog/nc-window-tint-laws-2026.html` (no leading slash, keep `.html`) |
| `[130–160 char description]` | City + benefit + CTA, within 130–160 characters |
| `[section-id]` | Kebab-case anchor for each section |
| `[block-name]` | BEM block class matching the section |
| nav `href` anchors | Change `#section-id` → `/#section-id` when linking back to homepage from a subpage |

Business info (name, phone, address, schema) is pre-filled and identical on every page — do not change.

**Writing a blog post?** Copy the newest file in `blog/` instead. It has the `Article` JSON-LD and `.blog-article` markup that this generic scaffold leaves out.

`scripts/check.py` compares the header, footer and business schema below with `index.html`, so keep them in sync.

---

## `<head>`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <!-- Google tag (gtag.js) - Deferred Loading -->
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-DXF92P4R8P');

    // Load GA after page is interactive
    function loadGA() {
      var script = document.createElement('script');
      script.async = true;
      script.src = 'https://www.googletagmanager.com/gtag/js?id=G-DXF92P4R8P';
      document.head.appendChild(script);
    }

    // Use requestIdleCallback if available, otherwise setTimeout
    if ('requestIdleCallback' in window) {
      requestIdleCallback(loadGA);
    } else {
      setTimeout(loadGA, 2000);
    }
  </script>

  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="dark">

  <link rel="icon" type="image/png" href="/images/logo/logo.png">

  <title>[Page Title] | Obsidian Tint Co.</title>
  <meta name="description" content="[130–160 char description with city + benefit + CTA]">
  <meta name="robots" content="index, follow">

  <!-- Canonical -->
  <link rel="canonical" href="https://obsidiantint.co/[page-path]">

  <!-- Open Graph -->
  <meta property="og:type" content="website">
  <meta property="og:title" content="[Same as <title>]">
  <meta property="og:description" content="[Same as meta description]">
  <meta property="og:image" content="https://obsidiantint.co/images/hero/hero.jpg">
  <meta property="og:url" content="https://obsidiantint.co/[page-path]">

  <!-- LocalBusiness JSON-LD Schema -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "AutomotiveBusiness",
    "name": "Obsidian Tint Co.",
    "image": "https://obsidiantint.co/images/hero/hero.jpg",
    "telephone": "+19804438393",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "14224 Crown Harbor Dr",
      "addressLocality": "Charlotte",
      "addressRegion": "NC",
      "postalCode": "28278",
      "addressCountry": "US"
    },
    "url": "https://obsidiantint.co",
    "priceRange": "$$",
    "openingHours": "Mo-Su 08:00-18:00",
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "35.1212425",
      "longitude": "-81.0291926"
    }
  }
  </script>

  <!-- Google Fonts: Montserrat + Open Sans (non-render-blocking) -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&family=Open+Sans:wght@400;500;600&display=swap">
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&family=Open+Sans:wght@400;500;600&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
  <noscript><link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&family=Open+Sans:wght@400;500;600&display=swap" rel="stylesheet"></noscript>

  <link rel="stylesheet" href="/css/styles.css">
</head>
```

---

## Navigation

Links are identical on every page. Subpages also have the `.nav__cta` call button; the homepage has the promo banner instead. On blog pages, add `nav__link--active` to the Blog link. When linking back to homepage sections from a subpage, use `href="/#section-id"` not `href="#section-id"`.

```html
<body>
  <header class="site-header" role="banner">
    <nav class="nav" aria-label="Main navigation">

      <a href="/" class="nav__logo" aria-label="Obsidian Tint Co. — home">
        <picture>
          <source srcset="/images/logo/logo-240.webp 1x, /images/logo/logo.webp 2x" type="image/webp">
          <img src="/images/logo/logo-240.png" srcset="/images/logo/logo-240.png 1x, /images/logo/logo.png 2x" alt="Obsidian Tint Co." class="nav__logo-img" width="100" height="100">
        </picture>
      </a>

      <button
        class="nav__hamburger"
        type="button"
        aria-controls="nav-menu"
        aria-expanded="false"
        aria-label="Open navigation menu"
      >
        <span class="nav__hamburger-bar"></span>
        <span class="nav__hamburger-bar"></span>
        <span class="nav__hamburger-bar"></span>
      </button>

      <ul class="nav__menu" id="nav-menu" role="list">
        <li><a class="nav__link" href="/#why-us">Why Us</a></li>
        <li><a class="nav__link" href="/#packages">Packages</a></li>
        <li><a class="nav__link" href="/#reviews">Reviews</a></li>
        <li><a class="nav__link" href="/#faq">FAQ</a></li>
        <li><a class="nav__link" href="/blog/">Blog</a></li>
        <li><a class="nav__link" href="/#quote">Get a Quote</a></li>
        <li>
          <a class="nav__cta" href="tel:+19804438393" aria-label="Call Obsidian Tint Co.">
            Call Now
          </a>
        </li>
      </ul>

    </nav>
  </header>
```

---

## `<main>` and Section Scaffold

```html
  <main id="main-content">

    <section id="[section-id]" class="[block-name]" aria-labelledby="[section-id]-heading">
      <div class="container">
        <h2 id="[section-id]-heading" class="section-heading">Section Title</h2>
        <p class="section-subheading">Supporting context sentence.</p>

        <!-- section content here -->

      </div>
    </section>

  </main>
```

Use `<h1>` only in the page's top/hero section. All other section titles use `<h2>`.

---

## Footer

```html
  <footer class="site-footer" role="contentinfo">
    <div class="container site-footer__inner">

      <div class="site-footer__brand">
        <picture>
          <source srcset="/images/logo/logo-240.webp 1x, /images/logo/logo.webp 2x" type="image/webp">
          <img src="/images/logo/logo-240.png" srcset="/images/logo/logo-240.png 1x, /images/logo/logo.png 2x" alt="Obsidian Tint Co." class="site-footer__logo-img" width="120" height="120">
        </picture>
        <address class="site-footer__nap">
          <p>Charlotte, NC</p>
          <p><a href="tel:+19804438393">980-443-8393</a></p>
          <p><a href="mailto:alex@obsidiantint.co">alex@obsidiantint.co</a></p>
          <p><a href="https://www.instagram.com/obsidiantint.co/" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Instagram"><i data-lucide="instagram"></i> Instagram</a></p>
          <p><a href="https://www.tiktok.com/@obsidiantintco" target="_blank" rel="noopener noreferrer" aria-label="Follow us on TikTok"><i data-lucide="music"></i> TikTok</a></p>
        </address>
      </div>

      <nav class="site-footer__nav" aria-label="Footer navigation">
        <ul role="list">
          <li><a href="/#why-us">Why Us</a></li>
          <li><a href="/#packages">Packages</a></li>
          <li><a href="/carbon-window-tint-charlotte.html">Carbon Tint</a></li>
          <li><a href="/ceramic-window-tint-charlotte.html">Ceramic Tint</a></li>
          <li><a href="/#comparison">Carbon vs. Ceramic</a></li>
          <li><a href="/#how-it-works">How It Works</a></li>
          <li><a href="/#reviews">Reviews</a></li>
          <li><a href="/#faq">FAQ</a></li>
          <li><a href="/#service-area">Service Area</a></li>
          <li><a href="/#quote">Get a Quote</a></li>
          <li><a href="/blog/">Blog</a></li>
        </ul>
      </nav>

    </div>

    <div class="site-footer__bottom">
      <div class="container">
        <p>&copy; <span id="footer-year"></span> Obsidian Tint Co. All rights reserved.</p>
      </div>
    </div>
  </footer>
```

---

## Scripts (end of `<body>`)

Lucide must come before `main.js` — `lucide.createIcons()` depends on the library being loaded first.

```html
  <script src="https://unpkg.com/lucide@0.577.0/dist/umd/lucide.min.js" defer></script>
  <script src="/js/main.js" defer></script>
</body>
</html>
```
