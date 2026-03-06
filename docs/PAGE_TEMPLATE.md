# Page Template / Scaffold — Obsidian Tint Co.

Use this as the starting point for any new `.html` page. Replace bracketed placeholders with page-specific values.

---

## 1. `<head>` Boilerplate

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <!-- Google Analytics -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-DXF92P4R8P"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-DXF92P4R8P');
  </script>

  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">

  <link rel="icon" type="image/png" href="/images/logo/logo.png">

  <title>[Page Title — ~50-60 chars] | Obsidian Tint Co.</title>
  <meta name="description" content="[130–160 char description with city + benefit + CTA]">

  <link rel="canonical" href="https://obsidiantint.co/[page-path]">

  <!-- Open Graph -->
  <meta property="og:type" content="website">
  <meta property="og:title" content="[Same as <title>]">
  <meta property="og:description" content="[Same as meta description]">
  <meta property="og:image" content="https://obsidiantint.co/images/hero/og-image.jpg">
  <meta property="og:url" content="https://obsidiantint.co/[page-path]">

  <!-- LocalBusiness JSON-LD (same for every page) -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "AutomotiveBusiness",
    "name": "Obsidian Tint Co.",
    "image": "https://obsidiantint.co/images/hero/og-image.jpg",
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

  <!-- Google Fonts (non-render-blocking) -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&family=Open+Sans:wght@400;500;600&display=swap">
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&family=Open+Sans:wght@400;500;600&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
  <noscript><link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&family=Open+Sans:wght@400;500;600&display=swap" rel="stylesheet"></noscript>

  <link rel="stylesheet" href="/css/styles.css">
</head>
```

---

## 2. Navigation (copy verbatim)

The nav is identical on every page. The only change needed is updating `href="#section-id"` anchors to point to the correct page + anchor (e.g. `href="/#quote"` when linking back to the homepage quote form from a subpage).

```html
<body>
  <header class="site-header" role="banner">
    <nav class="nav" aria-label="Main navigation">

      <a href="/" class="nav__logo" aria-label="Obsidian Tint Co. — home">
        <picture>
          <source srcset="/images/logo/logo.webp" type="image/webp">
          <img src="/images/logo/logo.png" alt="Obsidian Tint Co." class="nav__logo-img">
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

## 3. `<main>` and Section Scaffold

Wrap all page content in `<main id="main-content">`. Each section follows this pattern:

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

Key rules:
- `id` on `<section>` = anchor target for nav/CTA links
- `aria-labelledby` on `<section>` = the `id` of its `<h2>`
- Every section gets a `.container` div as its direct child
- The page's primary `<h1>` lives in the hero/top section only — all other section titles use `<h2>`

---

## 4. Footer (copy verbatim)

```html
  <footer class="site-footer" role="contentinfo">
    <div class="container site-footer__inner">

      <div class="site-footer__brand">
        <picture>
          <source srcset="/images/logo/logo.webp" type="image/webp">
          <img src="/images/logo/logo.png" alt="Obsidian Tint Co." class="site-footer__logo-img">
        </picture>
        <address class="site-footer__nap">
          <p>Charlotte, NC</p>
          <p><a href="tel:+19804438393">980-443-8393</a></p>
          <p><a href="mailto:alex@obsidiantint.co">alex@obsidiantint.co</a></p>
        </address>
      </div>

      <nav class="site-footer__nav" aria-label="Footer navigation">
        <ul role="list">
          <li><a href="/#why-us">Why Us</a></li>
          <li><a href="/#packages">Packages</a></li>
          <li><a href="/#comparison">Carbon vs. Ceramic</a></li>
          <li><a href="/#how-it-works">How It Works</a></li>
          <li><a href="/#reviews">Reviews</a></li>
          <li><a href="/#service-area">Service Area</a></li>
          <li><a href="/#quote">Get a Quote</a></li>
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

## 5. Scripts (end of `<body>`)

```html
  <!-- Lucide Icons -->
  <script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js" defer></script>

  <!-- Main JS -->
  <script src="/js/main.js" defer></script>
</body>
</html>
```

Both scripts use `defer` — order matters, Lucide must come before `main.js` so `lucide.createIcons()` has the library available.
