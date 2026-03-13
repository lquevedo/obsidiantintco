# Production Wireframe — Obsidian Tint Co.

> This document reflects the actual content, layout, and structure of the production site at [obsidiantint.co](https://obsidiantint.co). Single-page layout with anchor navigation. All sections are contained in `index.html`.

---

## Site-Wide

- **Tech stack** — Static HTML, CSS custom properties, Lucide icons (CDN), Web3Forms for form submission, Google Analytics (G-DXF92P4R8P)
- **Fonts** — Montserrat (headings: 400/600/700/800) + Open Sans (body: 400/500/600), loaded non-render-blocking via Google Fonts
- **Layout** — Single `.container` wrapper per section, responsive (mobile-first)
- **Schema** — `AutomotiveBusiness` JSON-LD in `<head>`

---

## Navigation (`<header class="site-header">`)

```
┌──────────────────────────────────────────────────────────────────────┐
│  [Logo]          Why Us | Packages | Reviews | Get a Quote | [Call Now] │
└──────────────────────────────────────────────────────────────────────┘
```

- **Logo** — `images/logo/logo.webp` (PNG fallback), links to `#hero`
- **Nav links** — `#why-us` · `#packages` · `#reviews` · `#quote`
- **CTA button** — "Call Now" → `tel:+19804438393`
- **Mobile** — Hamburger toggle (`nav__hamburger`), 3-bar icon, `aria-controls="nav-menu"`

---

## 1. Hero (`#hero`)

```
┌──────────────────────────────────────────────────────────────────────┐
│                        [Background overlay]                          │
│                                                                      │
│              Car Window Tinting in Charlotte, NC                     │
│                                                                      │
│   Stay cooler, protect your interior, and give your car a clean      │
│   look—without paying dealership prices.                             │
│                                                                      │
│   Obsidian Tint Co. is a small, local tint professional in           │
│   Charlotte, NC focused on honest work, fair pricing, and helping    │
│   everyday drivers get quality carbon and ceramic window tint.       │
│   We keep it simple, explain your options in plain English, and      │
│   treat your car like it's our own. You can drop off at our          │
│   location or we can come to you—whatever works best.                │
│                                                                      │
│           [Get a Free Quote]    [Call Now]                            │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘
```

- **Heading** (`h1`) — "Car Window Tinting in Charlotte, NC"
- **Subheading** — "Stay cooler, protect your interior, and give your car a clean look—without paying dealership prices."
- **Body** — Full paragraph describing the business (local, honest work, fair pricing, mobile/drop-off)
- **Primary CTA** — "Get a Free Quote" → `#quote`
- **Secondary CTA** — "Call Now" → `tel:+19804438393` (outline button)
- **Visual** — Dark overlay (`hero__overlay`) over background image

---

## 2. Why Choose Us (`#why-us`)

```
┌──────────────────────────────────────────────────────────────────────┐
│              Why Choose Obsidian Tint Co.?                            │
│   You don't need a big, fancy shop to get a solid tint job—just      │
│   someone who actually cares about the details.                      │
│                                                                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────┐ │
│  │  [tag icon]   │  │ [wrench icon]│  │[shield-check]│  │[map-pin] │ │
│  │  Affordable   │  │    Real      │  │   Quality    │  │  Local,  │ │
│  │   Options     │  │  Experience  │  │  Films Only  │  │ Friendly │ │
│  │              │  │              │  │              │  │ Service  │ │
│  │ Clear, up-   │  │ Years of     │  │ We skip the  │  │ Talk     │ │
│  │ front pric-  │  │ hands-on     │  │ cheap dyed   │  │ directly │ │
│  │ ing with     │  │ tinting in   │  │ films that   │  │ with the │ │
│  │ carbon and   │  │ NC, now      │  │ fade and     │  │ person   │ │
│  │ ceramic...   │  │ serving CLT  │  │ focus on...  │  │ tinting  │ │
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────────┘ │
└──────────────────────────────────────────────────────────────────────┘
```

- **Section heading** — "Why Choose Obsidian Tint Co.?"
- **Section subheading** — "You don't need a big, fancy shop…"
- **Layout** — 4-column card grid (`why-us__grid`, `<ul>`)
- **Cards** (each `why-us__card`):
  1. **Affordable Options** — icon: `tag` — "Clear, upfront pricing with carbon and ceramic packages for different budgets. No surprises, no upsells."
  2. **Real Experience** — icon: `wrench` — "Years of hands-on tinting in North Carolina, now serving Charlotte under our own name."
  3. **Quality Films Only** — icon: `shield-check` — "We skip the cheap dyed films that fade and focus on carbon and ceramic tints that last."
  4. **Local, Friendly Service** — icon: `map-pin` — "Talk directly with the person tinting your car, not a random salesperson. We also offer mobile tinting—so if it's easier, we'll come to you."

---

## 3. Packages (`#packages`)

```
┌──────────────────────────────────────────────────────────────────────┐
│                    Window Tint Packages                               │
│   Pick the tint that fits your budget and how you use your car.      │
│                                                                      │
│  ┌────────────────┐  ┌─────────────────┐  ┌────────────────┐        │
│  │  [Best Value]   │  │ [Top Performance]│  │  [Flexible]    │        │
│  │  CARBON TINT    │  │  CERAMIC TINT    │  │ PARTIAL PACKAGE│        │
│  │  Best value     │  │  Maximum comfort │  │ Front windows  │        │
│  │  for most       │  │  & performance   │  │ only & custom  │        │
│  │  drivers        │  │                  │  │ options        │        │
│  │                 │  │                  │  │                │        │
│  │ Sedans from     │  │ Sedans from      │  │ Starting from  │        │
│  │    $180*        │  │    $280*         │  │    $99*        │        │
│  │                 │  │                  │  │                │        │
│  │ [description]   │  │ [description]    │  │ [description]  │        │
│  │                 │  │                  │  │                │        │
│  │ ✓ Matte finish  │  │ ✓ Superior heat  │  │ ✓ Front only   │        │
│  │ ✓ Good heat     │  │ ✓ UV & infrared  │  │ ✓ Carbon or    │        │
│  │ ✓ Strong UV     │  │ ✓ Ultra-clear    │  │   ceramic      │        │
│  │ ✓ No elec.      │  │ ✓ No elec.       │  │ ✓ Match factory│        │
│  │   interference  │  │   interference   │  │ ✓ Pay for what │        │
│  │                 │  │                  │  │   you need     │        │
│  │ [Get a Quote]   │  │ [Get a Quote]    │  │ [Get a Quote]  │        │
│  └────────────────┘  └─────────────────┘  └────────────────┘        │
│                                                                      │
│  *Price dependant upon appointment location and/or previous tint     │
│   installation.                                                      │
└──────────────────────────────────────────────────────────────────────┘
```

- **Section heading** — "Window Tint Packages"
- **Section subheading** — "Pick the tint that fits your budget and how you use your car."
- **Layout** — 3-column card grid (`packages__grid`)
- **Cards** (each `package-card`, middle card uses `package-card--featured`):

| | Carbon Tint | Ceramic Tint (featured) | Partial Package |
|---|---|---|---|
| **Badge** | Best Value | Top Performance | Flexible |
| **Tagline** | Best value for most drivers | Maximum comfort & performance | Front windows only & custom options |
| **Price** | Sedans from **$180*** | Sedans from **$280*** | Starting from **$99*** |
| **Features** | Matte non-reflective finish · Good heat & glare reduction · Strong UV protection · Won't interfere with electronics | Superior heat rejection · Excellent UV & infrared blocking · Ultra-clear, no color shift · Won't interfere with electronics | Front windows only option · Available in carbon or ceramic · Match existing factory tint · Pay only for what you need |
| **CTA** | Get a Quote → `#quote` | Get a Quote → `#quote` | Get a Quote → `#quote` |

- **Footer note** — "*Price dependant upon appointment location and/or previous tint installation."

---

## 4. Carbon vs. Ceramic Comparison (`#comparison`)

```
┌──────────────────────────────────────────────────────────────────────┐
│        Carbon vs. Ceramic — What's the Difference?                   │
│   Both are solid upgrades over cheap dyed film. Here's how to        │
│   pick the right one for you.                                        │
│                                                                      │
│  ┌───────────────────────┐       ┌───────────────────────┐           │
│  │     CARBON TINT        │       │     CERAMIC TINT       │           │
│  │ Budget-friendly perf.  │  VS   │ Maximum heat & UV      │           │
│  │                        │       │ rejection              │           │
│  │ 💲 Budget-friendly     │       │ 🔥 Superior heat       │           │
│  │ 🌡️ Good heat/glare     │       │ 👁️ Excellent clarity   │           │
│  │ ☀️ Strong UV            │       │ 🛡️ High UV/IR blocking │           │
│  │ 📶 No interference     │       │ 📶 No interference     │           │
│  │                        │       │                        │           │
│  │ Best for most daily    │       │ Best if you park       │           │
│  │ drivers who want a     │       │ outside all day, hate  │           │
│  │ great look and real    │       │ summer heat, or want   │           │
│  │ comfort at fair price. │       │ longest-lasting film.  │           │
│  └───────────────────────┘       └───────────────────────┘           │
│                                                                      │
│  If you just want your car to look better and feel cooler on a       │
│  budget, carbon tint is usually enough. If you want the best         │
│  comfort in the summer, ceramic is worth the upgrade.                │
└──────────────────────────────────────────────────────────────────────┘
```

- **Section heading** — "Carbon vs. Ceramic — What's the Difference?"
- **Section subheading** — "Both are solid upgrades over cheap dyed film. Here's how to pick the right one for you."
- **Layout** — Two-column comparison (`comparison__grid`) with a "VS" divider

**Carbon column:**
- Label: "Carbon Tint" · Tagline: "Budget-friendly performance"
- Icons: `circle-dollar-sign`, `thermometer`, `sun`, `wifi`
- Bullet points: budget-friendly matte finish · good heat/glare · strong UV · no electronic interference
- Verdict: "Best for most daily drivers who want a great look and real comfort at a fair price."

**Ceramic column:**
- Label: "Ceramic Tint" (accent style) · Tagline: "Maximum heat & UV rejection"
- Icons: `flame`, `eye`, `shield`, `wifi`
- Bullet points: superior heat rejection · excellent clarity/color stability · high UV/IR blocking · no electronic interference
- Verdict: "Best if you park outside all day, hate summer heat, or want the longest-lasting film on the market."

- **Summary** — "If you just want your car to look better and feel cooler on a budget, carbon tint is usually enough. If you want the best comfort in the summer, ceramic is worth the upgrade."

---

## 5. How It Works (`#how-it-works`)

```
┌──────────────────────────────────────────────────────────────────────┐
│                         How It Works                                 │
│        Three simple steps from first contact to finished car.        │
│                                                                      │
│   ┌───┐                                                              │
│   │ 1 │  Request a Quote                                             │
│   └───┘  Send your vehicle info and what you're thinking — carbon    │
│          or ceramic, full car or just the fronts. We'll get back     │
│          to you quickly with a straight answer on price.             │
│                                                                      │
│   ┌───┐                                                              │
│   │ 2 │  Choose Your Shade                                           │
│   └───┘  We'll walk you through tint options and help you pick a     │
│          shade that fits your style — no guesswork, no pressure.     │
│                                                                      │
│   ┌───┐                                                              │
│   │ 3 │  Drop off or we come to you                                  │
│   └───┘  Drop your car off at our location or schedule a mobile      │
│          appointment and we'll come to you. Most cars are done in    │
│          a few hours; we'll let you know timing when you book.       │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘
```

- **Section heading** — "How It Works"
- **Section subheading** — "Three simple steps from first contact to finished car."
- **Layout** — Numbered ordered list (`<ol class="steps">`)
- **Steps:**
  1. **Request a Quote** — "Send your vehicle info and what you're thinking — carbon or ceramic, full car or just the fronts. We'll get back to you quickly with a straight answer on price."
  2. **Choose Your Shade** — "We'll walk you through tint options and help you pick a shade that fits your style — no guesswork, no pressure."
  3. **Drop off or we come to you** — "Drop your car off at our location or schedule a mobile appointment and we'll come to you. Most cars are done in a few hours; we'll let you know timing when you book."

---

## 6. Reviews / Testimonials (`#reviews`)

```
┌──────────────────────────────────────────────────────────────────────┐
│                    What Our Customers Say                             │
│   Real feedback from Charlotte drivers who've had their cars         │
│   tinted with us.                                                    │
│                                                                      │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐         │
│  │ ★★★★★           │  │ ★★★★★           │  │ ★★★★★           │         │
│  │                 │  │                 │  │                 │         │
│  │ "Love this guy! │  │ "Very lovely    │  │ "Alex was       │         │
│  │ Alex is hands   │  │ guy great work  │  │ amazing! Very   │         │
│  │ down the best   │  │ too! I'll come  │  │ quick and       │         │
│  │ tint guy in     │  │ back to him!"   │  │ excellent       │         │
│  │ Charlotte..."   │  │                 │  │ service!..."    │         │
│  │                 │  │                 │  │                 │         │
│  │ — Danny R.      │  │ — Bryan E.      │  │ — Gabriella P.  │         │
│  │   Charlotte, NC │  │   Charlotte, NC │  │   Charlotte, NC │         │
│  └────────────────┘  └────────────────┘  └────────────────┘         │
└──────────────────────────────────────────────────────────────────────┘
```

- **Section heading** — "What Our Customers Say"
- **Section subheading** — "Real feedback from Charlotte drivers who've had their cars tinted with us."
- **Layout** — 3-column card grid (`reviews__grid`, `<ul>`)
- **Cards** (each `review-card`):
  1. **Danny R.** (Charlotte, NC) — 5 stars — "Love this guy! Alex is hands down the best tint guy in Charlotte. He's done three of my cars so far, and every single time the work has been flawless—clean lines, perfect shades, and zero issues. His attention to detail and professionalism set him apart from the rest. I wouldn't trust anyone else with my vehicles, and I'll continue going to him for all my tinting needs in the future."
  2. **Bryan E.** (Charlotte, NC) — 5 stars — "Very lovely guy great work too! I'll come back to him!"
  3. **Gabriella P.** (Charlotte, NC) — 5 stars — "Alex was amazing! Very quick and excellent service! He did my Dodge Charger, and it looks fantastic! Definitely will go back!"

---

## 7. Service Area (`#service-area`)

```
┌──────────────────────────────────────────────────────────────────────┐
│               Serving Charlotte & Nearby Areas                       │
│   Obsidian Tint Co. is based in Charlotte, NC. Drop off at our       │
│   location or take advantage of our mobile tinting service—we'll     │
│   come to you wherever you are in the area.                          │
│                                                                      │
│   We serve drivers from across the Charlotte metro area, including:  │
│                                                                      │
│   📍 Charlotte, NC       📍 Huntersville, NC                         │
│   📍 Matthews, NC        📍 Concord, NC                              │
│   📍 Mint Hill, NC       📍 Gastonia, NC                             │
│                                                                      │
│   Don't see your city? Reach out anyway — we can come to you or      │
│   you can make the drive, either way we'll take care of you.         │
│                                                                      │
│                     [Get a Free Quote]                                │
│                                                                      │
│   <!-- Google Maps embed placeholder (commented out in source) -->   │
└──────────────────────────────────────────────────────────────────────┘
```

- **Section heading** — "Serving Charlotte & Nearby Areas"
- **Section subheading** — Full sentence about drop-off and mobile service
- **Layout** — Left-aligned copy block (`service-area__layout`); map embed is commented out in HTML
- **Cities served** (each with `map-pin` icon): Charlotte · Matthews · Mint Hill · Huntersville · Concord · Gastonia
- **Note** — "Don't see your city? Reach out anyway — we can come to you or you can make the drive, either way we'll take care of you."
- **CTA** — "Get a Free Quote" → `#quote`

---

## 8. Quote Form (`#quote`)

```
┌──────────────────────────────────────────────────────────────────────┐
│                      Get a Free Quote                                │
│   Tell us a little about your car and we'll get back to you with     │
│   a quote — no pressure, no runaround.                               │
│                                                                      │
│  ┌────────────────────┐  ┌──────────────────────────────────────┐    │
│  │ Contact Us Directly │  │  Full Name *        Phone Number *   │    │
│  │                     │  │  [______________]   [______________]  │    │
│  │ 📞 Phone            │  │                                      │    │
│  │    980-443-8393     │  │  Email Address (optional)             │    │
│  │                     │  │  [______________________________]    │    │
│  │ ✉️ Email             │  │                                      │    │
│  │    alex@obsidian-   │  │  Vehicle Type       Package Interest │    │
│  │    tint.co          │  │  [▼ Select type ]   [▼ Select pkg  ] │    │
│  │                     │  │                                      │    │
│  │ 🕐 Hours            │  │  Windows Needed                      │    │
│  │    Mon-Sun 8AM-6PM  │  │  ☐ Full car                          │    │
│  │                     │  │  ☐ Front windows only                 │    │
│  │                     │  │  ☐ Other (let us know below)          │    │
│  │                     │  │                                      │    │
│  │                     │  │  Message (optional)                   │    │
│  │                     │  │  [______________________________]    │    │
│  │                     │  │  [______________________________]    │    │
│  │                     │  │                                      │    │
│  │                     │  │  [Send My Quote Request]              │    │
│  └────────────────────┘  └──────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────────────────┘
```

- **Section heading** — "Get a Free Quote"
- **Section subheading** — "Tell us a little about your car and we'll get back to you with a quote — no pressure, no runaround."
- **Layout** — Two-column: contact info block (left) + form (right) (`quote-section__layout`)

### Contact Info Block (`quote-contact`)
- **Heading** — "Contact Us Directly"
- **Phone** — icon: `phone` — [980-443-8393](tel:+19804438393)
- **Email** — icon: `mail` — alex@obsidiantint.co
- **Hours** — icon: `clock` — Monday - Sunday: 8AM - 6PM

### Quote Form (`quote-form`)
- **Action** — `https://api.web3forms.com/submit` (POST)
- **Hidden fields** — `access_key`, `to` (alex@obsidiantint.co), `subject` ("New Quote Request — Obsidian Tint Co."), `redirect` (false)
- **Spam protection** — Honeypot checkbox (`botcheck`)

| Field | Type | Required | Placeholder / Options |
|---|---|---|---|
| Full Name | text | ✓ | "Jane Smith" |
| Phone Number | tel | ✓ | "(704) 555-0100" |
| Email Address | email | — | "jane@example.com" |
| Vehicle Type | select | — | Sedan · Coupe · SUV · Truck · Van · Other |
| Package Interest | select | — | Carbon Tint · Ceramic Tint · Not sure yet |
| Windows Needed | checkbox group | — | Full car · Front windows only · Other |
| Message | textarea (4 rows) | — | "Any questions, special requests, or details…" |

- **Submit button** — "Send My Quote Request" (`btn btn--primary`)

---

## 9. Footer (`<footer class="site-footer">`)

```
┌──────────────────────────────────────────────────────────────────────┐
│  [Logo]                                                              │
│  Charlotte, NC                                                       │
│  980-443-8393                Why Us · Packages · Carbon vs. Ceramic  │
│  alex@obsidiantint.co        How It Works · Reviews · Service Area   │
│                              Get a Quote                             │
│──────────────────────────────────────────────────────────────────────│
│             © 2025 Obsidian Tint Co. All rights reserved.            │
└──────────────────────────────────────────────────────────────────────┘
```

- **Brand block** — Logo (webp/png), address (`Charlotte, NC`), phone (click-to-call), email (mailto)
- **Footer nav** — Why Us · Packages · Carbon vs. Ceramic · How It Works · Reviews · Service Area · Get a Quote
- **Bottom bar** — "© [dynamic year] Obsidian Tint Co. All rights reserved." (year set via JS `#footer-year`)

---

## Scripts

- **Lucide Icons** — `https://unpkg.com/lucide@latest/dist/umd/lucide.min.js` (deferred)
- **Main JS** — `js/main.js` (deferred) — handles hamburger menu, smooth scroll, footer year, form validation/submission, and icon initialization

---

## Changes from Initial Wireframe → Production

| Area | Initial Wireframe | Production |
|---|---|---|
| **Page count** | 2 pages planned (Home + Auto Tinting) | Single page with anchor sections |
| **Placeholders** | Prices, phone, email, hours, address, brands TBD | All filled in ($180/$280/$99, 980-443-8393, alex@obsidiantint.co, Mon-Sun 8-6) |
| **Testimonials** | 3 placeholder reviews (Marcus T., Jasmine R., Derek S.) | 3 real reviews (Danny R., Bryan E., Gabriella P.) |
| **Service area cities** | 5 cities listed | 6 cities (added Gastonia) |
| **Package pricing** | No prices shown | $180* carbon · $280* ceramic · $99* partial |
| **Comparison section** | Simple bullet list | Full two-column visual comparison with icons and "VS" divider |
| **Why Us section** | Plain bullet list | 4 icon cards in a grid |
| **How It Works** | Plain numbered list | Styled numbered step cards |
| **Form submission** | Not specified | Web3Forms with honeypot spam protection |
| **Analytics** | Not mentioned | Google Analytics (G-DXF92P4R8P) |
| **SEO** | Not mentioned | Full meta tags, Open Graph, canonical URL, JSON-LD schema |
| **Map** | Placeholder for map embed | Commented out in HTML, not yet active |
| **NC tint law section** | Separate section planned | Removed as standalone; referenced contextually |
| **FAQ section** | Planned on auto tinting page | Not included in production |
| **Film brands section** | Placeholder planned | Not included in production |
