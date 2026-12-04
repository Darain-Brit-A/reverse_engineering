# Implementation Notes

How the Nexora website was built and why. Every change is documented here (see Rule 1 in [`AGENTS.md`](AGENTS.md)).

## Overview

**Nexora** is an online shop for phones, laptops, and other devices from many brands. It sells everything, not only Apple products.

- **Tech stack:** React 18, Vite 5, JavaScript (no TypeScript)
- **Styling:** CSS Modules (one `.module.css` per component) plus global design tokens in `src/index.css`
- **Icons:** hand-written inline SVGs in `src/components/Icons/Icons.jsx` (no icon library)
- **Routing:** `react-router-dom` 7 (`BrowserRouter` in `main.jsx`, routes in `App.jsx`)
- **Extra libraries:** `react-router-dom` only

### Folder structure

```
src/
├── main.jsx                  # React entry point (wraps App in BrowserRouter)
├── App.jsx                   # Page layout: navbar + routed <main>
├── index.css                 # Design tokens (colours, spacing, fonts) and base styles
├── components/
│   ├── Icons/Icons.jsx       # Inline SVG icons
│   ├── Navbar/
│   │   ├── Navbar.jsx        # Top navigation bar + mobile hamburger panel
│   │   ├── NavItemLink.jsx   # Router link for real pages, plain anchor for placeholders
│   │   ├── ShopMenu.jsx      # "Shop" item with categories dropdown
│   │   ├── SearchBar.jsx     # Search input (reused on desktop and mobile)
│   │   ├── navData.js        # Shop categories and nav links
│   │   └── Navbar.module.css
│   └── OfferCard/
│       ├── OfferCard.jsx     # One promo-code card
│       ├── CopyCodeButton.jsx# "Copy Code" button with "Copied!" feedback
│       └── OfferCard.module.css
└── pages/
    └── Offers/
        ├── OffersPage.jsx    # /offers page
        ├── offersData.js     # Offer content (titles, codes, minimum orders)
        └── OffersPage.module.css
```

### Routes

| Path      | Page                          |
|-----------|-------------------------------|
| `/`       | Home (empty for now)          |
| `/offers` | Deals & Promotions (Offers)   |

### How to run

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build into dist/
```

---

### 1. Navbar
- **Date:** 2026-12-04
- **What was built:** The top navigation bar, based on the team's description of the original site.
  - **Left:** the "Nexora" name, then the links **Shop** (with a categories dropdown), **New in**, **PC Builder**, and **Offers**. Only Shop has a dropdown.
  - **Right, from left to right:** search bar, **Wishlist** with a heart icon, cart icon, **Sign in**.
- **How it was implemented:**
  - **Structure:** `Navbar` renders a `<header>` with a `<nav aria-label="Main">`. The links are a `<ul>`. The first item is the `ShopMenu` component and the rest come from `NAV_LINKS` in `navData.js`, so adding or renaming a link is a one-line change. Shop categories (Smartphones, Laptops, Headphones, Smartwatches, Tablets, Accessories) live in `SHOP_CATEGORIES` in the same file.
  - **Styling:** a black (`#000`) sticky bar, 64px tall, built with flexbox. The links group sits next to the logo, and `margin-left: auto` pushes the actions group to the right. The search bar is a dark pill-shaped input with a search icon inside it. Sign in is an outlined pill that fills white on hover. All colours, spacing, and sizes come from CSS variables in `src/index.css`.
  - **Shop dropdown:** on desktop it opens on hover and on click or keyboard (Enter/Space). It closes when the mouse leaves, when you click outside, or when you press Escape, which returns focus to the Shop button. It's a dark floating panel with a short fade/slide animation. The button has `aria-expanded` and `aria-controls` for screen readers. A ref tracks whether the menu was opened by hover, so clicking right after hovering doesn't close it again.
  - **Responsive:** at 1024px and below, the links, search, wishlist, and sign in are hidden. The top row shows the logo, cart, and a hamburger button. The hamburger opens a panel under the bar with the search bar, Shop as a tap-to-expand accordion, New in, PC Builder, Offers, Wishlist, and Sign in. The panel closes on Escape, when a link is tapped, or when the window is resized to desktop width.
- **Key decisions:**
  - Team choices (asked per Rule 3): **Vite + JavaScript**, **CSS Modules**, **hamburger menu on mobile**, and the Shop categories listed above. The shop sells devices from all brands, not only Apple.
  - Icons are inline SVGs instead of an icon library, to avoid adding a dependency for six icons.
  - Assumptions where the description didn't say: the wishlist shows the heart icon plus the word "Wishlist", the cart is icon-only, Sign in is styled as an outlined pill button, and the font is the system font stack (close to Apple's San Francisco on Apple devices).
  - Links point to `#` anchors for now, since the pages don't exist yet.
- **Files changed:** `package.json`, `vite.config.js`, `index.html`, `.gitignore`, `src/main.jsx`, `src/App.jsx`, `src/index.css`, `src/components/Icons/Icons.jsx`, `src/components/Navbar/*`, `README.md`, `IMPLEMENTATION.md`
- **Known gaps:** not compared with the original site yet. The team needs to check spacing, font sizes, the search bar width, and the dropdown style against it. The search doesn't do anything yet, and there's no cart count badge.

### 2. Offers page, routing, and light navbar
- **Date:** 2026-12-04
- **What was built:** The **Offers** page ("Deals & Promotions"), opened from the Offers link in the navbar. The navbar was also restyled from black to white across the whole site.
  - A centred bold title "Deals & Promotions" and a centred paragraph: "Unlock promotional codes and store discounts on premium electronics."
  - Two see-through white cards with rounded corners, side by side:
    1. **NEXORA Launch Special**: "Get 10% off on your first order", "Minimum Order: ₹5,000", code `NEXORA10`.
    2. **Flat 2000 Off**: "Get Flat ₹2000 off on orders above ₹50,000", "Minimum Order: ₹50,000", code `FLAT2000`.
  - Each card has a "Special Offer" badge with a tag icon, a divider line, then a grey code box on the left and a lavender **Copy Code** button on the right.
- **How it was implemented:**
  - **Routing:** `react-router-dom` was added. `main.jsx` wraps the app in `BrowserRouter`, and `App.jsx` has `Routes` for `/` and `/offers` inside `<main>`. In `navData.js` a nav link can have `to` (a real page) or `href` (a placeholder). The new `NavItemLink` component renders a `NavLink` for `to` and a plain `<a>` for `href`, so New in and PC Builder still work as placeholders. `NavLink` sets `aria-current="page"` on the active link, and the CSS makes it bold. The "Nexora" logo now uses `Link` to `/`.
  - **Navbar colours:** only the design tokens in `index.css` changed. The navbar background is now `#ffffff` with dark text (`#1d1d1f`), muted grey (`#6e6e73`), a light surface (`#f5f5f7`), and a `#e5e5ea` border along the bottom. The page body is light grey (`#f2f2f5`), so the navbar is slightly brighter than the body. The Shop dropdown shadow was softened to suit the light theme. The Sign in hover still inverts correctly because it uses the same tokens.
  - **Page layout:** `OffersPage` is a `<section>` with a max width of 1040px. It has an `<h1>` (fluid size `clamp(2rem, 5vw, 3rem)`, weight 700) and a muted subtitle. The cards sit in a `<ul>` CSS grid: 2 columns on desktop and tablet, 1 column at 768px and below.
  - **Card (`OfferCard`):** an `<article>` with a flex column. The background is translucent white (`rgb(255 255 255 / 0.55)`) with `backdrop-filter: blur(16px)`, a 1px white border, a 20px radius, and a very soft shadow. The badge is a pill with a light lavender background (`#f1effd`) and the tag icon and "Special Offer" text in lavender `#c4bff7`, as the team specified. The footer row uses `margin-top: auto`, so the divider and buttons line up across both cards even if the text lengths differ. The row wraps on very narrow screens.
  - **Code box:** a `<code>` element on grey `#e5e5ea`, in a bold monospace font.
  - **Copy Code (`CopyCodeButton`):** a real `<button>` with a lavender (`#c4bff7`) background and a copy icon. Clicking it copies the code with `navigator.clipboard.writeText`. The button then shows a tick and **"Copied!"**, and switches back to the copy icon and "Copy Code" after 2 seconds. A `useEffect` timer handles this and is cleared on unmount. The label is in an `aria-live="polite"` region, so screen readers announce "Copied!".
  - **Content:** offer text lives in `src/pages/Offers/offersData.js`, so adding an offer is one new object.
  - **Icons:** `TagIcon`, `CopyIcon`, and `CheckIcon` were added to `Icons.jsx` as inline SVGs.
- **Key decisions:**
  - Team answers (Rule 3):
    - **react-router-dom** for routing, chosen over a hand-written hash router because more pages are coming. Version 7.18.7 is pinned because every 6.x release has open security advisories (open redirect / XSS). It still supports React 18.
    - **Navbar white across the whole site**, not just on Offers.
    - **Plain light grey body**, with no gradient behind the cards. Because of this, the cards' transparency is subtle.
    - **Copy Code** shows a tick and "Copied!", then goes back to normal after a few seconds (2s chosen).
  - Assumptions:
    - The "line break" in the description means a thin divider line above the code/button row.
    - The "Special Offer" badge appears on both cards.
    - The "Flat 2000 Off" title is written exactly as given (no ₹ or comma).
    - The copy button is rounded-rectangle (12px radius), not a full pill.
    - The cards stack on mobile.
- **Files changed:** `package.json`, `package-lock.json`, `src/main.jsx`, `src/App.jsx`, `src/index.css`, `src/components/Icons/Icons.jsx`, `src/components/Navbar/Navbar.jsx`, `src/components/Navbar/NavItemLink.jsx`, `src/components/Navbar/navData.js`, `src/components/Navbar/Navbar.module.css`, `src/components/OfferCard/*`, `src/pages/Offers/*`, `IMPLEMENTATION.md`
- **Known gaps:**
  - Not compared with the original yet. The team needs to check it at 1440px, 768px, and 375px.
  - The browser tool could not reach the local dev server, so this was checked with a clean production build and HTTP checks of `/offers` only, not visually.
  - Lavender `#c4bff7` text on a light lavender badge has low contrast (below WCAG AA). It is kept as specified.
  - If the clipboard is blocked (non-HTTPS origins other than localhost), the button doesn't change.
  - When deployed, a static host needs a fallback to `index.html` so a refresh on `/offers` works.
