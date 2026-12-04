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

### 2. Navbar refinements: logo mark, bigger search, icons
- **Date:** 2026-12-04
- **What was built:** Changes to the navbar based on the team's feedback:
  - A rounded box with a capital **N** to the left of "Nexora". The box is **white with a black N on the home page** and **black with a white N on other pages**.
  - A bigger search bar with the placeholder **"Search devices, brands..."** and a small rounded **"/"** key box at the end.
  - The word "Wishlist" removed. The wishlist is now just the heart icon.
  - A different cart icon: a shopping bag instead of a trolley.
- **How it was implemented:**
  - **Logo mark:** a `<span>` inside the logo link, 34×34px with an 8px radius. `Navbar` takes an `isHome` prop (default `true`) that switches between the `logoMarkLight` and `logoMarkDark` classes. The mark is `aria-hidden` because the link text "Nexora" already names it.
  - **Search:** on desktop the search form now grows to fill the free space in the actions group (`flex: 1`, between 200px and 420px wide), and the input is 40px tall with a larger font. The "/" box is a `<kbd>` element positioned at the right edge of the input. It hides while the input is focused, and the browser's built-in clear "×" is hidden so they don't overlap. `SearchBar` takes a `shortcut` prop: when it's on, pressing **/** anywhere on the page (except while typing in a field) focuses the search bar. That's what the "/" hint suggests. The mobile search bar doesn't show the hint, since phones have no keyboard shortcut.
  - **Wishlist:** icon-only link with `aria-label="Wishlist"` for screen readers. In the mobile menu panel it still shows the word "Wishlist" next to the heart, because that panel is a text list.
  - **Cart:** replaced the `CartIcon` SVG with a shopping-bag outline.
- **Key decisions:**
  - There's no routing yet, so "home page vs other pages" is controlled by the `isHome` prop. Once pages are added, set it from the current route. Choosing a router is a major choice to ask the team about (Rule 3).
  - The black logo box gets a thin dark-grey border, because otherwise it would be invisible on the black navbar.
  - The new cart icon's shape wasn't specified, so a shopping bag was chosen. Easy to swap if the original uses something else.
- **Files changed:** `src/components/Navbar/Navbar.jsx`, `src/components/Navbar/SearchBar.jsx`, `src/components/Navbar/Navbar.module.css`, `src/components/Icons/Icons.jsx`, `IMPLEMENTATION.md`
- **Known gaps:** the team needs to compare the logo box size, the search bar width, and the cart icon with the original.

### 3. Logo hover colour
- **Date:** 2026-12-04
- **What was built:** Hovering over the Nexora logo turns the N box lavender (`#6d7fea`).
- **How it was implemented:** added a `--color-lavender: #6d7fea` design token in `src/index.css`. In `Navbar.module.css`, `.logo:hover .logoMark` (and `:focus-visible`, so keyboard users see it too) sets the box background and border to lavender and the N to white, with a 150ms colour transition. It works the same for the white (home) and black (other pages) versions of the box.
- **Key decisions:** the description said the icon turns lavender, so the box background changes colour. The N turns white so it stays readable on lavender. The "Nexora" text stays white.
- **Files changed:** `src/index.css`, `src/components/Navbar/Navbar.module.css`, `IMPLEMENTATION.md`
- **Known gaps:** the team should confirm the N should be white on hover.

### 4. Logo text turns lavender on hover
- **Date:** 2026-12-04
- **What was built:** On hover, the "Nexora" text now also turns lavender (`#6d7fea`), not just the N box. This replaces the decision in entry 3 to keep the text white.
- **How it was implemented:** added `.logo:hover` / `.logo:focus-visible { color: var(--color-lavender) }` with a 150ms colour transition on `.logo`, in `Navbar.module.css`. The box still turns lavender with a white N.
- **Key decisions:** team feedback: the whole logo (box and text) goes lavender on hover.
- **Files changed:** `src/components/Navbar/Navbar.module.css`, `IMPLEMENTATION.md`
- **Known gaps:** None.

### 5. Logo: bottom-to-top lavender fill, lowercase "nexora"
- **Date:** 2026-12-04
- **What was built:** Corrections from the team:
  - The "nexora" text does **not** turn lavender on hover. This reverts entry 4.
  - On hover, the lavender **fills the box slowly from bottom to top**, instead of an instant colour change.
  - The brand name is lowercase: **"nexora"**. The box still shows a capital **N**.
- **How it was implemented:**
  - Removed the `.logo:hover { color }` rule, so the text stays white.
  - The box now has a lavender `linear-gradient` background layer anchored to the bottom (`background-position: bottom`) at `background-size: 100% 0%`. On hover it animates to `100% 100%`, so the colour rises from the bottom edge to the top. The base white/black colour sits underneath as `background-color`. The N changes to white and the border to lavender at the same speed.
  - Added a `--transition-fill: 400ms ease` token for this slower animation, separate from `--transition-fast`.
  - Changed the link text in `Navbar.jsx` from "Nexora" to "nexora".
- **Key decisions:** the fill uses an animated background layer instead of an extra element, so the markup stays the same and the rounded corners clip it automatically. 400ms was chosen for "slowly". The exact speed can be tuned in the token.
- **Files changed:** `src/index.css`, `src/components/Navbar/Navbar.module.css`, `src/components/Navbar/Navbar.jsx`, `IMPLEMENTATION.md`
- **Known gaps:** the team should compare the fill speed with the original.
