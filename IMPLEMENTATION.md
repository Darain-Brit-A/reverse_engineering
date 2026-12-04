# Implementation Notes

How the Nexora website was built and why. Every change is documented here (see Rule 1 in [`AGENTS.md`](AGENTS.md)).

## Overview

**Nexora** is an online shop for phones, laptops, and other devices from many brands. It sells everything, not only Apple products.

- **Tech stack:** React 18, Vite 5, JavaScript (no TypeScript)
- **Styling:** CSS Modules (one `.module.css` per component) plus global design tokens in `src/index.css`
- **Icons:** hand-written inline SVGs in `src/components/Icons/Icons.jsx` (no icon library)
- **Routing:** `react-router-dom` 7 (`BrowserRouter` in `main.jsx`, routes in `App.jsx`)
- **3D:** `three` 0.170, `@react-three/fiber` 8 and `@react-three/drei` 9 (the React 18 line), used only on the PC Builder page, which is lazy-loaded
- **Extra libraries:** `react-router-dom`, `three`, `@react-three/fiber`, `@react-three/drei`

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
│   ├── Footer/
│   │   ├── Footer.jsx        # Black site-wide footer: newsletter, contact, link columns, wordmark
│   │   ├── footerData.js     # Footer link columns, contact details, social links
│   │   └── Footer.module.css
│   ├── ScrollProgress/
│   │   ├── ScrollProgress.jsx        # Purple → orange scroll progress bar on top of the navbar
│   │   └── ScrollProgress.module.css
│   ├── OfferCard/
│   │   ├── OfferCard.jsx     # One promo-code card
│   │   ├── CopyCodeButton.jsx# "Copy Code" button with "Copied!" feedback
│   │   └── OfferCard.module.css
│   └── PcBuilder/
│       ├── PartSlot.jsx      # Sidebar slot (Processor, Motherboard, ...) with green tick
│       ├── ProductCard.jsx   # Selectable product card in the middle grid
│       ├── BuildViewer.jsx   # Grey 3D window + zoom in / zoom out / rotate buttons
│       ├── BuildSummary.jsx  # White panel: Open up slider, power, prices, Add PC to Cart
│       ├── PcBuilder.module.css
│       └── models/
│           ├── partModels.js # Which 3D model each slot uses
│           ├── BuildPart.jsx # Positions a part (assembled ↔ exploded) and grows it in
│           └── CpuModel.jsx  # Processor model built from simple shapes
├── hooks/
│   └── useInView.js          # True while an element (by id) is visible on screen
└── pages/
    ├── Offers/
    │   ├── OffersPage.jsx    # /offers page
    │   ├── offersData.js     # Offer content (titles, codes, minimum orders)
    │   └── OffersPage.module.css
    └── PcBuilder/
        ├── PcBuilderPage.jsx # /pc-builder page and all build state
        ├── pcBuilderData.js  # Slots, products, 3D positions, rupee formatting
        └── PcBuilderPage.module.css
```

### Routes

| Path      | Page                          |
|-----------|-------------------------------|
| `/`       | Home (empty for now)          |
| `/offers` | Deals & Promotions (Offers)   |
| `/pc-builder` | Build your PC (PC Builder) |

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

### 6. Offers page, routing, and light navbar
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

### 7. Merge: navbar refinements + Offers routing
- **Date:** 2026-12-04
- **What was built:** Merged the teammate's navbar work (entries 2–5) with the Offers page and routing (entry 6).
- **How it was implemented:**
  - The logo keeps the teammate's N box and lowercase "nexora", but is now a React Router `Link` to `/` instead of a plain `<a>`, so it doesn't reload the page.
  - `App.jsx` now sets `Navbar`'s `isHome` prop from the current route (`useLocation().pathname === '/'`). Entry 2 asked for this once routing existed: the logo box is white on the home page and black on other pages, such as `/offers`.
- **Key decisions:** merged instead of rebasing, so shared history isn't rewritten (Rule 2). Entry 6 was renumbered from 2 because both branches had used number 2.
- **Files changed:** `src/components/Navbar/Navbar.jsx`, `src/App.jsx`, `IMPLEMENTATION.md`
- **Known gaps:** the black logo box was designed for the old black navbar. On the new white navbar the team should check that it still looks right on `/offers`.

### 8. Default lavender is now #5a70f0
- **Date:** 2026-12-04
- **What was built:** Every lavender on the site now uses **`#5a70f0`**: the logo box hover fill, the "Special Offer" badge text and icon, and the Copy Code button. This replaces `#6d7fea` (entries 3–5) and `#c4bff7` (entry 6).
- **How it was implemented:**
  - In `src/index.css`, the two `--color-lavender` definitions (one from each branch) became a single token: `--color-lavender: #5a70f0`. All components already used the variable, so nothing else needed recolouring.
  - `--color-lavender-light` (the badge background) changed from `#f1effd` to `#eef1fe`, a pale tint of the new blue-lavender.
  - The Copy Code button text and icons changed from dark to white, because dark text is hard to read on the deeper `#5a70f0`.
  - Added a **Brand colours** section to `AGENTS.md` saying that "lavender" always means `#5a70f0`, through the `--color-lavender` variable.
- **Key decisions:** the team asked for this colour as the site-wide default. The white button text and the new light tint are my own choices to keep things readable and in the same hue.
- **Files changed:** `src/index.css`, `src/components/OfferCard/OfferCard.module.css`, `AGENTS.md`, `IMPLEMENTATION.md`
- **Known gaps:** the team should compare the badge tint and the button text colour with the original. The badge text contrast is about 3.7:1 on its tint, below WCAG AA (4.5:1) for small text. It is still much better than the old `#c4bff7`.

### 9. Scroll progress bar on top of the navbar
- **Date:** 2026-12-04
- **What was built:** A thin (3px) bar along the very top edge of the navbar. It grows from left to right as you scroll down the page, and its colour runs from **purple** through pink to **orange**. It's part of the navbar, so it appears on every page.
- **How it was implemented:**
  - New `ScrollProgress` component, rendered as the first child of the navbar's `<header>`. The header is sticky, so the bar stays at the top of the screen while scrolling.
  - **Progress:** `scrollY / (scrollHeight − innerHeight)`, clamped between 0 and 1. It's recalculated on `scroll` and `resize`, and through a `ResizeObserver` on `<body>`, so it stays correct when the page height changes (switching routes, content loading). Updates are throttled with `requestAnimationFrame` and written to a `--scroll-progress` CSS variable on the bar, not React state, so scrolling never re-renders anything.
  - **Gradient:** the bar always spans the full width with a `linear-gradient(90deg, purple, pink, orange)`. `clip-path: inset(0 calc((1 − progress) × 100%) 0 0)` hides the part not reached yet. The colours stay fixed in place along the width: halfway down the page you see purple → pink, and orange only appears near the bottom. That matches "as we scroll it goes from purple to orange".
  - New tokens in `src/index.css`: `--color-progress-start: #7c3aed` (purple), `--color-progress-mid: #ec4899` (pink), `--color-progress-end: #f97316` (orange), `--scroll-progress-height: 3px`.
- **Key decisions:**
  - The exact shades and the 3px height weren't specified, so I picked a vivid purple, pink, and orange and a "small" 3px height. Each is one token to tweak.
  - Purple is kept separate from the brand lavender (`#5a70f0`), because the team asked for purple here.
  - The bar sits in the navbar, not in each page, so every page gets it without extra code.
- **Files changed:** `src/components/ScrollProgress/ScrollProgress.jsx`, `src/components/ScrollProgress/ScrollProgress.module.css`, `src/components/Navbar/Navbar.jsx`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** the home page has no content yet, so it doesn't scroll and the bar stays empty there. It can be seen on pages that are taller than the screen. The team should compare the shades and thickness with the original.

### 10. Black site-wide footer
- **Date:** 2026-12-04
- **What was built:** A black footer on every page, built from the team's description, from top to bottom:
  1. **Newsletter ("The Drop"):** a 1cm horizontal dash plus the label **THE DROP**, then the large white headline **"One email a week."** Below that, one row with the grey line **"Only when it's worth it."** on the left, a **you@domain.com** email field to its right, and a **black arrow in a white circle** at the far right. A divider line runs under that row, then the grey fine print: *New launches, restocks and the occasional honest "skip this one". Unsubscribe at any time.*
  2. **Four evenly spaced columns:**
     - **Contact:** lavender location pin + "NEXORA HQ, Koramangala, Banglore 560034", lavender phone + "+91 1800-NEXORA", lavender mail + "support@nexora.com", then Instagram, Twitter, YouTube, and LinkedIn icons in white, each in a round bubble.
     - **Shop:** Smartphone, Laptops, Headphones, Smartwatches, Tablets, Accessories.
     - **Account:** Profile, Order, Wishlist, Cart, Sign in, Create account.
     - **Company:** About, Contact, FAQ, Offers.
  3. **Giant "nexora" wordmark** in white, about 3/4 of the page width.
- **How it was implemented:**
  - **Structure:** `Footer` renders a `<footer>`, added to `App.jsx` after `<main>`, so it's on every route. The newsletter is a `<section>` with an `<h2>`, and the email form has a visually hidden `<label>`, `type="email"`, `required`, and a submit `<button aria-label="Subscribe">`. The contact details use `<address>`. Phone and email are real `tel:` and `mailto:` links. Each link column is a `<nav aria-label>` with an `<h3>` and a `<ul>`. The wordmark is `aria-hidden`, since it's decorative.
  - **Data:** column links, contact details, and social links live in `footerData.js`. Links reuse the teammate's `NavItemLink`, so **Offers** is a real router link to `/offers` (it turns white when you're on that page). The rest are `#` placeholders for now.
  - **Styling:** all colours are new tokens in `src/index.css`: `--color-footer-bg #000`, `--color-footer-text #fff`, `--color-footer-muted #8e8e93` (grey), `--color-footer-surface`, and `--color-footer-border`. Following the description, everything after the headline is grey, while the symbols use lavender (contact icons, via `--color-lavender`) or white (social icons, arrow bubble). The dash is literally `width: 1cm`. The headline reuses `--font-size-title`. The four columns are a CSS grid of `repeat(4, minmax(0, 1fr))`, so they're evenly spaced. The wordmark size is a `--footer-wordmark-size: 25vw` token, so its width scales with the window. The footer has `overflow: hidden`, so it can never cause sideways scrolling.
  - **Hover/focus:** grey links and contact links turn white on hover, social bubbles get a dark fill, and the arrow nudges right. While the email field is focused, the arrow bubble gets a lavender ring, since the field itself has no border.
  - **Icons:** `MapPinIcon`, `PhoneIcon`, `MailIcon`, `ArrowRightIcon`, `InstagramIcon`, `TwitterIcon`, `YoutubeIcon`, and `LinkedinIcon` were added to `Icons.jsx` as inline SVG outlines (no icon library).
  - **Responsive:** 2×2 columns at 900px and below. At 768px and below, the email field drops under "Only when it's worth it." and goes full width. A single column at 480px and below.
- **Key decisions / assumptions:**
  - The "large line break" is read as a thin divider line under the email row, with spacing around it, matching how "line break" was read on the Offers page (entry 6).
  - The email field has no visible box. The divider line under the row acts as its underline.
  - "Email symbol in purple" uses the same lavender as the other two contact icons, for consistency (AGENTS.md: lavender is `#5a70f0`). It can be split into a separate purple if the original differs.
  - Twitter uses the X mark, since that's its current logo.
  - The "THE DROP" label and dash are white, and the column headings (Shop / Account / Company) are grey, following "from here everything is in grey".
  - Text is copied exactly as given, including "Smartphone" (singular), "Order", and "Banglore".
  - The subscribe form doesn't send anything yet. The browser checks the email format, then nothing happens.
- **Files changed:** `src/components/Footer/*`, `src/components/Icons/Icons.jsx`, `src/App.jsx`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:**
  - Not checked visually. Verified with a clean production build only. The team needs to compare it with the original at 1440px, 768px, and 375px.
  - The wordmark width depends on the system font, so `25vw` is an estimate of "3/4 of the page". Adjust the token if it's too wide or narrow.
  - The social links point to `#` placeholders.

### 11. Navbar slides away at the footer, black bold Sign in
- **Date:** 2026-12-04
- **What was built:** Two navbar changes from the team:
  - When the footer scrolls into view, the navbar **slides up** out of the screen. It slides back down when you scroll up and the footer leaves the screen.
  - The **Sign in** button is now **black with white, bold text**, replacing the outlined pill from entry 1.
- **How it was implemented:**
  - **New hook `useInView(id)`** in `src/hooks/useInView.js`. It finds the element by id and watches it with an `IntersectionObserver`, returning `true` while any part of it is on screen. It doesn't need scroll listeners, so it costs nothing while scrolling. A `-1px` bottom `rootMargin` stops a footer that only *touches* the bottom edge (as on the empty home page, where `<main>` fills exactly one screen) from counting as visible.
  - `Footer` now has `id="site-footer"`, exported as `FOOTER_ID`, so the id is defined in one place. `Navbar` calls `useInView(FOOTER_ID)` and adds a `headerHidden` class to the `<header>` while the footer is visible.
  - **Slide:** `.headerHidden { transform: translateY(-100%) }` on the sticky header, with a `transform` transition using a new `--transition-slide: 300ms ease` token. Because the scroll progress bar lives inside the header, it slides away with it.
  - **Sign in:** background and border `--color-black` (`#000`), text `--color-white`, `font-weight: 700`. On hover it fades slightly (`opacity: 0.8`). New `--color-black` and `--color-white` tokens were added to `index.css`. The mobile menu's "Sign in" link is a plain text row and wasn't changed.
- **Key decisions:**
  - The navbar hides as soon as the first pixel of the footer appears ("when the footer enters").
  - Sliding uses `transform`, not changing `top` or height, so the page doesn't jump and the animation is smooth.
  - Hover for the black button wasn't described, so it fades slightly instead of changing colour.
- **Files changed:** `src/hooks/useInView.js`, `src/components/Navbar/Navbar.jsx`, `src/components/Navbar/Navbar.module.css`, `src/components/Footer/Footer.jsx`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** the team should compare the slide speed (300ms) and the moment the navbar hides with the original. Not checked visually, only with a clean production build.

### 12. PC Builder page
- **Date:** 2026-12-04
- **What was built:** The **PC Builder** page at `/pc-builder`, linked from **PC Builder** in the navbar.
  - **Heading:** a small lavender line, then **"CUSTOM PC"** in lavender, then **"Build your PC"** in bold black.
  - **Left sidebar:** 8 rounded slots, one below the other: Processor, Motherboard, Memory, Graphics card, Cooler, Power supply, Case, Storage. Each shows its name in bold black and "Not chosen" in smaller grey text. Once a part is chosen, the grey text shows the part's name and a green tick appears on the right.
  - **Middle:** a 2×2 grid of product cards for the selected slot. Processor is selected by default. Each card has the brand in lavender, the name in bold black, small grey spec chips, the price in bold black, and "60 left" in green at the bottom left:
    - Vertex V5 8600: 6 cores · Socket V7 · 65 W, ₹18,900
    - Vertex V9 9900X: 12 cores · Socket V7 · 140 W · Unlocked, ₹44,900
    - Corex C5 14500: 14 cores · Socket C17 · 80 W, ₹21,900
    - Corex C9 14900K: 14 cores · Socket C17 · 180 W · Unlocked, ₹52,900
  - **Right:** a grey 3D window, as tall as the four cards, with round **+ / − / rotate** buttons in its top-right. Below it is a white panel with:
    - the **Open up** slider (fills lavender-blue)
    - a yellow-outlined bolt with **Power use** in grey and the watts in bold black (default `0W`)
    - a grey divider
    - **Parts ₹0** in grey and **Price ₹0** in bold black
    - "Choose a part for every slot" in small grey text
    - **Add PC to Cart** with a cart icon: grey normally, light lavender on hover
    - **Start again**
- **How it was implemented:**
  - **Data (`pcBuilderData.js`):**
    - `SLOTS` lists the 8 slots. Each has a 3D `position` (where the part sits when assembled) and an `explode` direction (where it moves when opened up).
    - `PRODUCTS` holds the options per slot. Only `processor` has products so far.
    - Adding motherboards and other parts later means adding an array here and a model in `partModels.js`. The page doesn't need to change.
  - **State (`PcBuilderPage`):** `activeSlotId` (which slot's cards are showing), `build` (chosen product id per slot, so **only one product per slot**), `explode` (0–1 from the slider), and `status` (for the cart message).
    - Power use and Parts/Price are totals over the chosen parts. Parts and Price show the same value, as requested.
    - Clicking a sidebar slot switches the middle grid. Slots with no products yet show "<Part> options are coming soon."
    - Clicking a card chooses it. Clicking another card in the same slot replaces it, and clicking the chosen card again un-chooses it.
    - **Start again** clears every part, puts the slider back to 0, and returns to Processor.
  - **Add PC to Cart:** there is no cart yet. With slots still empty, the hint changes to "Choose a part for every slot before adding to cart". With every slot filled, it says "PC added to cart". The message is in an `aria-live` region so screen readers announce it.
  - **3D (`BuildViewer`):**
    - A react-three-fiber `Canvas` with hemisphere and directional lights and drei `ContactShadows`. No HDR environment, so nothing is fetched from a CDN.
    - Every chosen part with a model is drawn in a `BuildPart`. It grows in when the part appears and eases between its assembled and exploded position as **Open up** moves.
    - The view re-centres on the build, so exploded parts stay in frame.
    - **+ / −** ease the camera zoom between 0.6× and 2.4×. **Rotate** turns the whole build 45° per click.
    - You can also drag to orbit with drei `OrbitControls`. Wheel zoom and panning are off, so scrolling the page still works.
  - **Processor model (`CpuModel`):** built in code from simple shapes:
    - a green substrate
    - a rounded metal lid
    - a brand stripe (lavender for Vertex, dark for Corex)
    - a gold badge on Unlocked chips
    - a gold corner marker
    - 196 gold pins drawn as one instanced mesh, so they cost a single draw call
  - **Layout:** a CSS grid of `240px | 1fr | 320–400px`.
    - The product grid uses `grid-auto-rows: 1fr; height: 100%`, so the cards, sidebar, and 3D window line up in height.
    - At 1024px and below everything stacks. The slots become a horizontal scrolling row with scroll-snap, then the cards, then the 3D window.
    - At 600px and below the cards are a single column.
  - **Loading:** `App.jsx` loads the page with `React.lazy` + `Suspense`, so the ~230 KB (gzipped) 3D chunk only downloads when someone opens PC Builder. The rest of the site's bundle didn't grow.
  - **Tokens:** added `--color-viewer-bg`, `--color-chip-bg`, `--color-success`, `--color-bolt`, `--color-button-muted` to `index.css`. Added `PlusIcon`, `MinusIcon`, `RotateIcon`, `BoltIcon` to `Icons.jsx`.
- **Key decisions:**
  - Team answers (Rule 3):
    - **Layout:** sidebar on the left, cards in the middle, 3D window on the right. The team asked to **remove the 2 empty slots** under the sidebar and to put the **+ / − / rotate buttons in the top-right** of the grey window.
    - **3D library:** react-three-fiber + drei. Fiber 8 / drei 9 are used because fiber 9 needs React 19.
    - **Models:** simple models built in code, so there are no downloads or licences.
    - **Open up:** an exploded view.
  - Assumptions:
    - The watts value sits on the right of the Power use row, opposite its label.
    - "140 w" is written "140 W" to match the other cards.
    - ₹52900 is shown as ₹52,900.
    - Selected cards get a lavender border and the same green tick as the sidebar.
    - Clicking a chosen card again un-chooses it.
    - "Start again" is an underlined text button.
- **Files changed:** `package.json`, `package-lock.json`, `src/App.jsx`, `src/index.css`, `src/components/Icons/Icons.jsx`, `src/components/Navbar/navData.js`, `src/components/PcBuilder/*`, `src/pages/PcBuilder/*`, `IMPLEMENTATION.md`
- **Known gaps:**
  - Only processors have products and a 3D model. Other slots show "coming soon", and the per-slot middle views are for later, as the team said.
  - Because of that, **Add PC to Cart can't succeed yet**, and there is no real cart.
  - On desktop the 8-slot sidebar is taller than four compact cards, so the cards stretch and have some empty space above "60 left".
  - On mobile the 3D window is below the cards, so you scroll down to see the model.
  - Checked locally with headless Chrome at 1440px, 768px, and 375px: choosing, switching, un-choosing, zoom, rotate, open up, the cart message, and start again all work, with no console errors and no sideways scrolling. It has not been compared with the original yet.
