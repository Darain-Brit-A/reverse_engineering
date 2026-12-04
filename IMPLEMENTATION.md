# Implementation Notes

How the Nexora website was built and why. Every change is documented here (see Rule 1 in [`AGENTS.md`](AGENTS.md)).

## Overview

**Nexora** is an online shop for phones, laptops, and other devices from many brands. It sells everything, not only Apple products.

- **Tech stack:** React 18, Vite 5, JavaScript (no TypeScript)
- **Styling:** CSS Modules (one `.module.css` per component) plus global design tokens in `src/index.css`
- **Icons:** hand-written inline SVGs in `src/components/Icons/Icons.jsx` (no icon library)
- **Extra libraries:** none so far

### Folder structure

```
src/
├── main.jsx                  # React entry point
├── App.jsx                   # Page layout: navbar + main
├── index.css                 # Design tokens (colours, spacing, fonts) and base styles
└── components/
    ├── Icons/Icons.jsx       # Inline SVG icons
    └── Navbar/
        ├── Navbar.jsx        # Top navigation bar + mobile hamburger panel
        ├── ShopMenu.jsx      # "Shop" item with categories dropdown
        ├── SearchBar.jsx     # Search input (reused on desktop and mobile)
        ├── navData.js        # Shop categories and nav links
        └── Navbar.module.css
```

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
