# Implementation Notes

How the Nexora website was built and why. Every change is documented here (see Rule 1 in [`AGENTS.md`](AGENTS.md)).

## Overview

**Nexora** is an online shop for phones, laptops, and other devices from many brands. It sells everything, not only Apple products.

- **Tech stack:** React 18, Vite 5, JavaScript (no TypeScript)
- **Styling:** CSS Modules (one `.module.css` per component) plus global design tokens in `src/index.css`
- **Icons:** hand-written inline SVGs in `src/components/Icons/Icons.jsx` (no icon library)
- **Routing:** `react-router-dom` 7 (`BrowserRouter` in `main.jsx`, routes in `App.jsx`)
- **3D:** `three` 0.170, `@react-three/fiber` 8 and `@react-three/drei` 9 (the React 18 line), used on the PC Builder page (lazy-loaded) and in the product page's 3D view (loaded on first use)
- **Extra libraries:** `react-router-dom`, `three`, `@react-three/fiber`, `@react-three/drei`

### Folder structure

```
src/
├── main.jsx                  # React entry point (wraps App in BrowserRouter)
├── App.jsx                   # Page layout: navbar + routed <main>
├── assets/
│   ├── categories/           # The 6 category photos (free Unsplash photos, credits in entry 59)
│   └── products/             # One photo per catalogue product (free Unsplash photos, credits in entry 74)
├── data/
│   └── products.js           # All 24 catalogue products: prices, photo, colours, specs, reviews, 3D model
├── index.css                 # Design tokens (colours, spacing, fonts) and base styles
├── components/
│   ├── BubbleCursor/
│   │   ├── BubbleCursor.jsx  # Site-wide lavender dot + trailing ring cursor
│   │   └── BubbleCursor.module.css
│   ├── HeroCarousel/
│   │   ├── HeroCarousel.jsx  # Home hero: rotation, 12s auto-switch, cursor tilt, scroll-out
│   │   ├── CarouselWheel.jsx # Big 3D wheel of slides + draggable floor ring + light
│   │   ├── HeroPanel.jsx     # Left info panel (index, label, title, text, Shop button)
│   │   ├── HeroCategoryNav.jsx # Bottom bar: 01 Smartphones ... 06 Accessories, active one lit
│   │   ├── ScrollCue.jsx     # "SCROLL" with a thin track and a sliding white thumb
│   │   ├── carouselData.js   # The 6 slides (colour, texts, photo, gradient)
│   │   └── HeroCarousel.module.css
│   ├── Icons/Icons.jsx       # Inline SVG icons
│   ├── Navbar/
│   │   ├── Navbar.jsx        # Top navigation bar + mobile hamburger panel
│   │   ├── NavItemLink.jsx   # Router link for real pages, plain anchor for placeholders
│   │   ├── UserMenu.jsx      # Signed-in name pill + white dropdown (email, Profile, Orders, Wishlist, Sign out)
│   │   ├── ShopMenu.jsx      # "Shop" item with categories dropdown
│   │   ├── SearchBar.jsx     # Search input (reused on desktop and mobile)
│   │   ├── navData.js        # Shop categories and nav links
│   │   └── Navbar.module.css
│   ├── Footer/
│   │   ├── Footer.jsx        # Black site-wide footer: newsletter, contact, link columns, wordmark
│   │   ├── footerData.js     # Footer link columns, contact details, social links
│   │   └── Footer.module.css
│   ├── TextMarquee/
│   │   ├── TextMarquee.jsx   # Two rows of text scrolling in opposite directions, sparkle between words
│   │   ├── marqueeData.js    # The words for each row and its speed (placeholders for now)
│   │   └── TextMarquee.module.css
│   ├── ScrollRevealText/
│   │   ├── ScrollRevealText.jsx # Paragraph whose words turn from grey to black as you scroll
│   │   └── ScrollRevealText.module.css
│   ├── WhyNexora/
│   │   ├── WhyNexora.jsx     # "— why nexora" label (left 1/4) + big heading (right 3/4)
│   │   ├── whyNexoraData.js  # Label and heading text (heading is a placeholder for now)
│   │   └── WhyNexora.module.css
│   ├── SectionLabel/
│   │   ├── SectionLabel.jsx  # Small lavender "— label" with a dash, shared by home sections
│   │   └── SectionLabel.module.css
│   ├── Departments/
│   │   ├── Departments.jsx   # "— The departments" label + big title (left) and paragraph (right)
│   │   ├── departmentsData.js# Label, two-line title and intro paragraph
│   │   └── Departments.module.css
│   ├── DepartmentGrid/
│   │   ├── DepartmentGrid.jsx # Six rounded boxes in a bento layout, one per category
│   │   └── DepartmentGrid.module.css
│   ├── TheEdit/
│   │   ├── TheEdit.jsx       # Title, pill of 3 tabs, four products that change per tab
│   │   ├── editData.js       # Label, title, tabs and sample products
│   │   └── TheEdit.module.css
│   ├── LaunchBanner/
│   │   ├── LaunchBanner.jsx  # Full-width lavender "Nexora launch special" box (reads the launch offer)
│   │   └── LaunchBanner.module.css
│   ├── BrandMarquee/
│   │   ├── BrandMarquee.jsx  # "Authorized partner" band: outlined brand names scrolling right to left
│   │   ├── brandData.js      # Label and brand names (placeholders for now)
│   │   └── BrandMarquee.module.css
│   ├── Customers/
│   │   ├── Customers.jsx     # "customers": stacked initial circles + big review box
│   │   ├── customersData.js  # Names and reviews (placeholders for now)
│   │   └── Customers.module.css
│   ├── ServiceColumns/
│   │   ├── ServiceColumns.jsx # Four columns closed in by top/bottom lines and vertical dividers
│   │   ├── serviceColumnsData.js # Column titles and text (placeholders for now)
│   │   └── ServiceColumns.module.css
│   ├── Spotlight/
│   │   ├── Spotlight.jsx     # Black band: "- Spotlight" label + big headline + scroll showcase
│   │   ├── SpotlightShowcase.jsx # Pinned rounded panel; product cards roll right to left on scroll
│   │   ├── SpotlightShowcase.module.css
│   │   ├── spotlightData.js
│   │   └── Spotlight.module.css
│   ├── WhyPoints/
│   │   ├── WhyPoints.jsx     # Faint 3/4 line + four columns hanging from it, split by faint vertical lines
│   │   ├── whyPointsData.js  # Title and paragraph of each column (first one given, rest are samples)
│   │   └── WhyPoints.module.css
│   ├── Starfield/
│   │   ├── Starfield.jsx     # Black space background with twinkling stars
│   │   └── Starfield.module.css
│   ├── ScrollProgress/
│   │   ├── ScrollProgress.jsx        # Purple → orange scroll progress bar on top of the navbar
│   │   └── ScrollProgress.module.css
│   ├── OrderSummary/
│   │   ├── OrderSummary.jsx  # Totals + promo code box, shared by the cart and checkout
│   │   └── OrderSummary.module.css
│   ├── OfferCard/
│   │   ├── OfferCard.jsx     # One promo-code card
│   │   ├── CopyCodeButton.jsx# "Copy Code" button with "Copied!" feedback
│   │   └── OfferCard.module.css
│   ├── NewIn/
│   │   ├── FilterSidebar.jsx # Filters box: category, brand, price, rating, Apply / Reset
│   │   ├── OptionGroup.jsx   # Bulleted single-choice group (CATEGORY, BRAND)
│   │   ├── PriceInput.jsx    # Min/Max box with press-and-hold up/down triangles
│   │   ├── RatingFilter.jsx  # "4 Stars & Above" options with lavender selected state
│   │   ├── SortMenu.jsx      # "Newest First" sort dropdown
│   │   ├── ProductTile.jsx   # Catalogue card: photo (links to the product page), NEW, heart, rating, price
│   │   ├── AddButton.jsx     # "+ Add" → spinner → green "Added"
│   │   ├── Pagination.jsx    # ‹ 1 2 › page buttons under the grid
│   │   └── NewIn.module.css
│   ├── Product/
│   │   ├── ProductGallery.jsx   # Big rounded photo box (ZOOM cursor, full-screen on click) + Photo / 3D switch
│   │   ├── ProductViewer3D.jsx  # The 3D view: simple model in the chosen colour, "Open up" spreads its parts
│   │   ├── productModels.js     # The parts of each simple 3D model (phone, laptop, watch, ...)
│   │   ├── ProductInfo.jsx      # Brand, name, stars, price, colour, quantity, stock, Add to cart / Buy now
│   │   ├── StarRating.jsx       # Grey stars with yellow ones filled to the rating
│   │   ├── ProductSpecs.jsx     # "Technical specifications"
│   │   ├── ProductReviews.jsx   # "Customer reviews"
│   │   └── Product.module.css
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
├── wishlist/
│   └── WishlistContext.jsx   # The wishlist kept in the browser: items, toggle, remove
├── cart/
│   ├── CartContext.jsx       # The cart kept in the browser: items, quantities, promo code
│   └── pricing.js            # Promo code rules, delivery methods, subtotal / discount / total
├── auth/
│   └── AuthContext.jsx       # Demo login kept in the browser: user, signIn, createAccount, signOut
├── hooks/
│   ├── useInView.js          # True while an element (by id) is visible on screen
│   └── useScrolled.js        # True once the page has been scrolled down a little
├── utils/
│   ├── formatRupees.js       # ₹ with Indian digit grouping (shared by all pages)
│   └── storage.js            # Safe localStorage helpers (used by the login and the cart)
└── pages/
    ├── Auth/
    │   ├── LoginPage.jsx     # /login: email + password, link to Create account
    │   ├── CreateAccountPage.jsx # /create-account: name, email, password
    │   ├── ForgotPasswordDialog.jsx # "Forgot password?" popup: email + Send code, then slides down
    │   ├── AuthLayout.jsx    # The white card both pages sit in
    │   ├── AuthField.jsx     # A label linked to its input
    │   └── Auth.module.css
    ├── Cart/
    │   ├── CartPage.jsx      # /cart: item boxes on the left, order summary on the right
    │   ├── CartItem.jsx      # One item box: picture, quantity, line total, remove
    │   └── Cart.module.css
    ├── Checkout/
    │   ├── CheckoutPage.jsx  # /checkout: stepper, current step, order summary
    │   ├── Stepper.jsx       # The four numbered circles joined by lines
    │   ├── CustomerStep.jsx  # Step 1: name, email, phone
    │   ├── ShippingStep.jsx  # Step 2: address
    │   ├── DeliveryStep.jsx  # Step 3: delivery method
    │   ├── PaymentStep.jsx   # Step 4: the "Simulated Payment" box
    │   ├── paymentData.js    # Payment methods, the VPA, the delivery date text
    │   ├── OrderPlaced.jsx   # The simulated "Order placed" screen
    │   └── Checkout.module.css
    ├── Home/
    │   ├── HomePage.jsx      # / page (black space background + hero carousel)
    │   └── HomePage.module.css
    ├── NewIn/
    │   ├── NewInPage.jsx     # /new-in page: header, search, sort, sidebar + product grid
    │   ├── newInData.js      # Filter and sort options, page size, filtering/sorting (products come from data/)
    │   └── NewInPage.module.css
    ├── Product/
    │   └── ProductPage.jsx   # /product/:id: gallery + details, then specs and reviews
    ├── Offers/
    │   ├── OffersPage.jsx    # /offers page
    │   ├── offersData.js     # Offer content (titles, codes, minimum orders)
    │   └── OffersPage.module.css
    ├── Wishlist/
    │   ├── WishlistPage.jsx  # /wishlist: saved items on the left, summary on the right, empty state
    │   └── Wishlist.module.css
    └── PcBuilder/
        ├── PcBuilderPage.jsx # /pc-builder page and all build state
        ├── pcBuilderData.js  # Slots, products, 3D positions
        └── PcBuilderPage.module.css
```

### Routes

| Path      | Page                          |
|-----------|-------------------------------|
| `/`       | Home (3D hero carousel)       |
| `/new-in` | Explore Catalogue (New in)    |
| `/offers` | Deals & Promotions (Offers)   |
| `/product/:id` | One product: photo / 3D, details, specs, reviews |
| `/pc-builder` | Build your PC (PC Builder) |
| `/cart` | Your cart (items + order summary) |
| `/checkout` | Checkout: 4 steps (customer details, shipping address, delivery method, simulated payment) |
| `/wishlist` | Your wishlist (saved products, like the cart) |
| `/login` | Sign in (demo login) |
| `/create-account` | Create account (demo login) |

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

### 12. Site-wide bubble cursor
- **Date:** 2026-12-04
- **What was built:** A custom cursor on every page. A small **lavender dot** sits exactly on the pointer, and a **hollow lavender ring** follows it smoothly with a slight lag. Over anything clickable (links, buttons, inputs), the ring **grows to about 2x** and fills with a soft lavender tint. The normal arrow is hidden.
- **How it was implemented:**
  - **Component:** `BubbleCursor` is rendered once in `App.jsx`, after the footer, so it works on every route. It renders two `aria-hidden` `<div>`s (ring and dot) with `position: fixed`, `pointer-events: none` (they never block clicks), and `z-index: 9999` (above the navbar).
  - **Movement:** a `mousemove` listener moves the dot straight to the pointer. A `requestAnimationFrame` loop moves the ring 18% of the remaining distance each frame (`RING_EASE = 0.18`), which creates the smooth trailing lag. Positions are written straight to `style.transform` (`translate3d(...) translate(-50%, -50%)`, so both stay centred on the pointer), not React state, so the mouse never causes re-renders.
  - **Hover:** a `mouseover` listener checks `target.closest('a, button, [role="button"], input, select, textarea, label, summary')` and sets `data-hover` on the ring. The CSS animates its width and height from 36px to 72px and adds a tinted background, `color-mix(in srgb, var(--color-lavender) 15%, transparent)`, which keeps using the brand lavender token instead of a hard-coded shade.
  - **Show/hide:** both circles start invisible and fade in on the first mouse move. They fade out when the mouse leaves the window. On the first move, the ring starts at the pointer instead of flying in from the corner.
  - **Hiding the arrow:** while the cursor is active, the component adds a `has-bubble-cursor` class to `<html>`, and `index.css` sets `cursor: none !important` on it and its children. Removing the component removes the class, so the normal cursor comes back.
  - **Tokens:** `--cursor-dot-size: 8px`, `--cursor-ring-size: 36px`, `--cursor-ring-size-hover: 72px`. Growth reuses `--transition-slide` (300ms).
- **Key decisions:**
  - Team answers (Rule 3): **dot + trailing ring**, **grows bigger over links and buttons**, **lavender `#5a70f0`**. Lavender stays visible on the white navbar, the grey page, and the black footer.
  - **Mouse devices only:** the cursor is only enabled when `(hover: hover) and (pointer: fine)` matches, so phones and tablets keep their normal touch behaviour and never see a stuck dot. It re-checks if the device changes.
  - **Reduced motion:** if the user has "reduce motion" turned on in their OS, the ring follows the pointer exactly with no lag.
  - No library was added. It's plain React + CSS.
- **Files changed:** `src/components/BubbleCursor/BubbleCursor.jsx`, `src/components/BubbleCursor/BubbleCursor.module.css`, `src/App.jsx`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** not checked visually, only with a clean production build. The team should compare the sizes, the lag, and the hover growth with the original. In text fields the I-beam cursor is hidden too, but the blinking text caret still shows where you're typing.

### 13. Home page: 3D carousel hero
- **Date:** 2026-12-04
- **What was built:** The first section of the home page, **half the screen tall**. On the **left**, a column of 6 texts **cycles upward**, one at a time. On the **right**, a **3D ring of 6 images** turns in sync, so the image matching the current text is always at the front. **Clicking an image** spins the ring to bring it to the front, and its text slides into the centre.
- **How it was implemented:**
  - **Page:** new `HomePage` at `src/pages/Home/HomePage.jsx`, wired to the `/` route in `App.jsx`, which used to render nothing. It renders the new `HeroCarousel` component.
  - **One counter drives both sides:** `HeroCarousel` keeps a single `step` number. The active slide is `step` wrapped into 0–5. `step` keeps counting up instead of wrapping, so the ring always keeps spinning the same way and never rewinds backwards from slide 6 to slide 1. Clicking slide `i` adds the shortest difference (−3…+2), so the ring turns the short way round.
  - **Auto-advance:** `setInterval` adds 1 to `step` every 3 seconds. It pauses while the mouse is over the section or keyboard focus is inside it, so it doesn't move away while someone is clicking.
  - **3D ring:** the stage has `perspective: 1100px`. The ring is a `transform-style: preserve-3d` box the size of one card. Each card is placed with `rotateY(i × 60°) translateZ(260px)`, so the six cards form a circle. The ring itself is `rotateX(-6deg) rotateY(−step × 60°)`: the slight tilt makes it read as a ring, and the rotation brings the active card to the front. The rotation is a 700ms ease-out (`--transition-carousel` token). Cards at the back are dimmed to 55% opacity, and the active card is fully opaque.
  - **Text wheel:** each text is absolutely positioned at `translateY(offset × line height)`, where `offset` is its distance from the active text (0 = centre, 1 = below, −1 = above). When `step` increases, every offset drops by one, so all the texts glide **up** together and the next one rises into the centre. The active text is full opacity in lavender, its neighbours above and below are faint (30%), and the rest are invisible. A CSS `mask-image` fades the top and bottom edges. The text that wraps from the top back to the bottom stays invisible the whole time, so you never see it jump.
  - **Clickable:** cards and texts are real `<button>`s. Cards have `aria-label="Show <name>"` and `aria-current` on the active one. The text list is `aria-live="polite"`, so screen readers announce the new category.
  - **Placeholders:** the 6 slides live in `carouselData.js` as gradient cards labelled with the shop categories. To use real images, drop the files into `public/carousel/` and set `image: '/carousel/<file>'` on each slide. The `<img>` then fills the card (`object-fit: cover`).
  - **Responsive:** smaller cards and radius at 900px and below. At 768px and below, the text moves above the ring and the section grows to fit instead of being half the screen tall. Even smaller cards at 480px and below. The section has `overflow: hidden`, so the ring can't cause sideways scrolling.
  - **Reduced motion:** if the OS setting is on, the ring and texts switch instantly instead of animating.
- **Key decisions:**
  - Team answers (Rule 3): **rotating ring** style, **placeholders for now**, and this movement: texts on the left cycle upward in sync with the images, and clicking an image brings it to the front with its text.
  - Assumptions: the 6 texts weren't given, so the placeholder texts are the shop categories (Smartphones … Accessories). The cycle speed is 3 seconds. It pauses on hover. Clicking a faint text also jumps to it. No arrows or drag, since they weren't described.
  - No 3D or carousel library. It's pure CSS 3D transforms plus a small React state.
- **Files changed:** `src/components/HeroCarousel/*`, `src/pages/Home/HomePage.jsx`, `src/App.jsx`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** the real texts and images are still needed from the team. Not checked visually, only with a clean production build. The team should compare the card size, ring spacing, tilt, cycle speed, and text style with the original.

### 14. Home page in space: black starfield, floating lavender carousel, outlined wordmark
- **Date:** 2026-12-04
- **What was built:** Team feedback on the home page:
  - The **whole home page is black, like space**, with little **stars**.
  - The 3D carousel cards are **longer** (taller) and have **lavender edges**.
  - The carousel **floats**, gently bobbing up and down as if drifting in space.
  - A glowing **lavender ring** lies below the carousel.
  - A big **"nexora"** sits behind the hero, **outline only**: the inside is transparent and the edge is lavender.
- **How it was implemented:**
  - **Black page:** `HomePage` now wraps its content in a `.home` container (`HomePage.module.css`) with `background: var(--color-space-bg)` (`#000`), white text, `min-height` of the full screen below the navbar, and `overflow: hidden`. The page content sits above the stars with `z-index: 1`.
  - **Stars (`Starfield` component):** 140 small white dots (1–3px), absolutely positioned at random spots across the page. Each one twinkles with an `opacity` keyframe animation (0.15 → 0.9) using its own random duration (2–5s) and delay, so they don't blink in unison. Positions come from a small **seeded** random generator inside `useMemo`, so the stars stay in the same places on every render instead of jumping around. It's `aria-hidden` and `pointer-events: none`.
  - **Longer cards:** card size went from 200×260 to **210×360** (tall portrait), and the ring radius from 260 to 280px so they still don't overlap. The hero's minimum height went up to 600px to fit them. The tablet and phone sizes were scaled up to match.
  - **Lavender edges:** each card has a `2px solid var(--color-lavender)` border plus a soft lavender glow (`box-shadow` using `color-mix` on the lavender token).
  - **Floating:** a new `.float` wrapper around the ring runs a 4s `ease-in-out` keyframe loop, `translateY(-14px)` ↔ `translateY(14px)`. It's a separate element from the ring so the bobbing and the spinning (`rotateY`) don't fight over the same `transform`. It keeps `preserve-3d` so the cards stay 3D.
  - **Lavender ring below:** a `.floorRing` element is an ellipse (`border-radius: 50%`, width 2.2× the ring radius, height 0.45×) with a 2px lavender border and outer and inner lavender glow. It sits near the bottom of the stage under the floating carousel, like a portal or orbit on the floor. It stays still while the carousel bobs above it.
  - **Outlined "nexora":** a `<p aria-hidden>` absolutely centred at the bottom of the hero, behind the text and ring (`z-index: 0`). `color: transparent` with `-webkit-text-stroke: 2px var(--color-lavender)` gives the hollow, lavender-edged letters. Its size is a new `--hero-wordmark-size: 22vw` token, at 60% opacity so it doesn't compete with the carousel.
  - The cycling texts are now white (lavender when active) to show on black.
  - **Reduced motion:** stars stop twinkling and the carousel stops bobbing.
- **Key decisions / assumptions:**
  - "Entirely black" was applied to the home page content area. The **navbar stays white**, because the team earlier chose a white navbar across the whole site (entry 6). It's easy to change if the original's navbar is black on the home page.
  - "Longer" was read as taller cards.
  - The outlined wordmark is placed behind the hero, centred along the bottom. Its exact position in the original wasn't described.
  - The floor ring is static and only the carousel floats.
  - No library. Stars, floating, glow, and outline text are all plain CSS.
- **Files changed:** `src/components/Starfield/*`, `src/pages/Home/HomePage.jsx`, `src/pages/Home/HomePage.module.css`, `src/components/HeroCarousel/HeroCarousel.jsx`, `src/components/HeroCarousel/HeroCarousel.module.css`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** not checked visually, only with a clean production build. The team should compare the star density, card size, glow strength, float speed and height, floor ring size and position, and the wordmark's position and size with the original.

### 15. Black navbar on the home page
- **Date:** 2026-12-04
- **What was built:** On the home page the navbar is now **black**, matching the black space background. On every other page, such as `/offers`, it stays white. This replaces the "navbar stays white" assumption in entry 14.
- **How it was implemented:**
  - New dark navbar tokens in `src/index.css`: `--color-nav-dark-bg #000`, `--color-nav-dark-text #f5f5f7`, `--color-nav-dark-muted #a1a1a6`, `--color-nav-dark-surface #1c1c1e`, and `--color-nav-dark-border #2c2c2e`. These are the original black-navbar colours from entry 1.
  - `Navbar` already gets `isHome` from `App.jsx` (from the current route). When it's true, the `<header>` gets a `headerDark` class. That class **redefines the `--color-nav-*` variables** to the dark values for everything inside the header. Every navbar style already reads those variables, so the bar, links, Shop dropdown, search field, icons, mobile menu panel, and bottom border all switch to dark at once, with no duplicated CSS.
  - The logo box uses the navbar colours, so on the black bar it's white with a black N again, as in entry 2.
  - **Sign in:** a black button would vanish on the black bar, so on the home page it flips to a **white button with bold black text**. It stays black with white text on the white navbar.
- **Key decisions:** scoping the variables to one class keeps one set of navbar styles for both themes. The white Sign in on the black navbar is my own choice, since a black button wouldn't be visible.
- **Files changed:** `src/index.css`, `src/components/Navbar/Navbar.jsx`, `src/components/Navbar/Navbar.module.css`, `IMPLEMENTATION.md`
- **Known gaps:** the team should check the Sign in button colour on the home page against the original. Not checked visually, only with a clean production build.

### 16. Lower outlined wordmark, dimmer drifting stars
- **Date:** 2026-12-04
- **What was built:** Home page feedback:
  - The outlined **"nexora"** sits **a little lower**.
  - The **stars are dimmer** and now **move**, drifting slowly upward like flying through space.
- **How it was implemented:**
  - **Wordmark:** its `transform` changed from `translateX(-50%)` to `translate(-50%, 12%)`, which pushes it 12% of its own height below the hero's bottom edge. The hero has `overflow: hidden`, so the bottom of the letters is cut off.
  - **Dimmer stars:** the twinkle now goes between `--star-opacity-min: 0.05` and `--star-opacity-max: 0.45`, instead of 0.15–0.9. The stars are also slightly smaller.
  - **Moving stars:** the `Starfield` now has **three layers** for a parallax effect. Far stars are small and slow (180s per loop, 70 stars), middle ones are medium (120s, 45 stars), and near ones are bigger and faster (75s, 25 stars). Each layer is **twice the page height**, and every star is drawn twice, once in the top half and once at the same spot in the bottom half. Each layer slides up by 50% in a `linear infinite` loop. When it reaches −50%, the bottom copy is exactly where the top copy started, so the loop restarts with no visible jump. Only `transform` is animated, so it's cheap for the browser. The stars still twinkle individually on top of the drift.
  - New tokens: `--star-opacity-min`, `--star-opacity-max`, `--star-drift-far`, `--star-drift-mid`, `--star-drift-near`.
  - **Reduced motion:** drifting and twinkling both stop. The stars stay at a fixed dim brightness.
- **Key decisions / assumptions:** the direction of movement wasn't described, so the stars drift **upward**, slowly enough to feel ambient. The parallax layers are my addition, to make the movement feel like depth in space rather than a flat sliding sheet. "A little below" was read as a 12% shift. Speed, brightness, and shift are each one value to tune.
- **Files changed:** `src/components/Starfield/Starfield.jsx`, `src/components/Starfield/Starfield.module.css`, `src/components/HeroCarousel/HeroCarousel.module.css`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** the team should compare the star direction, speed, and brightness, and the wordmark position, with the original. Not checked visually, only with a clean production build.

### 17. Carousel headline for Laptops
- **Date:** 2026-12-04
- **What was built:** The Laptops slide's text on the left is now **"Silicon that *thinks* faster"**, with **"thinks" in italics**. It replaces the placeholder "Laptops".
- **How it was implemented:**
  - Slides in `carouselData.js` can now have a `headline`, an array of parts: plain strings, plus `{ italic: '...' }` for italic words. Laptops is `['Silicon that ', { italic: 'thinks' }, ' faster']`. This keeps the text as data, so the other headlines can be added the same way, with italics anywhere.
  - A small `Headline` helper in `HeroCarousel.jsx` renders strings as text and italic parts as `<em>`. The text wheel shows `headline` when a slide has one, and otherwise falls back to `label`. `label` is still used for the card's `aria-label` ("Show Laptops") and as the React key.
  - The wheel's font size went from `clamp(2rem, 4.5vw, 3.5rem)` to `clamp(1.5rem, 3vw, 2.75rem)`, so a full headline fits on one line in the left column. The wheel's rows have a fixed height, so the texts can't wrap.
- **Key decisions:** `<em>` was used for the italic word because it's the semantic tag for emphasis and italicises by default.
- **Files changed:** `src/components/HeroCarousel/carouselData.js`, `src/components/HeroCarousel/HeroCarousel.jsx`, `src/components/HeroCarousel/HeroCarousel.module.css`, `IMPLEMENTATION.md`
- **Known gaps:** the headlines for the other 5 slides (Smartphones, Headphones, Smartwatches, Tablets, Accessories) are still needed from the team. They show their category names for now. The team should check the headline font size against the original.

### 18. PC Builder page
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

### 19. Merge: home page, cursor and footer work + PC Builder
- **Date:** 2026-12-04
- **What was built:** Merged the teammate's PC Builder page (PR #2) with the local work from entries 12–17: bubble cursor, home carousel, starfield, black home navbar, and Laptops headline.
- **How it was implemented:**
  - `App.jsx` had a conflict. Both sides were kept: the teammate's `lazy`-loaded `PcBuilderPage` and `<Suspense>` wrapper, the `/pc-builder` route, the local `HomePage` on `/`, and `<BubbleCursor />` after the footer.
  - `IMPLEMENTATION.md` had conflicts in the folder tree (now lists `Home/`, `Offers/`, and `PcBuilder/`) and in the entries. Both branches had used number 12, so the PC Builder entry was renumbered to **18**. The content wasn't changed.
  - `src/index.css` merged automatically (PC Builder tokens + home/cursor tokens).
  - Ran `npm install` for the new 3D packages, and the production build passes.
- **Key decisions:** merged instead of rebasing, so shared history isn't rewritten (Rule 2), same as entry 7.
- **Files changed:** `src/App.jsx`, `IMPLEMENTATION.md`
- **Known gaps:** the bubble cursor now also shows over the PC Builder's 3D viewer. The team should check that it doesn't get in the way of rotating the model.

### 20. Footer newsletter layout and centred wordmark
- **Date:** 2026-12-04
- **What was built:** Footer changes from the team:
  - **"THE DROP"** is smaller and **lavender**.
  - **"Only when it's worth it."** is the **same size as "One email a week."** (still grey).
  - **"you@domain.com"** is the same size too, with a **line directly under it**.
  - **Under that line, on the right:** "New launches, restocks and the occasional honest "skip this one". Unsubscribe at any time."
  - A **large divider** is kept just before the four columns.
  - The giant **"nexora"** at the very bottom is **centred**, with **some space below it**.
- **How it was implemented:**
  - **Eyebrow:** `color: var(--color-lavender)` and a new smaller `--font-size-xs` (0.6875rem) token. The 1cm dash uses `currentColor`, so it's lavender too, and slightly thinner (1.5px).
  - **Row layout:** the newsletter row is a flex row. On the left is the subhead, and on the right a new `.signup` column (`max-width: 600px`, pushed right with `margin-left: auto`) holds the email form and the fine print. The row aligns to the top, so the subhead and the email text line up.
  - **Same sizes:** the subhead and the email input use the headline's styles: `--font-size-title`, weight 700, `-0.02em` tracking. The arrow bubble grew from 48px to 56px to suit the bigger text.
  - **Line under the email:** the form now has `border-bottom: 1px solid var(--color-footer-border)`, so the line sits right under "you@domain.com" and the arrow, only on the right side. The fine print follows below it inside `.signup`.
  - **Large divider:** the full-width `<hr>` moved out of the newsletter section to sit between the newsletter and the four columns, with 64px of space above and below. The columns lost their own top margin, since the divider provides the space.
  - **Wordmark:** `text-align: center` and a 48px bottom margin, so there's space after it before the end of the page.
  - **Mobile (≤768px):** the right column (`.signup`) drops under the subhead and goes full width, as before.
- **Key decisions:** "on the right" was read as the fine print sitting under the email line in the right-hand column, left-aligned within it. The input's typed text is white and the placeholder grey, the same as before.
- **Files changed:** `src/components/Footer/Footer.jsx`, `src/components/Footer/Footer.module.css`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** the team should compare the eyebrow size, the email line length, and the spacing around the dividers and wordmark with the original. Not checked visually, only with a clean production build.

### 21. Smaller email field text in the footer
- **Date:** 2026-12-04
- **What was built:** "you@domain.com" in the footer is **smaller**. It no longer matches the headline size from entry 20.
- **How it was implemented:** the email input's font went from `--font-size-title` (bold, up to 3rem) back to `--font-size-lg` (1.375rem, regular weight). The arrow bubble went back to 48px to match. The email form has a `min-height` equal to the big subhead's line height (`--font-size-title × 1.1`), so its underline sits level with the bottom of "Only when it's worth it." and the fine print stays below the line. Aligning the whole row to the bottom would have lined up the fine print with the subhead instead.
- **Key decisions:** 1.375rem is the same size the field used originally (entry 10), and it's easy to tweak.
- **Files changed:** `src/components/Footer/Footer.module.css`, `IMPLEMENTATION.md`
- **Known gaps:** the team should compare the email text size with the original.

### 22. Italic "Only when it's worth it."
- **Date:** 2026-12-04
- **What was built:** "Only when it's worth it." in the footer newsletter is now in **italics**. It keeps the same size, weight, and grey colour.
- **How it was implemented:** added `font-style: italic` to `.subhead` in `Footer.module.css`. It's styled in CSS instead of with an `<em>`, because the whole line is italic for visual style rather than emphasis on one word.
- **Key decisions:** none beyond the team's request.
- **Files changed:** `src/components/Footer/Footer.module.css`, `IMPLEMENTATION.md`
- **Known gaps:** None.

### 23. Twitter bird icon in the footer
- **Date:** 2026-12-04
- **What was built:** The footer's Twitter social icon now shows the **classic Twitter bird** instead of the X mark. This replaces the assumption in entry 10.
- **How it was implemented:** `TwitterIcon` in `Icons.jsx` now draws a hand-written bird path. Unlike the other outline icons, it's a **filled** shape (`fill="currentColor"`, `stroke="none"`), because the bird is a solid silhouette. It inherits white from the social bubble, like the other icons, and is 18px to match Instagram, YouTube, and LinkedIn.
- **Key decisions:** the team asked for the bird. It's drawn as a simple inline SVG, so no icon library is needed.
- **Files changed:** `src/components/Icons/Icons.jsx`, `IMPLEMENTATION.md`
- **Known gaps:** the team should check the bird's size inside its bubble against the original.

### 24. Twitter bird fill made explicit
- **Date:** 2026-12-04
- **What was built:** The team reported the bird showing as a white outline instead of a solid white shape. The fill is now set directly on the bird's `<path>`.
- **How it was implemented:** `TwitterIcon` previously passed `fill="currentColor" stroke="none"` to the shared `Icon` `<svg>`, which defaults to outline style. Now the `<path>` itself has `fill="currentColor" stroke="none"`, so the bird is filled whatever the `<svg>` defaults are. Checked by rendering the local page in headless Chrome: the DOM has the filled path, and an enlarged screenshot of the icon shows a solid white bird in its bubble.
- **Key decisions:** the outline the team saw was most likely a stale page in the browser, because the fill was already in the code. Putting the fill on the path removes any doubt.
- **Files changed:** `src/components/Icons/Icons.jsx`, `IMPLEMENTATION.md`
- **Known gaps:** None. If the outline still shows, do a hard refresh (Ctrl+Shift+R).

### 25. Outline Twitter bird, LinkedIn "in" without a box
- **Date:** 2026-12-04
- **What was built:** Corrections to the footer social icons, to match the original:
  - The **Twitter bird is an outline only** (white border, not solid white). This reverses entries 23–24, which had misread the request as wanting a filled bird.
  - **LinkedIn is just the letters "in"**, with no rounded box around them.
- **How it was implemented:**
  - `TwitterIcon`: the bird `<path>` no longer has `fill="currentColor" stroke="none"`. It uses the shared `Icon` defaults (`fill="none"`, `stroke="currentColor"`) with a slightly thinner `strokeWidth="1.5"`, so the bird's detailed outline doesn't look heavy.
  - `LinkedinIcon`: removed the `<rect>`. One `<path>` draws the "i" (a dot plus a stem) and the "n" (a stem plus an arch), with `strokeWidth="2.2"` so the letters have similar visual weight to the other icons, now that there's no box.
  - Checked by rendering the local page in headless Chrome and screenshotting all four social icons enlarged: Instagram (rounded square, lens, dot), outlined bird, YouTube (rounded rectangle and play triangle), and a box-less "in".
- **Key decisions:** none beyond matching the team's description.
- **Files changed:** `src/components/Icons/Icons.jsx`, `IMPLEMENTATION.md`
- **Known gaps:** None.

### 26. Shop dropdown: Categories heading, icon boxes, preview image
- **Date:** 2026-12-04
- **What was built:** The navbar's Shop dropdown now matches the team's description:
  - A **"Categories"** heading at the top.
  - Beside every category, a **rounded box with that category's icon**: phone, laptop, headphones, watch, tablet, and a charging plug for Accessories.
  - A **preview image** of the category on the right, using **the same image as that category's card in the home page's 3D carousel**.
- **How it was implemented:**
  - **Layout:** the dropdown panel is now a flex row. On the left, `.menuList` has the heading (small uppercase grey text) and the list. On the right is the `.menuPreview` card (220px wide, the height of the list).
  - **Icon boxes:** each link is a flex row with a `.menuIconBox`, a 36×36px box with 10px rounded corners and a thin border holding the icon, then the label. Six new inline SVG icons were added to `Icons.jsx` (`SmartphoneIcon`, `LaptopIcon`, `HeadphonesIcon`, `SmartwatchIcon`, `TabletIcon`, `AccessoriesIcon`). `navData.js` gives each category an `icon` key, and `ShopMenu` maps it to the right component.
  - **Preview:** `ShopMenu` keeps a `preview` state (the first category by default). Hovering or tabbing onto a category updates it. That row stays highlighted, and its icon box turns lavender with a white icon, so you can see which category is previewed. The preview looks up the matching slide in the carousel's `SLIDES` data (`carouselData.js`) by label and shows its `image`, or its placeholder gradient and label until real images are added. It has the same lavender edge as the carousel cards. Because both read the same data, adding a real image to a carousel slide updates the dropdown too.
  - **Colours:** everything uses the `--color-nav-*` variables, so the dropdown is dark on the black home navbar and light on the white navbar elsewhere.
  - **Mobile:** the hamburger menu's Shop accordion shows the heading and icon boxes, but **no preview image**, to save space.
- **Key decisions:** "then the image which was in that 3d ring carousel" was read as one preview image beside the list that changes with the hovered category, rather than a small image on every row. The preview is decorative (`aria-hidden`), because the link text already names the category. The accessories icon (a plug with cable) was my choice.
- **Files changed:** `src/components/Navbar/ShopMenu.jsx`, `src/components/Navbar/navData.js`, `src/components/Navbar/Navbar.module.css`, `src/components/Icons/Icons.jsx`, `IMPLEMENTATION.md`
- **Known gaps:** real category images are still placeholders (shared with the carousel). Not checked visually, only with a clean production build. The team should compare the box size, icons, and preview size and position with the original.

### 27. Shop dropdown preview fades in
- **Date:** 2026-12-04
- **What was built:** In the Shop dropdown, hovering a category makes its preview image **fade in** instead of switching instantly.
- **How it was implemented:** `CategoryPreview` is rendered with `key={preview}`, so React swaps in a fresh preview element whenever the hovered category changes. `.menuPreview` has a CSS `animation` (`previewFadeIn`, opacity 0 → 1) that plays each time a new element appears, so every category change replays the fade. The duration is a new `--transition-fade: 350ms ease` token. With "reduce motion" turned on in the OS, the image switches instantly.
- **Key decisions:** remounting with `key` plus a CSS keyframe is simpler than tracking previous and next images in state. The old image is replaced immediately and the new one fades in from transparent over the panel background.
- **Files changed:** `src/components/Navbar/ShopMenu.jsx`, `src/components/Navbar/Navbar.module.css`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** the team should compare the fade speed with the original.

### 28. Bubble cursor "View" mode over products
- **Date:** 2026-12-04
- **What was built:** Hovering something you can buy turns the cursor's ring into a **solid lavender bubble** (a bit bigger, 84px) with the word **"View"** in white in the middle. Over other links and buttons it still grows with a light tint (entry 12), and elsewhere it's the normal dot and ring.
- **How it was implemented:**
  - **Opt-in attribute:** product elements get `data-cursor="view"`. The label defaults to "View" and can be changed per element with `data-cursor-label="..."`. Added to the **home carousel cards** (`HeroCarousel.jsx`) and the **PC Builder product cards** (`ProductCard.jsx`).
  - **Cursor logic:** the `mouseover` handler in `BubbleCursor.jsx` now works out a single `mode`: `view` if the pointer is inside a `[data-cursor="view"]` element, `hover` if inside a link or button, otherwise `default`. It sets `data-mode` on both the ring and the dot, replacing the old `data-hover` attribute. In view mode it writes the label text into a `<span>` inside the ring.
  - **Styles:** `.ring[data-mode='view']` grows to `--cursor-ring-size-view` (84px, new token) and fills solid `--color-lavender`. The ring is now a flex box, so the label sits dead centre. The label is white, bold, and small, and scales up from 60% while fading in. The little dot fades out in view mode, so it doesn't show on top of the text.
- **Key decisions:** "buying things" was read as product cards: the home carousel's product images and the PC Builder's product options. Offer cards and nav links keep the normal hover style. The attribute approach means any future product card only needs `data-cursor="view"`.
- **Files changed:** `src/components/BubbleCursor/BubbleCursor.jsx`, `src/components/BubbleCursor/BubbleCursor.module.css`, `src/components/HeroCarousel/HeroCarousel.jsx`, `src/components/PcBuilder/ProductCard.jsx`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** the team should confirm which items count as "buying things" on the original, and compare the bubble size and label style. Not checked visually, only with a clean production build.

### 29. Bigger 3D carousel cards
- **Date:** 2026-12-04
- **What was built:** The home page's floating 3D carousel images are **bigger**.
- **How it was implemented:** only the size variables in `HeroCarousel.module.css` changed:
  - Desktop: cards went from 210×360 to **260×440px**, and the ring radius from 280 to **340px**, so the six cards still sit around the circle without overlapping. The hero's minimum height went from 600 to **720px** to fit the taller cards, the float, and the floor ring.
  - Tablet (≤900px): 190×330px cards, 250px radius. Phone stage (≤768px): 480px tall.
  - Small phones (≤480px): 140×245px cards, 180px radius, 370px stage.
  - The lavender floor ring is sized from `--ring-radius`, so it grew automatically.
  - **Making it fit:** a 1440×900 headless-Chrome screenshot showed the bigger ring was cut off at the right edge. To fix that, the hero grid changed from `1fr / 1.2fr` to `1fr / 1.4fr` (more room for the carousel), the stage `perspective` went from 1200px to **1800px** (the front card is magnified less), and the floor ring went from 2.2× to 2.1× the radius. A second screenshot confirmed the whole ring, floor ring included, fits inside the window with space on both sides.
- **Key decisions:** cards were scaled up about 22% in both directions, keeping their tall portrait shape.
- **Files changed:** `src/components/HeroCarousel/HeroCarousel.module.css`, `IMPLEMENTATION.md`
- **Known gaps:** the team should compare the card size with the original. Checked at 1440×900 only, not yet at tablet or phone widths.

### 30. Carousel viewed from above (2.5D)
- **Date:** 2026-12-04
- **What was built:** The home page's 3D ring now looks **2.5D, as if we're watching it from above**. The back cards sit higher on screen, the front card lower, and the glowing lavender ring on the floor wraps around the bases of the cards like an ellipse.
- **How it was implemented:**
  - **Tilt:** the ring's tilt went from a fixed `rotateX(-6deg)` to `rotateX(calc(var(--ring-tilt-angle) * -1))` with a new `--ring-tilt-angle: 24deg` variable in `HeroCarousel.module.css`. A negative `rotateX` tips the top of the ring towards the viewer, which is the same as raising the camera and looking down. A bigger angle means looking from higher up.
  - **Floor ring geometry:** a circle seen from above is an ellipse, with height = width × sin(tilt). `.floorRing` now computes its size with CSS `sin()` and its position with `cos()` from the same variable: width = 2.2 × radius, height = width × `sin(tilt)`, centred at the cards' bottom edge (`50% + card-height / 2 × cos(tilt)`). Changing `--ring-tilt-angle` keeps the floor ring and the cards in step.
  - **Hero height:** `min-height` went from 720px to **800px**, because the tilt makes the front card extend lower. The first try (28° tilt, 720px) clipped the front card at the bottom, so it went down to 24°.
  - **Smaller screens:** while checking, the enlarged ring from entry 29 turned out too wide for phones. At ≤768px the cards are now 150×260px with a 185px radius, and at ≤480px they're 105×185px with a 120px radius, so the whole ring (diameter = 2 × radius + card width) fits inside the screen. The card labels are slightly smaller there (`--card-label-size`), so "Smartphones" fits inside its card.
- **Key decisions:** 24° was picked as a clear "from above" view that still keeps the front card readable. It's a single value to tune, and the floor ring follows it automatically.
- **Files changed:** `src/components/HeroCarousel/HeroCarousel.module.css`, `IMPLEMENTATION.md`
- **Known gaps:** checked with headless-Chrome screenshots at 1440×900 and 500×900. Headless Chrome can't go narrower than about 500px, so the ≤480px sizes were calculated but not seen. The team should compare the tilt angle with the original.

### 31. Fainter outlined "nexora" on the home page
- **Date:** 2026-12-04
- **What was built:** The big outlined "nexora" below the 3D carousel is **a little fainter**.
- **How it was implemented:** its `opacity` was a fixed `0.6` in `HeroCarousel.module.css`. It now reads a new `--hero-wordmark-opacity` token in `src/index.css`, set to **0.3**, so it can be tuned in one place. The size, position, and lavender outline are unchanged.
- **Key decisions:** "a little fainter" was read as roughly halving the opacity (0.6 to 0.3), so the change is easy to see. If that's too faint, 0.4 is a gentler step.
- **Files changed:** `src/components/HeroCarousel/HeroCarousel.module.css`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** the team should compare the brightness with the original.

### 32. Scrolling text rows with sparkle symbols
- **Date:** 2026-12-04
- **What was built:** Below the outlined "nexora" on the home page, **two rows of big text scroll from right to left**, forever. A **Gemini-style sparkle symbol** (a four-pointed star with curved sides) sits between every two words. Both rows move right to left, as described.
- **How it was implemented:**
  - **Component:** new `TextMarquee`, added to `HomePage` right after the hero carousel. Each row is a full-width `overflow: hidden` window around a `.track` that holds the **same group of words twice**, side by side. The track slides left with a CSS `translateX(0 → -50%)` animation (`linear infinite`). Because the track moves by exactly one group's width, the end frame looks identical to the start frame, so the loop has no jump. Only `transform` is animated, so it stays smooth.
  - **Even spacing:** each word is followed by its sparkle, with a gap on both sides (`--marquee-gap: 0.4em`), so the sparkle falls between every two words, including at the point where the second copy starts.
  - **Sparkle:** a new `GeminiSparkIcon` in `Icons.jsx`, a solid four-pointed star drawn as an inline SVG, in lavender (`--color-lavender`). It's sized at `0.6em`, so it scales with the text.
  - **Big text:** white, bold (700), tight tracking, with a fluid size of `clamp(3rem, 8vw, 7rem)` in the new `--marquee-font-size` token.
  - **Words and speed:** both live in `marqueeData.js`. Each row has its own `duration`: 45s for row 1 and 55s for row 2, so the rows drift slightly out of step.
  - **Accessibility:** the duplicate group is `aria-hidden`, so screen readers read each word once. With "reduce motion" turned on in the OS, the rows stop moving.
  - **Reverse support:** `TextMarquee` takes a `reverse` prop that flips the direction (left to right). It isn't used.
- **Key decisions / assumptions:**
  - **The words are placeholders.** Row 1 uses the shop categories (Smartphones, Laptops, Headphones, Smartwatches, Tablets, Accessories). Row 2 uses New launches, Restocks, Exclusive offers, Build your PC, Honest picks. The real text is needed from the team.
  - "Gemini symbol" was read as the four-pointed sparkle star associated with Gemini. It's lavender here, not the multi-colour gradient version.
  - Both rows were described as moving right to left, so both do. The `reverse` prop makes it a one-word change if the second row should go the other way.
  - The text is solid white. It wasn't said whether it should be outlined or coloured.
- **Files changed:** `src/components/TextMarquee/*`, `src/components/Icons/Icons.jsx`, `src/pages/Home/HomePage.jsx`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** real words, and the team should compare the text size, scroll speed, sparkle size and colour, and the gap between the two rows with the original. Checked in a 1440px-wide headless-Chrome screenshot, which shows both rows and the sparkles. The scrolling itself and phone widths haven't been checked.

### 33. "Why nexora" section
- **Date:** 2026-12-04
- **What was built:** Below the scrolling text rows on the home page, a new section with:
  - a **small lavender "— why nexora" label** in the left quarter, and
  - a **big heading of about four lines**, indented to the right so it fills the right three quarters of the width.
- **How it was implemented:**
  - **Component:** new `WhyNexora`, added to `HomePage` after `TextMarquee`. It's a `<section aria-labelledby>` with a `<p>` label and an `<h2>` heading.
  - **Layout:** a CSS grid with `grid-template-columns: 1fr 3fr`, so exactly 1/4 of the width is left for the label and 3/4 for the heading, inside the same max width and side padding as the rest of the site. The label's top padding lines it up with the first line of the big heading.
  - **Label:** `--font-size-sm`, semi-bold, `--color-lavender`, with a short 24px dash in front (the same `currentColor` dash approach as the footer's "THE DROP"). It reads "why nexora" in lowercase, as the team typed it.
  - **Heading:** white, bold, tight tracking, line height 1.12, with a fluid size of `clamp(1.75rem, 4.2vw, 3.75rem)` in the new `--why-heading-size` token. At 1440px wide the placeholder text wraps to exactly four lines.
  - **Phones (≤768px):** the grid becomes one column, with the label above the heading.
  - **Text:** the label and heading live in `whyNexoraData.js`.
- **Key decisions / assumptions:**
  - **The heading text is a placeholder** ("One shop for every device worth owning. Phones, laptops and more from every brand, with honest advice and fair prices."). The team said it will be custom text. The real text is needed, ideally about the same length so it stays at about four lines.
  - "3/4 of the vertical page" was read as three quarters of the page width, with the label in the remaining quarter. "Right indexed" was read as the heading block starting at the right-hand column.
  - The extra space under the section (`padding-bottom` of 128px) separates it from the footer.
- **Files changed:** `src/components/WhyNexora/*`, `src/pages/Home/HomePage.jsx`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** real heading text. The team should compare the heading size, the label's position, and the spacing with the original. Checked in a 1440px headless-Chrome screenshot only, not at phone width.

### 34. White page below the hero, faint 3/4 line and four divisions
- **Date:** 2026-12-04
- **What was built:**
  - **From just below the outlined "nexora", the whole home page is white.** The black starfield now covers only the hero (the 3D carousel and the outlined "nexora").
  - Under the "why nexora" section, a **faint line across the right 3/4** of the page.
  - Under that line, **four divisions**, each separated from the next by a faint line.
- **How it was implemented:**
  - **White section:** `HomePage` is now split in two. A `.space` wrapper (black, white text, `overflow: hidden`) holds `Starfield` and `HeroCarousel`. A `.light` wrapper (`--color-light-bg: #fff`, dark text) holds `TextMarquee`, `WhyNexora`, and `WhyPoints`. The starfield is positioned inside `.space`, so the stars stop at the bottom of the hero instead of covering the whole page. New tokens in `src/index.css`: `--color-light-bg`, `--color-light-text` (`#0a0a0a`), `--color-light-muted` (`#6e6e73`), and `--color-light-line` (a faint `rgb(0 0 0 / 0.12)`).
  - **Colours that flipped:** the scrolling marquee text and the "why nexora" heading went from white to `--color-light-text`, so they read on white. The lavender sparkles and the lavender "why nexora" label are unchanged. The "why nexora" section's bottom padding was trimmed, since the line below now sets the spacing.
  - **`WhyPoints` component:** uses the same `1fr / 3fr` grid as the "why nexora" section, with the content in the right column (`grid-column: 2`), so the line and the divisions line up exactly with the heading above. A `<hr>` draws the faint line across the top. Below it, an `<ol>` has four `<li>` rows, each with `border-bottom` of the same faint line, so there's a line above every division and one under each. Each row has a lavender number (01–04), a bold title, and a grey description, in a three-column grid (`72px / 1fr / 1.2fr`).
  - **Phones (≤768px):** one column. The number and title sit side by side, and the description goes underneath.
  - **Content:** the rows' titles and descriptions live in `whyPointsData.js`.
- **Key decisions / assumptions:**
  - **"4 divisions" was read as four stacked rows**, separated by horizontal lines, matching the other line breakers on the site. If the original has four side-by-side columns separated by vertical lines, this needs changing.
  - **The content is placeholder.** Titles: Every brand, one shop / Honest picks / Fair prices / Build your own PC, each with a one-line description. The real text is needed from the team.
  - "Entire page becomes white" was read as everything below the outlined "nexora". The footer stays black, and the navbar stays black on the home page.
- **Files changed:** `src/components/WhyPoints/*`, `src/pages/Home/HomePage.jsx`, `src/pages/Home/HomePage.module.css`, `src/components/TextMarquee/TextMarquee.module.css`, `src/components/WhyNexora/WhyNexora.module.css`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** real text for the four divisions, and confirmation of rows vs columns. The team should compare the line fade, row spacing, and number style with the original. Checked in a 1440px headless-Chrome screenshot only (the top three rows are visible in it), not at phone width.

### 35. Four divisions as columns hanging from the line
- **Date:** 2026-12-04
- **What was built:** The four divisions under the "why nexora" heading are now **four side-by-side columns**, as in the team's sketch: a faint horizontal line across the top of the right 3/4, with **three faint vertical lines hanging down from it**, one between each pair of columns. This replaces the stacked rows from entry 34. The white page, the line itself, and the placeholder text are unchanged.
- **How it was implemented:**
  - `.list` in `WhyPoints.module.css` is now a 4-column grid (`repeat(4, 1fr)`) instead of stacked rows with bottom borders.
  - The vertical lines are a `border-left` on every column except the first (`.item + .item`), in the same faint `--color-light-line`. They start exactly at the top line, so they hang from it like in the sketch, and they run the full height of the columns (`min-height: 300px`).
  - Each column stacks its lavender number, bold title, and grey description. The first column has no left padding and the last has no right padding, so their text lines up with the ends of the top line.
  - **Tablets (≤1000px):** two columns, with a faint vertical line between them and a faint horizontal line between the two rows. **Phones (≤768px):** one column, split by faint horizontal lines instead.
- **Key decisions:** the sketch showed 3 vertical lines (so 4 columns) hanging from a line that stretches across the right of the page, so the columns span the same right 3/4 as the line and the heading above it. The sketch's lines are hand-drawn and slightly wobbly. They're drawn straight here.
- **Files changed:** `src/components/WhyPoints/WhyPoints.module.css`, `src/components/WhyPoints/WhyPoints.jsx`, `IMPLEMENTATION.md`
- **Known gaps:** real text for the four columns. The team should compare the column heights and spacing with the original. Checked in a 1440px headless-Chrome screenshot only, so the tablet and phone layouts haven't been checked.

### 36. Stat-style content for the four columns
- **Date:** 2026-12-04
- **What was built:** Each of the four columns now has a **big bold title** with a **paragraph** below it. The first column reads **"24"** with **"Flagship devices in stock"** under it, as the team asked. The other three have sample content in the same style:
  - **30+**: Brands under one roof, from phones to laptops and more
  - **48h**: Average delivery time to most cities across India
  - **7 days**: Easy returns on every order, no questions asked
- **How it was implemented:** `whyPointsData.js` now has `{ title, text }` entries with these values. In `WhyPoints.jsx`, the small lavender index numbers (01–04) from entry 34 were removed, because they'd sit confusingly above the new numbers like "24". The `.title` style in `WhyPoints.module.css` is now a large, extra-bold stat (`font-weight: 800`, tight tracking, line height 1) sized by a new `--why-stat-size` token (`clamp(2.75rem, 5vw, 4.5rem)`) in `src/index.css`. The paragraph under it keeps the grey `--font-size-md` style. The faint vertical lines between the columns are unchanged.
- **Key decisions / assumptions:** "24" and "Flagship devices in stock" were given. The other three are **samples to be replaced**, and their numbers aren't real shop facts. The title was made big because a stat like "24" reads best that way. Removing the index numbers is my own call.
- **Files changed:** `src/components/WhyPoints/whyPointsData.js`, `src/components/WhyPoints/WhyPoints.jsx`, `src/components/WhyPoints/WhyPoints.module.css`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** real content for columns 2–4. The team should compare the title size and the spacing between the title and paragraph with the original.

### 36b. "The departments" label
- **Date:** 2026-12-04
- **What was built:** Below the four columns on the home page, a small lavender **"— The departments"** label, in the same style as "— why nexora": lowercase-weight semi-bold small text, lavender, with a short dash in front, in the left quarter. The right 3/4 of this section is empty for now, because its content hasn't been described yet.
- **How it was implemented:**
  - The label's style was moved out of `WhyNexora.module.css` into a shared **`SectionLabel`** component (`SectionLabel.jsx` + `.module.css`), so both sections use exactly the same code. `WhyNexora` now renders `<SectionLabel>`, and its own `.label` and `.dash` styles were removed.
  - `SectionLabel` renders a `<p>` by default and takes an `as` prop, so "The departments" renders as an `<h2>`, since that section has no other heading. This gives screen readers a proper heading for the section.
  - New `Departments` component with the same `1fr / 3fr` grid as the sections above it, added to `HomePage` after `WhyPoints`. At ≤768px it's a single column.
  - The text is written as the team typed it: "The departments" with a capital T. "why nexora" is lowercase, as typed.
- **Key decisions:** reusing one `SectionLabel` component follows Rule 5 (reuse patterns) and keeps the two labels identical if the style is changed later.
- **Files changed:** `src/components/SectionLabel/*`, `src/components/Departments/*`, `src/components/WhyNexora/WhyNexora.jsx`, `src/components/WhyNexora/WhyNexora.module.css`, `src/pages/Home/HomePage.jsx`, `IMPLEMENTATION.md`
- **Known gaps:** the departments content is still needed (what goes in the right 3/4). Checked in a 1440px headless-Chrome screenshot only.

### 37. Departments title and paragraph
- **Date:** 2026-12-04
- **What was built:** Under the "— The departments" label, a row with:
  - a big **left-aligned title on two lines: "Six aisles." / "Nothing filler."**, and
  - a short grey **paragraph pushed to the right: "Pick a department and see every device we have in stock."**
- **How it was implemented:**
  - **Text:** the label, the two title lines, and the paragraph live in the new `departmentsData.js`, so they can be edited without touching the layout.
  - **Layout:** `Departments` is now a normal block (the old `1fr / 3fr` grid was dropped, because the title starts at the left edge). The label comes first, then an `.intro` flex row (`justify-content: space-between`, `align-items: flex-end`). The title is on the left and the paragraph on the right, with its bottom lined up to the bottom of the title. The paragraph is a fixed-width column (`min(100%, 360px)`) so it wraps into two lines and stays tucked against the right edge.
  - **Title:** an `<h3>` (under the label's `<h2>`), bold 700, tight tracking, line height 1.05, sized by the new `--departments-title-size: clamp(2.5rem, 6vw, 5.5rem)` token. Each line is its own `display: block` `<span>`, so the line break is fixed.
  - **Paragraph:** grey `--color-light-muted`, `--font-size-lg`, line height 1.5.
  - `SectionLabel` now accepts an `id`, so the section can point `aria-labelledby` straight at its label heading, replacing a wrapper `<div>` used before.
  - **Phones (≤768px):** the title and paragraph stack, left aligned, with a slightly smaller paragraph.
- **Key decisions / assumptions:** "left indexed" and "right index" were read as the title hugging the left edge and the paragraph hugging the right edge of the row. The punctuation and capitalisation follow the team's text: "Six aisles. Nothing filler." and "Pick a department and see every device we have in stock."
- **Files changed:** `src/components/Departments/*`, `src/components/SectionLabel/SectionLabel.jsx`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** the six department aisles themselves (what goes below this row) are still to come. The team should compare the title size and how far apart the title and paragraph are with the original. Checked in a 1440px headless-Chrome screenshot only, not at phone width.

### 38. Department boxes in a bento layout
- **Date:** 2026-12-04
- **What was built:** Under the departments title and paragraph, **six rounded boxes** laid out like the team's sketch:
  - one **large box on the left: Smartphones**,
  - **two wide boxes stacked on the right: Laptops, then Headphones**,
  - **three boxes along the bottom: Smartwatches, Tablets, Accessories**.
  That's the requested order: largest is Smartphones, followed by Laptops, Headphones, Smartwatches, Tablets, Accessories.
- **How it was implemented:**
  - **Component:** new `DepartmentGrid`, rendered by `Departments` below the title row. It maps over `SHOP_CATEGORIES` (the same list that feeds the Shop dropdown and the footer), which is already in exactly the requested order, so the labels, links, and order have one source. Each box is a real `<a>` to the category's placeholder link.
  - **Layout:** a CSS grid of **12 columns and 3 rows**. Smartphones takes columns 1–6 across rows 1–2. Laptops (row 1) and Headphones (row 2) each take columns 7–12. The bottom row (row 3) holds Smartwatches, Tablets, and Accessories in columns 1–4, 5–8, and 9–12. Positions are set with `:nth-child` in the CSS, so the order in the data decides which box goes where. Gap is 16px, rows are 240px, 240px and 280px (`--dept-row-height`, `--dept-bottom-height` tokens), so the large box is 496px tall, level with the two stacked boxes beside it.
  - **Rounded boxes:** a new `--radius-xl: 28px` token. Each box has the category's image, or its placeholder gradient, as its background, reusing the matching slide from the home carousel (`SLIDES`), the same way the Shop dropdown preview does. So adding a real image for a category updates the carousel, the dropdown, and this box together. The name is bold white at the bottom left, and bigger in the largest box (`--dept-large-name-size`).
  - **Behaviour:** boxes lift 4px with a shadow on hover and focus, and have `data-cursor="view"`, so the bubble cursor turns into the lavender "View" bubble over them. The lift is disabled with "reduce motion".
  - **Phones (≤768px):** one column. Each box is 160px tall, and Smartphones is double height.
- **Key decisions / assumptions:**
  - The sketch's bottom row looks roughly equal in width, so it's three equal thirds.
  - The boxes show only the category name for now, since the sketch has no text. The images are the carousel's placeholders.
  - Reading order for "followed by": large left box, top right, middle right, then the bottom row left to right.
- **Files changed:** `src/components/DepartmentGrid/*`, `src/components/Departments/Departments.jsx`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** real images, and whether the boxes need more content (a count, an arrow, a short text). The team should compare the box sizes and gaps with the original. Checked in a 1440px headless-Chrome screenshot only, not at phone width.

### 39. "The edit": title, tab pill, and four switching products
- **Date:** 2026-12-04
- **What was built:** Below the department boxes, a new section:
  - a small lavender **"— The edit"** label, in the same style as the other section labels,
  - a big left-aligned title, **"What people are actually buying"**,
  - on the right, a **rounded pill container** (from the team's sketch) holding three tabs: **Editor's picks**, **Trending**, and **Just landed**,
  - below, **four shopping items** that **change when a tab is clicked**.
- **How it was implemented:**
  - **Component:** new `TheEdit`, added to the white part of `HomePage` after `Departments`. Its text and sample products live in `editData.js`.
  - **Tabs:** `activeTab` state, starting on Editor's picks. The pill is a flex container with a light grey fill, a faint border, and fully rounded ends (`--radius-pill`). The chosen tab is a solid dark pill inside it. They're built as a real ARIA tab list: `role="tablist"`, `role="tab"`, `aria-selected`, `aria-controls`, and a roving `tabIndex`, so only the chosen tab is in the Tab order. **Left and Right arrow keys** move between tabs and wrap around, like a native tab list. The product list is a `role="tabpanel"` labelled by the chosen tab.
  - **Switching:** the product list has `key={activeTab}`, so React replaces it on every change, which replays a short CSS fade-and-rise animation (`--transition-fade`). With "reduce motion" on, the swap is instant.
  - **Products:** four per tab in a 4-column grid (2 columns at ≤1000px). Each card is a link with a rounded picture box, the brand in lavender, the name in bold, and the price in grey. Prices use the existing `formatRupees` from the PC Builder data (e.g. ₹54,999). The picture box is the matching category's placeholder gradient from the home carousel's `SLIDES`, so real images added later show here too. Cards lift slightly on hover and use `data-cursor="view"`, so the cursor turns into the lavender "View" bubble.
  - **Phones (≤768px):** the title sits above the pill, and the pill can scroll sideways inside itself if it doesn't fit.
  - New tokens: `--edit-title-size` and `--color-light-surface`.
- **Key decisions / assumptions:**
  - **All product names, brands, and prices are samples** (invented brand names, such as Vertex, Aero, Nova, Horizon). The real products are needed from the team.
  - "Right index a container like this" was read as the sketched pill, placed on the right of the title row, lined up with the title's bottom, like the departments row.
  - The "4 shopping things" were read as simple product cards (picture, brand, name, price), since no design was given.
  - Which products belong to which tab is up to the team.
- **Files changed:** `src/components/TheEdit/*`, `src/pages/Home/HomePage.jsx`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** real products and images. The team should compare the pill, card sizes, and spacing with the original.
- **Checked:** by driving a real headless Chrome: clicking Trending and Just landed each swapped in the right four products, ArrowRight from the last tab wrapped to the first, and the page had no sideways overflow at 1440px. A screenshot shows the layout. Phone width was not checked.

### 40. Black "Spotlight" section: "Built to be held"
- **Date:** 2026-12-04
- **What was built:** Below "The edit", the **background becomes full black** again, with a lavender **"— Spotlight"** label (same style as the others) and the big white headline **"Built to be held"** below it. The black runs into the black footer.
- **How it was implemented:**
  - New `Spotlight` component with its text in `spotlightData.js`. It's rendered by `HomePage` after the white `.light` wrapper, as a full-width black band (`--color-space-bg`), with its content kept inside the normal page width.
  - The headline is white, bold, tightly spaced, and one line at desktop width, with a fluid size of `clamp(3rem, 9vw, 8.5rem)` in the new `--spotlight-title-size` token. Generous padding (128px) above and below.
  - The label reuses `SectionLabel` (an `<h2>` here), and its lavender shows well on black.
- **Key decisions / assumptions:** the team wrote **"build to be held"**. This was read as a typo for **"Built to be held"**. If the original really says "Build to be held", change the one line in `spotlightData.js`. The section has only a label and a headline for now, because nothing else was described.
- **Files changed:** `src/components/Spotlight/*`, `src/pages/Home/HomePage.jsx`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** the rest of the Spotlight content, if any. The team should compare the headline size and the spacing with the original. Checked in a 1440px headless-Chrome screenshot only.

### 41. Spotlight showcase: product cards that roll right to left as you scroll
- **Date:** 2026-12-04
- **What was built:** Under "Built to be held", a **big rounded panel** that stays fixed on the screen while you scroll through it, following the team's two sketches:
  - **At first** the left half of the panel is empty and **two product cards** sit on the right half.
  - **As you scroll down, the cards roll from right to left**, so all the categories pass by. At the end, the last three or four cards fill the panel.
  - Each card is a **full-bleed picture with only the name and price on it**. There are six cards, one per category: Smartphones, Laptops, Headphones, Smartwatches, Tablets, Accessories.
- **How it was implemented:**
  - **Component:** new `SpotlightShowcase`, rendered inside `Spotlight` below the headline.
  - **Pinned panel:** the outer `.area` is a tall block, and the `.stage` inside it is `position: sticky` just under the navbar. So the panel stays on screen while the page scrolls through the tall area, then scrolls away at the end.
  - **Right to left, 1:1:** inside the panel, a `.track` is a flex row of cards, as wide as all six cards. `SpotlightShowcase` measures how far the row has to travel (`track width − panel width`) and sets the area's height to exactly `stage height + that distance`. While the stage is stuck, every pixel scrolled moves the row one pixel left via `translate3d(-Npx, 0, 0)`. So the cards move at the pace of the scrolling, and scrolling back moves them back. The row stops at its end, when the stage unsticks.
  - **Empty left half:** the track has `padding-left: 48%` (a percentage of the panel's width), so at the start only the first two cards show on the right, as in sketch 1.
  - **Performance:** the transform is written straight to the DOM in a `requestAnimationFrame` throttled `scroll` handler, so scrolling never re-renders React. A `ResizeObserver` re-measures when the window or content changes.
  - **Cards:** each `.card` is a gradient (the category's placeholder colours from the carousel's `SLIDES`, so real images added later show here too), 23vw wide (`--spotlight-card-width`, 220–340px), with a soft dark fade at the bottom so the white name and price stay readable. The name is bold and the price is slightly dimmer. Cards have `data-cursor="view"`, so the cursor turns into the lavender "View" bubble.
  - **Panel look:** `--color-spotlight-panel` (`#0e0e11`), a faint border, and `--radius-xl` corners, so it reads as a rounded container on the black background.
  - **Phones (≤768px):** no empty left half, and cards are `min(72vw, 300px)` wide.
  - **Data:** `spotlightData.js` picks one sample product per category from the sample products in `editData.js`.
- **Key decisions / assumptions:**
  - The sketches were read as one **scroll-driven** gallery: the panel pins while the cards slide (like a horizontal scroll inside a vertical page), not an automatic or draggable carousel. The team said "when we scroll", "after scrolling", and "rolling from right to left".
  - **"All the categories"** = the six categories in the Shop menu, one card each. Product names and prices are samples, reused from "The edit".
  - The empty left half was kept empty, as in the sketch. If it's meant to hold text, tell us what.
  - The cards have no keyboard tab stop (`tabIndex={-1}`), because they repeat the category links in the department boxes above, and focusing a card that is clipped off-screen would scroll the panel sideways and break the effect.
- **Files changed:** `src/components/Spotlight/SpotlightShowcase.jsx`, `src/components/Spotlight/SpotlightShowcase.module.css`, `src/components/Spotlight/Spotlight.jsx`, `src/components/Spotlight/Spotlight.module.css`, `src/components/Spotlight/spotlightData.js`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** real images, names, and prices. The team should compare the panel size, card size, and scroll feel with the original.
- **Checked:** with a real headless Chrome at 1440×900: the panel stays pinned at the navbar while scrolling, the row moves by exactly the distance scrolled (0, 346, 692, then 1384px at the end), only cards 1 and 2 show at the start, the last cards fill the panel at the end, the panel unsticks afterwards, and there is no sideways page scrolling. Screenshots at the start, middle, and end look as intended. Phone width was not checked.

### 42. Full-width "Nexora launch special" box
- **Date:** 2026-12-04
- **What was built:** Below the Spotlight section, a **rectangular box across the entire width of the page**, in the brand lavender, announcing the **Nexora launch special** with its discount:
  - small label **"Nexora launch special"**,
  - big white headline **"Get 10% off on your first order"**,
  - on the right: **"Use code NEXORA10 on orders above ₹5,000"**, with the code in a white chip, and a white **"See all offers"** button.
- **How it was implemented:**
  - **Component:** new `LaunchBanner`, rendered by `HomePage` right after `Spotlight`, so it sits between the black Spotlight band and the black footer.
  - **Full width:** the `<section>` is a plain block with `background: var(--color-lavender)`, no side margins and no rounded corners, so it touches both edges of the window. The text inside is kept inside the normal page width (`--content-max-width`), lined up with the other sections. In a test at 1440px, it started at the left edge and matched the window width, with no sideways overflow.
  - **Same offer as the Offers page:** the description, code, and minimum order are read from `OFFERS` (the `launch` offer) in `src/pages/Offers/offersData.js`, so the banner and the Offers page can never disagree. Only the "Nexora launch special" label is written in the banner.
  - **Look:** white text on lavender, headline sized by the new `--launch-title-size` token (`clamp(2rem, 5vw, 4.5rem)`), the code chip in the same monospace style as the Offers cards, and a white pill button. The button is a router `Link` to `/offers`, a real page.
  - **Phones (≤768px):** the copy and the code and button stack vertically.
- **Key decisions / assumptions:**
  - "Some discount" wasn't specified, so the existing launch offer (10% off the first order, code NEXORA10, minimum ₹5,000) was used. If the original says a different discount, change it in `offersData.js`, and both places update.
  - Lavender was picked as the box colour, to stand out between the black Spotlight band and the black footer, and because it's the brand colour. The team didn't say which colour.
  - Small white text on lavender has modest contrast (the same trade-off as entry 8).
- **Files changed:** `src/components/LaunchBanner/*`, `src/pages/Home/HomePage.jsx`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** the team should compare the colour, height, and wording with the original. Checked at 1440px in a headless-Chrome screenshot only, not at phone width.

### 43. Four columns closed in by lines
- **Date:** 2026-12-04
- **What was built:** Below the launch special box, a white band with **four columns** laid out like the team's sketch: a faint line along the **top**, a faint line along the **bottom**, and **three faint vertical lines** between them, so the columns are closed in on top and bottom.
- **How it was implemented:**
  - **Component:** new `ServiceColumns`, added to `HomePage` after `LaunchBanner`, so it sits between the lavender box and the black footer.
  - **Layout:** a `<ul>` that is a 4-column CSS grid (`repeat(4, 1fr)`) inside the normal page width. The `<ul>` itself has a faint `border-top` and `border-bottom` (`--color-light-line`), which gives the closing lines across the full width. Each column after the first has a faint `border-left`, which gives the vertical lines. They run the full height of the columns, from the top line to the bottom line, as in the sketch. Columns are at least 280px tall. The first column has no left padding and the last has no right padding, so their text lines up with the ends of the lines.
  - **Content:** each column has a bold title and a short grey paragraph. The text lives in `serviceColumnsData.js`.
  - **Tablets (≤1000px):** two columns, with a faint vertical line between them and a faint horizontal line between the two rows. **Phones (≤768px):** one column, split by faint horizontal lines instead.
- **Key decisions / assumptions:**
  - **The text is placeholder.** The team gave only the shape. The four sample columns are service highlights: Free delivery, Genuine products, Secure payments, Real support, each with one line of text. Real content is needed.
  - The columns are **equal width**. The sketch's columns are slightly uneven, which looks like hand-drawing.
  - The band is white, so the faint lines show, and it separates the lavender box from the black footer.
- **Files changed:** `src/components/ServiceColumns/*`, `src/pages/Home/HomePage.jsx`, `IMPLEMENTATION.md`
- **Known gaps:** real content for the columns, and what the section is for in the original. The team should compare the heights and spacing. Checked at 1440px in a headless-Chrome screenshot only, not at tablet or phone width.

### 44. "Authorized partner" band with outlined, scrolling brand names
- **Date:** 2026-12-04
- **What was built:** Below the four columns, a full-width white band closed in by a **faint line along the top and another along the bottom** (the team's sketch), with:
  - a small lavender **"— Authorized partner"** label, in the same style as the other section labels,
  - below it, a row of **big brand names scrolling from right to left**, drawn as **outlines only** (the inside of each letter is transparent, so only the edge is seen),
  - a small **dot between every two brands**.
- **How it was implemented:**
  - **Component:** new `BrandMarquee`, added to `HomePage` after `ServiceColumns`, so it sits just above the black footer. The label and the brand names live in `brandData.js`.
  - **The two lines:** the `<section>` has a faint `border-top` and `border-bottom` (`--color-light-line`) across the full width of the page.
  - **Scrolling:** the same technique as the text rows (entry 32). A `.track` holds the same group of brands twice and slides left by exactly one group's width (`translateX(0 → -50%)`, `linear infinite`, 60s per loop), so the restart has no visible jump. Only `transform` is animated. The duplicate group is `aria-hidden`, and the animation stops with "reduce motion".
  - **Outline letters:** `color: transparent` with `-webkit-text-stroke: 1.5px` in the dark text colour, extra-bold, with a fluid size of `clamp(3rem, 8vw, 7rem)`.
  - **Dots:** each brand is followed by a 14px solid lavender circle. The gaps are in `em`, and the font size is set on the item rather than only on the text, so the space around each dot grows with the brand names. (A first version set the size on the text only, which made the dots touch the letters.)
  - New tokens in `src/index.css`: `--brand-font-size`, `--brand-stroke`, `--brand-gap`, `--brand-dot-size`.
- **Key decisions / assumptions:**
  - **The brand names are placeholders.** They reuse the made-up brands from the sample products in "The edit" (Vertex, Aero, Pulse, Orbit, Nova, Stride, Echo, Slate, Horizon, Zenith, Ember, Halo), so no real company is named as a partner. The team's real partner list is needed.
  - "Each brand edge is only seen" was read as outlined text, like the outlined "nexora" on the home hero.
  - The dot is solid lavender (the team only said "a dot"). The brand outlines are dark, since this part of the page is white.
  - The scrolling code is a separate small copy of the text-rows scroller, with a different look, rather than a shared component.
- **Files changed:** `src/components/BrandMarquee/*`, `src/pages/Home/HomePage.jsx`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** the real brand list. The team should compare the text size, scroll speed, and spacing with the original. Checked at 1440px in headless-Chrome screenshots only (the scrolling itself and phone width weren't checked).

### 45. "customers": stacked circles and a big review box
- **Date:** 2026-12-04
- **What was built:** Below the "Authorized partner" band, a white section with a lavender **"— customers"** label (same style as the other labels) and, as in the team's sketch:
  - **three circles stacked vertically on the left**, each with the **first letter of a customer's name** (A, M, R),
  - a **big rounded box on the right** showing the chosen customer's **review in big text**.
  The first customer is chosen at the start. Choosing a different circle swaps the review in the box.
- **How it was implemented:**
  - **Component:** new `Customers`, added to `HomePage` after `BrandMarquee`, just above the black footer. Names and reviews live in `customersData.js` (placeholders for now). A first version of this section (three customers side by side, each with a circle and a two-line review) was replaced before it was committed, after the team's sketch.
  - **Circles:** three `<button>`s in a column, 72px round (`--avatar-size`), overlapping slightly (`margin-top: -8px`) with a white ring so they stay distinct. The chosen one is solid lavender with a white letter and sits on top. The others are pale lavender with a lavender letter. They grow a little on hover.
  - **Box:** a rounded rectangle (`--radius-xl`) with a light grey fill and a faint border, at least 280px tall, with the review vertically centred in bold type at `--customer-review-size` (`clamp(1.75rem, 3.6vw, 3.25rem)`). The box has `key={active}`, so it is replaced on every change and a short fade-and-rise animation plays (`--transition-fade`). The animation stops with "reduce motion".
  - **Accessibility:** the circles are a vertical ARIA tab list (`role="tablist"`, `aria-orientation="vertical"`, `aria-selected`, roving `tabIndex`), and the box is the tab panel. Each circle has the customer's full name as its `aria-label`, because the circle only shows an initial. **Up/Down (or Left/Right) arrow keys** move between customers and wrap around.
  - **Phones (≤768px):** the circles go in a row above the box, overlapping sideways, and the box gets less padding.
  - **Full-width white background:** the section has its own white band, because it sits outside the home page's white wrapper.
- **Key decisions / assumptions:**
  - The sketch was read as a **selector**: the three circles are the customers, and the big box shows the review of the one chosen. The team said "customers should be like this" and gave no behaviour, so choosing a circle to change the text is my interpretation. The customer's name is not shown on screen, only to screen readers, as the sketch shows only the big text.
  - **Names and reviews are placeholders** (Aarav Sharma, Meera Iyer, Rohan Das, with short reviews about delivery, honest advice, and the PC builder). The real customers and reviews are needed.
  - The circles have no automatic rotation, since it wasn't asked for.
- **Files changed:** `src/components/Customers/*`, `src/pages/Home/HomePage.jsx`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** real customers and reviews. The team should compare the circle size, the box size, and the text size with the original. Checked in a real headless Chrome at 1440px: clicking a circle swaps the review, ArrowDown from the last circle wraps to the first, and there is no sideways overflow. A screenshot shows the layout. Phone width was not checked.

### 46. New in page (Explore Catalogue)
- **Date:** 2026-12-04
- **What was built:** The **New in** page at `/new-in`, linked from **New in** in the navbar.
  - **Header:** a small lavender line with **"ALL COLLECTIONS"** in lavender, **"Explore Catalogue"** in bold black, and "Showing 5 of 5 premium electronics" in grey. The count updates as products are filtered.
  - **Header right:** a white **"Search in catalogue"** box and a white **"Newest First"** box (bold black, with a filter icon). A grey line runs underneath, across the page width.
  - **Left sidebar:** a tall rounded white box with:
    - **Filters** (filter icon) and a lavender **Reset** (refresh icon) on one row, then a grey divider
    - **CATEGORY**: All categories (default), Accessories, Headphones, Laptops, Smartphones, Smartwatches, Tablets
    - **BRAND**: All Brands (default), Apple, Bose, Dell, OnePlus, Samsung
    - **PRICE RANGE (₹)**: grey **Min** / **Max** boxes with dark-grey up and down triangles
    - **CUSTOMER RATING**: 4, 3, and 2 Stars & Above
    - a lavender **Apply Filters** button at the bottom
  - **Products:** a 3-column grid of 5 cards: OnePlus Buds Pro 2, Apple iPhone 16, Samsung Galaxy S25+, OnePlus 13, iPhone 16 Pro Max.
    - Each card has a placeholder image with a white **NEW** pill (top left) and a heart in a white circle (top right).
    - Below the image is a white footer with the brand in small grey caps, a gold star with the rating and review count, the name in bold black, the price, the old price struck through in grey, and a black rounded **+ Add** button.
- **How it was implemented:**
  - **Data (`newInData.js`):** `PRODUCTS` (newest first), `CATEGORIES`, `BRANDS`, `RATINGS`, `SORT_OPTIONS`, `DEFAULT_FILTERS`, and `selectProducts()`. That one function applies the filters, the search text, and the sort order, so the page only renders its result.
    - Buds Pro 2 is categorised as Headphones and the four phones as Smartphones.
    - Adding products later means only adding objects to `PRODUCTS`.
  - **State (`NewInPage`):**
    - `draft` is what's selected in the sidebar. `applied` is what the grid uses, and it only changes when **Apply Filters** is pressed (or Enter in a price box), as the team described.
    - **Reset** clears both straight away.
    - **Search** filters live by brand, name, or category.
    - **Sort** re-orders instantly.
  - **Sort (`SortMenu`):** the box opens a dropdown with **Newest First, Price: Low to High, Price: High to Low, Highest Rated, Most Popular**.
    - Highest Rated breaks ties by review count. Most Popular sorts by review count.
    - The box label shows the current choice, and the current option is lavender with a tick.
    - The menu closes on a choice, an outside click, or Escape.
  - **CATEGORY / BRAND (`OptionGroup`):** real radio inputs in a `fieldset`, styled as grey ring bullets that fill lavender. The chosen label turns lavender and bold. Radios give arrow-key navigation and screen-reader support for free.
  - **Price boxes (`PriceInput`):**
    - Each triangle click steps by **1** and values can go **negative** (e.g. 0, −1, −2), as the team specified.
    - **Pressing and holding** a triangle keeps stepping (first step on press, repeat every 60ms after 400ms) until release. Hovering alone does nothing.
    - Pressing a triangle focuses the box, which gives it the black outline (`:focus-within`).
    - You can also type a number, and the arrow keys step it.
    - The triangles are CSS-border triangles on the right of each box.
  - **CUSTOMER RATING (`RatingFilter`):** toggle buttons. Hover gives a grey background. The selected one becomes lavender with white text and a white tick on the right. Clicking it again clears it.
  - **Sidebar box:** sticky under the navbar and sized to the window height. The filter list scrolls inside it with a thin custom scrollbar (light grey `--color-scroll-track`, darker grey `--color-scroll-thumb`). Apply Filters stays pinned to the bottom of the box.
  - **Product card (`ProductTile`):**
    - The placeholder image is a soft lavender gradient with the category's line icon, reusing the Shop dropdown icons. Nothing is downloaded or licensed.
    - Hovering the image makes it **tilt from side to side** (CSS keyframes, ±4°, looping). It is turned off for reduced-motion users. The site's bubble cursor follows the real mouse, so it works alongside it.
    - Prices use the new shared `formatRupees` util, so 134900 shows as ₹1,34,900.
  - **+ Add (`AddButton`):** on click it shows a white spinner for 0.9s, then turns green with a white tick and **"Added"**, and stays that way.
  - **Heart:** a link to `#product-<id>`. The team will point it at the device specifications page once that's built.
  - **Shared util:** moved `formatRupees` from `pcBuilderData.js` to `src/utils/formatRupees.js`, and the PC Builder now imports it from there too.
  - **Tokens and icons:** added `--color-star`, `--color-field-bg`, `--color-hover-bg`, `--color-triangle`, `--color-scroll-track`, `--color-scroll-thumb`, and the placeholder gradient colours. Added `FilterIcon` and `StarIcon`.
- **Key decisions:**
  - Team answers (Rule 3):
    - **Sort:** a dropdown with the 5 options listed above.
    - **Price:** steps of 1 that can go negative, on click and click-and-hold, not on hover.
    - **Screen size:** **laptop only**, so this page has no tablet or mobile breakpoints.
    - **+ Add:** spinner, then green "Added".
    - **Heart:** goes to a product details page later.
  - Assumptions:
    - Filters on the left of the sidebar header and Reset on the right. The description said "top right" for Filters, then Reset "to the right" of it.
    - The triangles sit on the right of each price box, the usual spot for steppers. The description could be read as left; easy to move.
    - The grey line under the header spans the content width, not the full window.
    - Search filters as you type.
    - "OnePlus13" is written "OnePlus 13".
- **Files changed:** `src/App.jsx`, `src/index.css`, `src/components/Icons/Icons.jsx`, `src/components/Navbar/navData.js`, `src/components/NewIn/*`, `src/pages/NewIn/*`, `src/utils/formatRupees.js`, `src/pages/PcBuilder/pcBuilderData.js`, `src/components/PcBuilder/ProductCard.jsx`, `src/components/PcBuilder/BuildSummary.jsx`, `IMPLEMENTATION.md`
- **Known gaps:**
  - The images are placeholders, there is no real cart, and the heart doesn't go anywhere yet.
  - The rating filter has no visible effect for now, because all 5 products are rated 4.5 or higher.
  - At the top of the page the sidebar's bottom (Apply Filters) is below the fold until you scroll a little. After that it sticks and fits the window.
  - Checked locally in headless Chrome at 1440px:
    - default list and count, search, all 5 sort orders, and the sort label
    - Apply Filters (category, brand, price range) and Reset
    - press-and-hold (stepped to 14 in about 1.2s) and negative steps
    - + Add spinner → Added
    - no console errors and no sideways scrolling
  - Not compared with the original yet.

### 47. Merge fix: shared formatRupees in Spotlight and The edit
- **Date:** 2026-12-04
- **What was built:** No visual change. This fixes a build error after merging `main` into the New in branch.
- **How it was implemented:** entry 46 moved `formatRupees` from `pcBuilderData.js` to `src/utils/formatRupees.js`. Meanwhile the new home page sections `SpotlightShowcase.jsx` and `TheEdit.jsx` (entries 39 and 41) imported it from the old place, so the merged build failed. Both now import the shared util.
- **Key decisions:** kept the shared util, rather than adding the function back to the PC Builder data file, so every page formats rupees from one place.
- **Files changed:** `src/components/Spotlight/SpotlightShowcase.jsx`, `src/components/TheEdit/TheEdit.jsx`, `IMPLEMENTATION.md`
- **Known gaps:** None.

### 48. Merge: New in page with the home page sections
- **Date:** 2026-12-04
- **What was built:** Merged the teammate's New in page (PR #3) with the home page work from entries 42–45 (launch special box, four columns, authorized partner band, customers).
- **How it was implemented:** only `IMPLEMENTATION.md` conflicted, because both sides appended entries numbered 42 onward. The home page entries keep 42–45, and the teammate's two entries were renumbered to 46 and 47 (their text is unchanged, apart from their reference to "entry 42", which now says 46). `src/index.css` merged automatically. The teammate had already switched `TheEdit` and `SpotlightShowcase` to the shared `formatRupees` helper, and no file still imports it from the PC Builder data. The production build passes.
- **Key decisions:** merged instead of rebasing, so shared history isn't rewritten (Rule 2).
- **Files changed:** `IMPLEMENTATION.md`
- **Known gaps:** None.

### 49. Product pictures added to the repo
- **Date:** 2026-12-04
- **What was built:** The team added the pictures for the site in a new **`pics/`** folder at the root of the repository. This only stores the files. They are **not used by any page yet**, so the site still shows the coloured placeholder cards.
- **What is in the folder (11 files, about 0.3 MB in total):**
  - **Category pictures:** `smartphone front pic.jpg`, `Laptops_front pic.webp`, `headphones front pic.jpg`, `smartwatch front pic.jpg`, `tablets front pic.jpg`, `accessories front pic.jpg`
  - **Product pictures:** `apple iphone 16.avif`, `iphone 16 pro max pic.jpg`, `samsung galaxy S25+.jpg`, `1 plus 13 pic.jpg`, `1 plus buds pro 2.jpeg`
- **How it was implemented:** the files were committed as they are, with their original names, so that nothing the team may refer to by name is broken.
- **Key decisions / notes for using them:**
  - The `pics/` folder is outside `public/` and `src/`, so Vite does **not** serve these files yet. To show a picture on the site, it has to be moved (or copied) into `public/` (and used as `/name.jpg`) or into `src/` and imported.
  - The names have **spaces and capital letters** and mixed formats (`.jpg`, `.jpeg`, `.webp`, `.avif`). Spaces work in a URL when written as `%20`, but simple names like `smartphone.jpg` would be safer when they are copied into `public/`.
  - The six category pictures match the six categories used by the home carousel, the Shop dropdown, the department boxes, and the Spotlight cards, which all read the images from the carousel's `SLIDES` data (`image` field). Setting `image` there would update all of them together.
- **Files changed:** `pics/*`, `IMPLEMENTATION.md`
- **Known gaps:** the pictures are not wired into any page yet. They also need a check that they are free to use, and the product pictures show real phone models, so the team should make sure the site's sample product names match them.

### 50. Customer names beside the circles, smaller
- **Date:** 2026-12-04
- **What was built:** In the "customers" section, each circle now has the customer's **name beside it** in small text, and the circles are smaller. The three customers are **Rahul Varma**, **Arjun Sharma**, and **Priya Metha**, so the circles show R, A, and P. The big review box on the right is unchanged. This replaces the earlier placeholder names (entry 45).
- **How it was implemented:**
  - **Names:** updated in `customersData.js`. The reviews stayed the same and now belong to the new names in order.
  - **Markup:** each customer is one button (`role="tab"`) holding the circle and a `<span>` with the name. The button's name for screen readers is now the visible name, so the `aria-label` from entry 45 was removed, and the circle is `aria-hidden`.
  - **Styling:** the rows no longer overlap, because the names need space. They have a 12px gap between them. The name is `--font-size-sm`, semi-bold, muted grey, and turns dark for the chosen customer and on hover. The circles went from 72px to **52px** (`--avatar-size`), with a smaller letter, and the chosen circle is still solid lavender.
  - **Phones (≤768px):** the customers sit in a row above the box and wrap onto a second line if they don't fit.
- **Key decisions / assumptions:**
  - "Make it smaller" was read as the circles and the names, not the big review text, which stays big as in the team's sketch. If the review text should also be smaller, change `--customer-review-size` in `src/index.css`.
  - "Priya Metha" is written exactly as the team typed it. "Mehta" is the more common spelling, so it's worth checking that it isn't a typo.
- **Files changed:** `src/components/Customers/Customers.jsx`, `src/components/Customers/Customers.module.css`, `src/components/Customers/customersData.js`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** real reviews for the three customers. The team should compare the circle and name sizes with the original. Checked in a real headless Chrome at 1440px: clicking each customer swaps the review, the arrow keys wrap, and there is no sideways overflow. Phone width was not checked.

### 51. Smaller scrolling text, second row in the opposite direction
- **Date:** 2026-12-04
- **What was built:** Two changes to the two scrolling text rows under the outlined "nexora" on the home page:
  - the **text is smaller**,
  - the **second row now moves in the opposite direction to the first**. The first row still moves right to left, and the second now moves **left to right**. This replaces the "both rows move right to left" decision in entry 32.
- **How it was implemented:**
  - **Size:** `--marquee-font-size` in `src/index.css` went from `clamp(3rem, 8vw, 7rem)` to `clamp(2rem, 5vw, 4.5rem)`, which is 72px instead of 112px at 1440px wide. The sparkle size, the gaps, and the row spacing are all in `em`, so they shrink with it.
  - **Direction:** each row in `marqueeData.js` can now have `reverse: true`. The second row has it. `TextMarquee` adds the existing `.reverse` class (`animation-direction: reverse`) to that row's track. The loop is the same `translateX(0 → -50%)`, played backwards, so it is still seamless: the row starts at the half-way position and slides back to the start, and the two copies of the words line up in both directions. The old component-wide `reverse` prop, which was never used, was replaced by this per-row setting.
- **Key decisions:** "smaller" was read as roughly two thirds of the previous size. The size is one value to tune. The speeds are unchanged (45s and 55s per loop).
- **Files changed:** `src/components/TextMarquee/TextMarquee.jsx`, `src/components/TextMarquee/TextMarquee.module.css`, `src/components/TextMarquee/marqueeData.js`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** the team should compare the text size with the original. Checked in a real headless Chrome at 1440px: measuring the rows two seconds apart showed row 1 moving right to left and row 2 moving left to right, the text measured 72px, and a screenshot looks as intended. Phone width was not checked.

### 52. "Why nexora" paragraph that turns from grey to black as you scroll
- **Date:** 2026-12-04
- **What was built:** In the "why nexora" section:
  - the placeholder heading is replaced by the team's paragraph: **"We carry fewer devices than a marketplace — on purpose. Every one is sourced from the brand, checked against its serial, and shipped sealed with the full warranty. Less scrolling. More certainty."**
  - the paragraph starts **grey**, and **turns black word by word as you scroll**, from the first word to the last.
- **How it was implemented:**
  - **Text:** `whyNexoraData.js`. The team typed "--" between "marketplace" and "on purpose". It is shown as a proper dash (an em dash, "—"). To use two hyphens, change the one character in that file.
  - **New component `ScrollRevealText`:** the paragraph is split into words, each in its own `<span>`. On scroll, the component works out a progress value from where the paragraph sits on the screen: **0** when its top reaches 90% of the way down the screen, and **1** when its bottom reaches 55% of the way down. Each word gets a `--reveal` value (0 = grey, 1 = black) based on that progress and its position in the paragraph. Four words are partly faded at any moment, so the change sweeps smoothly instead of switching word by word.
  - **Colour:** the CSS mixes the two colours with `color-mix()`: the dark text colour at `--reveal × 100%`, and the new `--color-reveal-grey` (`#c2c2c8`) for the rest. So the colours stay as tokens and nothing is hard-coded in the JavaScript.
  - **Performance:** the `--reveal` values are written straight to the DOM from a `requestAnimationFrame`-throttled `scroll` handler, so scrolling never re-renders React. The words stay one normal heading, so screen readers read it as one paragraph.
  - **Size:** the text is longer than the old placeholder, so `--why-heading-size` went from `clamp(1.75rem, 4.2vw, 3.75rem)` to `clamp(1.5rem, 2.8vw, 2.75rem)` (about 40px at 1440px wide). It wraps to about four lines in the right three quarters, as before.
- **Key decisions / assumptions:**
  - "When we scroll it will first be grey but as we scroll it becomes black" was read as the color following the scroll position (and going back to grey when scrolling up), word by word. A single colour change for the whole paragraph would also fit the words, but it would not feel tied to scrolling.
  - The reveal speed (when it starts and ends) and the grey shade weren't specified, so they are values in `ScrollRevealText.jsx` and `index.css` that can be changed.
- **Files changed:** `src/components/ScrollRevealText/*`, `src/components/WhyNexora/WhyNexora.jsx`, `src/components/WhyNexora/whyNexoraData.js`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** the team should compare the grey shade, text size, and when the reveal starts and ends with the original.
- **Checked:** in a real headless Chrome at 1440px, scrolling through the paragraph: at the start the first, middle, and last words were all grey; a quarter of the way through, the first word was black; halfway, the middle word was between grey and black while the last was still grey; at the end all were black, and they stayed black after. The text has 32 words and no sideways overflow. A screenshot of the halfway point looks as intended. Phone width was not checked.

### 53. "Why nexora" paragraph at title size
- **Date:** 2026-12-04
- **What was built:** The "why nexora" paragraph is **bigger, at the same size as a title**, instead of the smaller size chosen in entry 52 to fit the longer text.
- **How it was implemented:** `--why-heading-size` in `src/index.css` went from `clamp(1.5rem, 2.8vw, 2.75rem)` back to `clamp(1.75rem, 4.2vw, 3.75rem)`. That is 60px at 1440px wide, instead of 40px, and the same size the section's heading had before the text arrived. Everything else is unchanged, including the grey-to-black reveal as you scroll.
- **Key decisions:** at this size, the 190-character paragraph wraps to **about six lines** in the right three quarters, instead of the four lines of the earlier placeholder. The reveal is computed from the paragraph's real height, so it still starts when the top of the paragraph is 90% of the way down the screen and ends when its bottom reaches 55% of the way down. It simply takes a bit more scrolling, because the paragraph is taller.
- **Files changed:** `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** the team should compare the size and the number of lines with the original.
- **Checked:** in a real headless Chrome at 1440px: the text measured 60px, wraps to six lines, and the colours were grey at the start, partly dark in the middle at the halfway point, and all black at the end, with no sideways overflow. A screenshot of the halfway point looks as intended. Phone width was not checked.

### 54. Real text for the scrolling rows, smaller, with a grey bottom row
- **Date:** 2026-12-04
- **What was built:** The two scrolling rows under the outlined "nexora" on the home page now carry the team's real text, in smaller type, with a grey bottom row:
  - the six phrases: **"7 day replacement"**, **"Ships in 24 hours"**, **"No-cost EMI on cards"**, **"Sealed manufacturer warranty"**, **"Free express delivery over ₹5,000"**, **"Genuine serial numbers"**, with a lavender sparkle between every two,
  - **smaller text**: 40px at 1440px wide, instead of 72px,
  - the **bottom row is grey**, and still moves **left to right**, opposite to the black top row, so text that leaves the top row at the left seems to come back in from below.
  This replaces the placeholder words from entries 32 and 51.
- **How it was implemented:**
  - **Text:** `marqueeData.js` now has one `PHRASES` list. The team wrote "rupees 5,000", which is shown as "₹5,000", the same way prices are shown elsewhere on the site. The first letters were capitalised, since the team typed them in lower case.
  - **Both rows hold all six phrases.** Each row holds the same group twice and slides by one group's width, so each group must be wider than the screen or a gap would show. At 40px, six phrases are about 2,800px wide, which is plenty. (Three phrases per row would be too short.)
  - **Top row:** black, right to left. **Bottom row:** the same phrases in **reverse order**, grey, left to right, at the same speed (45s per loop for both). With the order reversed and the speeds equal, phrases leaving one row and entering the other follow each other in sequence.
  - **Grey:** a new `muted` setting on a row adds a `.muted` class, which sets its text colour to `--color-light-muted` (`#6e6e73`). The sparkles stay lavender.
  - **Size:** `--marquee-font-size` went from `clamp(2rem, 5vw, 4.5rem)` to `clamp(1.5rem, 2.8vw, 2.5rem)`.
  - **Accessibility:** because the bottom row repeats the same phrases, it is marked `decorative: true` in the data and gets `aria-hidden`, so screen readers read each phrase once, from the top row. Checked in the page: they read the six phrases in order.
- **Key decisions / assumptions:**
  - "The bottom one is grey and when the text goes out it comes in from below" was read as: the second row is grey, and text leaving one row re-enters through the other, like one loop, going right to left on top and left to right below. The two rows aren't exactly timed to hand text over at the same moment, which would need the loop speeds and start points to be matched. If the team means something else (for example, text that moves up and down), more detail is needed.
  - The phrases were shared across both rows, rather than split three and three, so each row is wide enough.
- **Files changed:** `src/components/TextMarquee/marqueeData.js`, `src/components/TextMarquee/TextMarquee.jsx`, `src/components/TextMarquee/TextMarquee.module.css`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** the team should compare the text size, grey shade, and speed with the original, and confirm the "comes in from below" reading.
- **Checked:** in a real headless Chrome at 1440px: the top row is black (`rgb(10,10,10)`) and moved right to left, the bottom row is grey (`rgb(110,110,115)`) and moved left to right, the text measured 40px, and there is no sideways overflow. A screenshot looks as intended. Phone width was not checked.

### 55. Slower scrolling rows
- **Date:** 2026-12-04
- **What was built:** The two scrolling text rows under the outlined "nexora" move **slower**, at half their previous speed.
- **How it was implemented:** in `marqueeData.js`, each row's `duration` (the seconds for one full loop) went from 45 to **90**. Both rows use the same value, so they still move at the same speed, in opposite directions, and the text still loops without a jump. Measured in the browser, the rows move about **32 pixels a second**, down from about 64.
- **Key decisions:** "slower" was read as roughly half the speed. If it should be slower or faster still, change the two `duration` numbers in that file: 120 would be about 23 px/s and 60 about 47 px/s.
- **Files changed:** `src/components/TextMarquee/marqueeData.js`, `IMPLEMENTATION.md`
- **Known gaps:** the team should compare the speed with the original.
- **Checked:** in a real headless Chrome at 1440px, comparing the rows' positions two seconds apart: they moved about 64 pixels in 2 seconds, and row 1 still moved right to left while row 2 moved left to right.

### 56. Home hero rebuilt: big draggable 3D wheel with a side panel
- **Date:** 2026-12-04
- **What was built:** A new home hero that replaces the cycling text column and the small ring.
  - **Left side panel**, one block per category. Each block has:
    - **"01/06"** in grey, then the category name in its colour
    - a big white title with an italic word or line
    - a grey description
    - a white rounded **"Shop <category>"** button with an arrow in the category colour
    - **"Browse all 6 categories"** in grey
  - **Right: a large 3D wheel** of the six category slides. The active slide sits at the front, and the wheel extends to the right. The 4 neighbouring slides are visible; the one directly opposite the active slide is hidden. Slides moving left fade into the panel, and slides coming back emerge from it.
  - **A big glowing ring** on the floor that the slides stand on. **Drag it** (hold and move) to turn the wheel across the slides. Below it is an arrow-pointer icon with **"DRAG THE RING"** in grey.
  - **Colour light from the centre of the ring:**
    - Smartphones: lavender
    - Laptops: blue
    - Headphones: orange
    - Smartwatches: neon "doomsday" green
    - Tablets: pink
    - Accessories: cyan
    - The ring, the light, the slide's border glow, the panel label, and the arrow all use the active category's colour.
  - **Auto-switch every 12 seconds.**
  - **Slight tilt towards the cursor:** move up and the whole wheel, ring included, leans up; move down and it leans down. Left and right add a small sideways lean.
  - **Scroll-out:** scrolling down shrinks the wheel and moves it out of sight, while the panel and its text fade away.
  - **Real photos:** the slides now show the team's category photos from `pics/`.
- **How it was implemented:**
  - **Components:** `HeroCarousel` (state and effects), `CarouselWheel` (3D wheel, ring, light, hint), `HeroPanel` (text blocks). `SLIDES` in `carouselData.js` gained `color`, `title` (lines of parts, `{ italic }` for italic words), `description`, and `cta`. The old `headline` field was removed; only the hero used it.
  - **Shared data kept compatible:** `label`, `image`, and `gradient` are unchanged, so the Shop dropdown, department boxes, Spotlight, and The edit keep working. Setting `image` means **the Shop dropdown preview and the department boxes now show the real photos too** (team choice).
  - **Photos:** the six category photos were copied from `pics/` into `src/assets/categories/` with simple names (`smartphones.jpg`, `laptops.webp`, ...) and imported, so Vite bundles and caches them. `pics/` is untouched.
  - **Wheel geometry (CSS 3D, no new libraries):**
    - Slides stand around a circle (`rotateY(i × 60°) translateZ(380px)`).
    - The wheel is tipped 14° so we look down on it slightly.
    - Each slide then turns back by the wheel angle, so it always faces the viewer and the side slides are never mirrored. This works smoothly because the wheel angle `--ring-rotation` is a registered `@property <angle>`, so the browser animates it and every slide's counter-turn follows.
    - The opposite slide (3 positions away) gets `opacity: 0`.
  - **Light:** a coloured radial glow on the floor plane plus a soft vertical beam rising from the centre. `--active-color` is a registered `@property <color>`, so the light and ring cross-fade between category colours.
    - The beam deliberately has no `mix-blend-mode`: blending forces its parent to flatten and collapses the 3D wheel to 2D. Found and fixed during testing.
  - **Fading into the panel:** a `mask-image` gradient on the wheel layer (transparent at 22% → solid at 48% of the width). Cards fade out as they pass under the panel without covering the starfield.
  - **Dragging:** the floor ring is a 3D-rotated disc and acts as the drag handle.
    - It uses pointer capture. Each pixel dragged turns the wheel 0.22° live, with no transition.
    - On release it snaps to the nearest slide with an eased 1.1s turn.
    - It's also keyboard accessible as a `role="slider"`: arrow keys move between slides, and screen readers hear "Smartphones, 1 of 6".
    - Clicking a slide still brings it to the front the short way round.
  - **Auto-switch:** a 12s `setTimeout` that restarts whenever the slide changes. It pauses while the mouse is over the hero or the ring is being dragged (team choice).
  - **Cursor tilt and scroll-out** write CSS variables (`--tilt-x`, `--tilt-y`, `--scroll-p`) straight onto the hero element, so moving or scrolling never re-renders React.
    - Tilt is at most ±4° up/down and ±3° sideways, eased over 0.7s.
    - Scroll progress runs from 0 to 1 over the first 70% of the hero's height. The wheel scales down to 45%, rises, and fades; the panel fades out faster and lifts.
    - Mouse only; turned off for reduced-motion users.
  - **Panel:** all six blocks share one grid cell and cross-fade with a slight rise. Inactive blocks are `aria-hidden` and `inert`, so their links can't be tabbed to. "Shop …" and "Browse all 6 categories" link to the New in catalogue for now.
  - **Tokens and icons:** added `--color-cat-*` for the six category colours to `index.css` (Smartphones reuses `--color-lavender`), and `PointerIcon` to `Icons.jsx`.
- **Key decisions:**
  - Team answers (Rule 3):
    - **Layout:** panel on the left, wheel centre-right, slides fading into and out of the panel.
    - **Photos:** used everywhere the slide data is shown.
    - **Colours:** one colour per category. Headphones is orange for the light, label, and arrow, though the text said yellow in one place. The Tablets arrow is pink, though the text said lavender.
    - **Auto-switch:** pauses on hover and while dragging; a drag snaps to the nearest slide.
  - Assumptions:
    - Neon green `#39ff14` for "doomsday green".
    - Dragging left moves to the next slide, so the wheel follows your hand.
    - The info texts are the team's, with small punctuation fixes, e.g. "notifications, on your wrist." and "Workstation…" capitalised.
    - The design targets laptop screens. Smaller screens get scaled-down sizes and a stacked panel, but were not designed in detail.
- **Files changed:** `src/components/HeroCarousel/*`, `src/assets/categories/*`, `src/components/Icons/Icons.jsx`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:**
  - On a 6-slide circle the front-side slides and back-side slides share the same left/right position, so they overlap a little (back ones higher and dimmer).
  - Headless screenshots can't show the hover tilt animation itself; the values were checked instead.
  - Checked locally in headless Chrome at 1440×900:
    - the default slide and the opposite slide hidden
    - dragging the ring 300px left switches to Laptops and the panel follows
    - tilt values at the top and bottom of the hero
    - the auto-switch after 12s
    - scroll-out progress
    - no console errors and no sideways scrolling
  - Not compared with the original yet.

### 57. Readable names on department photos
- **Date:** 2026-12-04
- **What was built:** A soft dark shade at the bottom of each department box, so the white category name stays readable now that the boxes show real photos (entry 56). Without it, "Laptops" disappeared into the white laptop photo.
- **How it was implemented:** a `.box::after` overlay in `DepartmentGrid.module.css`: a gradient from transparent to `rgb(0 0 0 / 0.55)` over the bottom 55% of the box. The `.name` sits above it (`z-index: 1`), and the overlay ignores clicks.
- **Key decisions:** a gradient instead of a solid label background keeps the photos visible and matches the overlay used on the hero wheel slides.
- **Files changed:** `src/components/DepartmentGrid/DepartmentGrid.module.css`, `IMPLEMENTATION.md`
- **Known gaps:** the Shop dropdown preview also shows the photos now; its label was not checked against every photo.

### 58. Merge: home hero wheel branch with the latest home page work
- **Date:** 2026-12-04
- **What was built:** Merged the teammate's `feat/home-hero-wheel` branch (entries 56 and 57: the rebuilt draggable 3D wheel hero and the readable department names) into `main`, together with the home page work from entries 50–55 (customer names, smaller and slower scrolling rows, the "why nexora" paragraph, and the grey-to-black reveal). It was the only remote branch not yet in `main`.
- **How it was implemented:**
  - Only `IMPLEMENTATION.md` conflicted, because both sides numbered new entries 50 and 51. The entries made here keep 50–55, and the teammate's two entries were renumbered to **56** and **57**. Their text is unchanged, apart from one reference, "(entry 50)", which now says 56. `src/index.css` and all the code files merged automatically.
  - The teammate's hero **replaces the carousel code** from the earlier entries (13, 14, 30, and 31). The 2.5D tilt and the first hero layout are therefore superseded by their wheel. The parts around the hero are unchanged: the starfield, the glowing ring below, the faint outlined "nexora", and the "View" cursor on the wheel cards.
  - The category photos in `src/assets/categories/` are now used by the department boxes and the hero through the shared `SLIDES` list. `pics/` (entry 49) still holds the originals.
  - No new packages. The production build passes.
- **Key decisions:** merged instead of rebasing, so shared history isn't rewritten (Rule 2). The team asked for everything to be merged, and no other remote branch is left unmerged.
- **Files changed:** `IMPLEMENTATION.md`
- **Known gaps:** the team should look over the home page once, since the hero changed underneath the sections that follow it.
- **Checked:** the production build passes. In a real headless Chrome at 1440px, the home page shows the new wheel hero with the starfield, the outlined "nexora", and the scrolling rows, and the "why nexora" reveal still turns grey to black on scroll. The pages `/offers`, `/pc-builder`, and `/new-in` all load.

### 59. Sign in, Create account, and the signed-in menu
- **Date:** 2026-12-04
- **What was built:**
  - A **Sign in page** at `/login` and a **Create account page** at `/create-account`, each linking to the other.
  - Once signed in, the **"Sign in" pill in the navbar is replaced by the user's name**.
  - Clicking the name opens a **white dropdown**: the **name**, the **email in smaller text** under it, then **Profile**, **Orders**, and **Wishlist**, each with an icon, and a **red Sign out** at the bottom.
- **Team answers (Rule 3):** the login is a **demo login that lives in the browser** (the project has no backend), and Sign in and Create account are **two separate pages**.
- **How it was implemented:**
  - **Accounts (`src/auth/AuthContext.jsx`):** a React context, `AuthProvider`, wrapped around the app in `main.jsx`, with `useAuth()` giving `user`, `signIn`, `createAccount`, and `signOut`. The signed-in user is kept in `localStorage` (`nexora-user`), so a page reload stays signed in. **Create account** also remembers the name for that email (`nexora-accounts`), so signing in later shows the same name. **Sign in accepts any email and password**: it shows the saved name if there is one, and otherwise makes a name from the email ("arjun.sharma@nexora.com" becomes "Arjun Sharma"). **Passwords are never stored or checked**, because there is no server to check them against. All `localStorage` access is wrapped, so private windows that block it don't crash the site.
  - **Pages (`src/pages/Auth/`):** `LoginPage` and `CreateAccountPage` share `AuthLayout` (a white card on the light grey page, with a title, a short line, the form, and a link to the other page) and `AuthField` (a label linked to its input). Sign in asks for an email and a password. Create account asks for a full name, an email, and a password of at least 6 characters, checked by the browser. The main button is brand lavender. Submitting signs in and goes back to the page the person came from (the navbar's Sign in link passes it along), or the home page. Visiting either page while signed in sends you home.
  - **Navbar:** `Navbar` reads `useAuth()`. Signed out, it shows the Sign in pill, now a router `Link` to `/login`. Signed in, it shows the new `UserMenu`: the same black (white on the home page's black navbar) pill with the name and a chevron. The name is cut with "…" past 160px. The dropdown opens on click and closes on an outside click or Escape, and the button has `aria-expanded`.
  - **Dropdown colours:** the dropdown is **always white**, even under the black home navbar, so it uses the fixed light colours (`--color-light-bg`, `--color-light-text`, `--color-light-muted`) instead of the `--color-nav-*` variables, which turn dark on the home page. Sign out uses a new `--color-danger` (`#d92d20`) for its red text and icon. The email is `--font-size-xs`, grey, and cut with "…" if long.
  - **Icons:** `ProfileIcon`, `OrdersIcon`, and `SignOutIcon` were added to `Icons.jsx`. Wishlist reuses the heart.
  - **Phones:** the hamburger panel shows the same details when signed in (name, smaller email, Profile, Orders, the existing Wishlist row, and a red Sign out), and the Sign in row when not.
  - **Footer:** its "Sign in" and "Create account" links now go to these two pages.
  - **Navbar fix found while testing:** on a short page like Sign in, the footer is already in view at the top, so the "slide away at the footer" rule (entry 11) hid the navbar completely. The navbar now only slides away **after the page has been scrolled**, using a new `useScrolled` hook. Scrolling down to the footer still hides it, and scrolling back to the top shows it again.
- **Key decisions / assumptions:**
  - Profile, Orders, and Wishlist link to `#` placeholders, because those pages don't exist yet. Sign out stays on the current page.
  - "The name of the user" is the full name as typed, not just the first name.
  - There is no "Forgot password" yet, and no error for a wrong password, because passwords are not checked in a demo login.
- **Files changed:** `src/auth/AuthContext.jsx`, `src/pages/Auth/*`, `src/components/Navbar/UserMenu.jsx`, `src/components/Navbar/Navbar.jsx`, `src/components/Navbar/Navbar.module.css`, `src/hooks/useScrolled.js`, `src/components/Icons/Icons.jsx`, `src/components/Footer/footerData.js`, `src/App.jsx`, `src/main.jsx`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** this is a demo, not real security: anyone can "sign in" as anyone, and the data only exists in this browser. Real accounts would need a backend. The team should compare the dropdown and the pages with the original.
- **Checked in a real headless Chrome at 1440px:** Sign in opens `/login`; the link to Create account works; creating "Rahul Varma" signs in and shows the name in the navbar; the name survives a reload; the dropdown is white (`rgb(255,255,255)`) with the name at 15px, the email at 11px, four icons, the items Profile, Orders, Wishlist, and Sign out in red (`rgb(217,45,32)`); the dropdown works on both the black home navbar and a white-navbar page; `/login` redirects home when signed in; Sign out clears the session; signing in with an unknown email shows "Arjun Sharma"; a saved name ("Priya Metha") comes back on a later sign in; a 3-character password is blocked on Create account; the navbar is visible at the top of `/login`, hides when scrolling to the footer, and returns at the top; and there is no sideways overflow. Screenshots of both pages and the dropdown look as intended. Phone width was not checked.

### 60. "Forgot password?" popup
- **Date:** 2026-12-04
- **What was built:** A **"Forgot password?"** link on the Sign in page, under the password field. Clicking it opens a **popup** that asks for an **email id**, with a **Send code** button. After the button is clicked it reads **"Code sent"** (green, with a tick), with a line under it, "We sent a code to <email>.", and then the **popup goes down**: it slides down and fades out, along with the dark area behind it, and closes.
- **How it was implemented:**
  - **Component:** new `ForgotPasswordDialog`, opened from `LoginPage`. It asks for one email (`type="email"`, required), so an empty or badly formed email is blocked by the browser and nothing is "sent". If an email was already typed in the sign-in form, it is filled in the popup.
  - **Flow:** clicking **Send code** switches the button to "Code sent" (disabled, green via the existing `--color-success` token, with the check icon) and locks the email field. After **1.6 seconds** the popup starts to **slide down 160px while fading** (350ms), and then it closes. The popup is rebuilt fresh each time it opens, so it never remembers a previous "sent" state.
  - **It is a normal fixed overlay, not the browser's built-in `<dialog>`.** A built-in dialog sits in the browser's top layer, above everything, including the custom bubble cursor (entry 12), so the cursor would disappear while the popup is open. The overlay uses `z-index: 500`, above the navbar (100) and below the cursor (9999).
  - **Closing and keyboard:** besides the automatic close, the popup closes with the **X button**, the **Escape** key, or a **click on the dark area** around it, always with the same slide-down. Focus moves to the email field when it opens, **Tab stays inside the popup**, and focus goes back to the "Forgot password?" button afterwards. It is marked `role="dialog"` and `aria-modal`, and the "Code sent" line is read out by screen readers (`aria-live`). With "reduce motion" on, the animations are skipped and it closes straight away.
  - **A bug found while testing:** the first version of the slide-down never played, and the popup just vanished. `--transition-slide` is `300ms ease`, a duration *and* an easing, so writing `ease-in` after it made the `animation` line invalid and the browser dropped it. The closing animations now use an explicit `350ms ease-in`, with a comment that the number must match `SLIDE_MS` in the component.
- **Key decisions / assumptions:**
  - "After clicking code sent and should go down" was read as: the button changes to "Code sent", and then the popup goes down (slides away) by itself. If the team meant something else by "go down", tell us.
  - **Demo only.** There is no server, so **no email is really sent** and no code is generated or checked. The popup only shows the confirmation. A real reset would need a backend, and a second step for typing the code and a new password.
- **Files changed:** `src/pages/Auth/ForgotPasswordDialog.jsx`, `src/pages/Auth/LoginPage.jsx`, `src/pages/Auth/Auth.module.css`, `IMPLEMENTATION.md`
- **Known gaps:** no screen for entering the code. The team should compare the popup's size, colours, and timing with the original.
- **Checked in a real headless Chrome at 1440px:** the popup is not there before the click; clicking "Forgot password?" opens it with the email field focused; Send code with an empty email does nothing; with an email the button becomes "Code sent" (disabled) with the confirmation line; the popup then stays for about 1.6s and slides down (sampled every ~45ms: it moved from 0 to 135px while fading from 1 to 0.15) and disappears; Escape, the X button, and clicking outside each close it; an email typed in the sign-in form is filled in; focus returns to the "Forgot password?" button; reopening starts fresh; and there is no sideways overflow. Screenshots of the open and "Code sent" states look as intended. Phone width was not checked.

### 61. Shopping cart and the checkout steps
- **Date:** 2026-12-04
- **What was built:**
  - A **cart page** at `/cart`, laid out like the team's sketch: **rounded boxes on the left, one per added item**, and the **tall order summary box on the right**, with a **promo code** field and a **Proceed to checkout** button.
  - A **checkout page** at `/checkout`, opened by Proceed to checkout, with **four numbered circles joined by lines across the top** (the second sketch), the step's form on the left, and the order summary on the right.
  - **Step 1, Customer details:** full name, email address, and phone number, with the button **"Next: Shipping address"**.
  - **Step 2, Shipping address:** address, city, state, and PIN code, with the button **"Next: Delivery method"** (plus a Back button).
  - **Step 3, Delivery method:** a choice between standard and express delivery, with a **"Next"** button and a Back button.
  - **Step 4:** a placeholder. The team said its description comes in the next prompt, so it has a numbered circle (labelled "Step 4"), the text "This step is coming next.", and a Back button.
- **Team answers (Rule 3):** step 4 will be described in the next prompt, and the **Add buttons really add items, with an empty cart at first**.
- **How it was implemented:**
  - **The cart (`src/cart/CartContext.jsx`):** a React context, `CartProvider`, around the app, with `useCart()` giving `items`, `count`, `promoCode`, `addItem`, `setQuantity`, `removeItem`, `clearCart`, `applyPromo`, and `removePromo`. It is kept in `localStorage` (`nexora-cart`), so it survives a reload. Adding the same product again adds one more of it. Quantity is 1 to 10. The browser-storage helpers moved to a shared `src/utils/storage.js`, and the login (`AuthContext`) now uses them too.
  - **Adding items:** the **New in "+ Add" buttons** now really add the product (the button shows the spinner, then "Added"; it shows "Added" whenever the product is in the cart, and goes back to "+ Add" if it's removed). The **PC Builder's "Add PC to Cart"** adds the whole build as one item, "Custom PC build", with its parts listed under the name. (The PC Builder still can't complete a build, because only processors exist, so this isn't reachable yet.) The **cart icon in the navbar** goes to `/cart` and shows a lavender count badge. The footer's "Cart" link goes there too.
  - **Cart page:** each item box has the category photo (the same ones as the home page) or a gradient for a PC build, the brand in lavender, the name, the price each, a **− / + quantity control**, the line total, and a **Remove** button. An empty cart shows "Your cart is empty" with a "Browse new arrivals" link to `/new-in`. On narrow screens the summary goes under the items.
  - **Order summary (`src/components/OrderSummary`):** shared by the cart and checkout. It shows the subtotal (with the item count), the discount, the delivery, and the total. On checkout it also lists the items. It stays in view while you scroll on desktop.
  - **Promo codes (`src/cart/pricing.js`):** the two codes are the ones on the Offers page, and the code names are read from the Offers data, so they cannot drift apart. **NEXORA10** gives 10% off, with a minimum order of ₹5,000. **FLAT2000** gives ₹2,000 off, with a minimum order of ₹50,000. One code applies at a time. An unknown code shows "That promo code is not valid.", and a code whose minimum isn't reached shows "Add ₹X more to use CODE." If items are removed so that an applied code's minimum is no longer reached, the discount drops away and the same message shows.
  - **Delivery (step 3):** **standard** is free (3 to 5 business days). **Express** costs ₹199 (ships within 24 hours, arrives in 1 to 2 days) and is **free over ₹5,000**, as in the "Free express delivery over ₹5,000" line on the home page. The delivery line of the order summary changes as you choose.
  - **Checkout steps:** `CheckoutPage` keeps the current step and the answers, and the forms use the same field style as the sign-in pages. The browser checks the formats: a valid email, a **10-digit phone number**, and a **6-digit PIN code**. If someone is signed in, the name and email are filled in. Going to the next step scrolls to the top and moves focus to the step heading, for screen readers. A finished step's circle is a button that goes back to it, with the answers kept. Opening `/checkout` with an empty cart goes to `/cart`.
  - **The four circles (`Stepper`):** the current step is outlined in lavender with a soft ring, finished steps are solid lavender with a tick, and later steps are grey. The line after a finished step is lavender. On narrow screens only the current step shows its name under the circle.
- **Key decisions / assumptions:**
  - The sketch shows 3 item boxes, which were read as "one box per item in the cart". The cart starts empty, as chosen.
  - **Step 3's button was not named** by the team, so it says **"Next"**, and step 4's circle is labelled "Step 4" until it is described.
  - The address form asks for address, city, state, and PIN code (the team only said "address"). A **Back** button was added on steps 2 and 3, which the team didn't mention.
  - **Nothing is sent anywhere.** There is no order or payment yet: the answers only live while the checkout page is open.
  - The summary's delivery line shows "Free" on the cart page, because delivery is chosen at checkout.
- **Files changed:** `src/cart/*`, `src/components/OrderSummary/*`, `src/pages/Cart/*`, `src/pages/Checkout/*`, `src/utils/storage.js`, `src/auth/AuthContext.jsx`, `src/components/NewIn/AddButton.jsx`, `src/components/NewIn/ProductTile.jsx`, `src/pages/PcBuilder/PcBuilderPage.jsx`, `src/components/Navbar/Navbar.jsx`, `src/components/Navbar/Navbar.module.css`, `src/components/Footer/footerData.js`, `src/components/Icons/Icons.jsx`, `src/App.jsx`, `src/main.jsx`, `IMPLEMENTATION.md`
- **Known gaps:** step 4, and what happens to the order after it. The team should compare the cart boxes, the circles, and the forms with the original.
- **Checked in a real headless Chrome at 1440px:** an empty cart shows its message and `/checkout` redirects to `/cart`; adding two products on New in turns their buttons to "Added" and the cart icon shows 2; the cart lists both, and + on the first item makes the quantity 2 and the subtotal ₹99,898; an invalid code is rejected, NEXORA10 gives −₹9,990 (total ₹89,908), FLAT2000 gives −₹2,000, and removing the iPhone drops FLAT2000's discount and shows "Add ₹30,002 more to use FLAT2000."; Proceed to checkout opens `/checkout` with circle 1 current; a 3-digit phone number and a 5-digit PIN code are both blocked; the steps advance 1, 2, 3, and 4 with the right headings and finished-step counts; choosing express updates the summary; Back and clicking a finished circle keep the answers; the pricing rules give express ₹199 under ₹5,000 and free from ₹5,000, NEXORA10 zero under ₹5,000, and FLAT2000 zero under ₹50,000; the cart survives a reload; a signed-in person's name and email are filled in; removing everything shows the empty cart and puts the New in buttons back to "+ Add"; and there is no sideways overflow. Screenshots of the cart and the checkout steps look as intended. Phone width was not checked.

### 62. Lavender letter circle in the signed-in pill
- **Date:** 2026-12-04
- **What was built:** In the navbar's signed-in pill (entry 59), a **circle in lavender with the first letter of the name** now sits **before the name**. For "Darain Brit" it shows a white "D" in a lavender circle, then "Darain Brit" and the chevron.
- **How it was implemented:**
  - `UserMenu.jsx` renders a new `<span>` before the name, holding the first letter of the name in capitals (`name.trim().charAt(0).toUpperCase()`), so a name typed in lowercase, or with a leading space, still gives a capital. It is `aria-hidden`, because the name itself is right next to it.
  - In `Navbar.module.css`, `.userAvatar` is a 26px circle (`border-radius: 50%`) in `--color-lavender` with a bold white letter in `--font-size-xs`. The pill's padding was reduced on the left (`4px 16px 4px 4px`), so the circle sits snugly in the rounded end, and the pill stays 36px tall.
  - The circle uses the brand lavender on both versions of the pill: the white pill on the black home navbar, and the black pill on the other pages.
- **Key decisions:** only the navbar pill was changed, as shown in the team's picture. The dropdown (name and email) and the hamburger panel were left as they were.
- **Files changed:** `src/components/Navbar/UserMenu.jsx`, `src/components/Navbar/Navbar.module.css`, `IMPLEMENTATION.md`
- **Known gaps:** the team should compare the circle's size with the original.
- **Checked in a real headless Chrome at 1440px:** after creating the account "Darain Brit", the circle has the letter "D", is `rgb(90,112,240)` (lavender `#5a70f0`) with a white letter, is 26×26 and round, and the pill is 36px tall, on both the home page (white pill) and `/offers` (black pill); a name typed as "  rahul varma" gives "R"; and there is no sideways overflow. Crops of both pills look as intended.

### 63. Real partner brands that link to the shop
- **Date:** 2026-12-04
- **What was built:** The "Authorized partner" band (entry 44) now lists the team's real brands, **Sony, Samsung, Bose, Dell, and OnePlus**, and **each brand is a link to the shop**. This replaces the made-up placeholder brands.
- **How it was implemented:**
  - **Brands:** `brandData.js` now has the five names. The team typed "one plus", which is written "OnePlus", the same as in the catalogue. The shop is the **New in catalogue** (`/new-in`), the only shop page there is, set once as `SHOP_PATH`.
  - **Links:** each brand is a router `Link` with the label "Shop Sony" (and so on) for screen readers. The outlined letters turn **lavender** on hover and on keyboard focus. The mouse cursor also grows over them, as over any link.
  - **Easy to click:** the scrolling row **pauses while the mouse is over it, or while a brand has keyboard focus**, because a moving name is hard to click. It runs again when the mouse leaves.
  - **Wide screens:** with only five brands, one run of names is about 2,200px wide, which is shorter than a very wide screen, and a gap would show. The track now holds **four runs** instead of two and slides by half its width, so half of the track is always wider than the screen (checked at 1440px and 2560px). The runs after the first are hidden from screen readers and their links are not tab stops, so keyboard users meet each brand once.
  - **Speed:** one loop takes 70s (the track is longer than before, so the pace is about 70 pixels a second).
- **Key decisions / assumptions:**
  - "Go to the shop" was read as going to the shop page, not to a page filtered to that brand. At the moment the catalogue only has **Apple, OnePlus, and Samsung** products, and its brand filter list has no Sony, so a brand filter would show "No products match" for Sony, Bose, and Dell. A filtered link (`/new-in?brand=Samsung`) can be added once those products exist.
  - The real company names are text only, with no logos, as the team listed them.
- **Files changed:** `src/components/BrandMarquee/BrandMarquee.jsx`, `src/components/BrandMarquee/BrandMarquee.module.css`, `src/components/BrandMarquee/brandData.js`, `IMPLEMENTATION.md`
- **Known gaps:** the team should compare the pace and the hover colour with the original.
- **Checked in a real headless Chrome:** the band has the five links ("Shop Sony", "Shop Samsung", "Shop Bose", "Shop Dell", "Shop OnePlus"), all to `/new-in`, and the repeated runs are not tab stops. At 1440px and at 2560px, half of the track is 4,376px, wider than the screen. The animation runs, pauses with the mouse over the row, and runs again when the mouse leaves. Clicking "Shop Bose" opened the "Explore Catalogue" page. Phone width was not checked.

### 64. Smaller departments title and numbered department boxes
- **Date:** 2026-12-04
- **What was built:** Two changes to "The departments" on the home page:
  - the title **"Six aisles. Nothing filler." is smaller** (52px at 1440px wide, instead of 88px),
  - each of the six department boxes shows its **number, 1 to 6, above its name**, in the order of the boxes: **1** Smartphones, **2** Laptops, **3** Headphones, **4** Smartwatches, **5** Tablets, **6** Accessories.
- **How it was implemented:**
  - **Title size:** `--departments-title-size` in `src/index.css` went from `clamp(2.5rem, 6vw, 5.5rem)` to `clamp(1.75rem, 3.6vw, 3.25rem)`. The paragraph beside it is unchanged.
  - **Numbers:** `DepartmentGrid` numbers the boxes from the position in the `SHOP_CATEGORIES` list (the same order as the Shop menu), so the numbers always match the order of the boxes. The number and the name now sit together in a small column (`.text`), with the number above the name. The number is `--font-size-md`, semi-bold, and slightly see-through, and it is a bit bigger (`--font-size-lg`) in the large Smartphones box. The number is `aria-hidden`, because the order is already clear from the list. The dark shade at the bottom of each box keeps it readable on the photos.
- **Key decisions:** the numbers are written as plain digits ("1"), as the team typed them, not as "01". If the team wants "01", it's a one-line change.
- **Files changed:** `src/components/DepartmentGrid/DepartmentGrid.jsx`, `src/components/DepartmentGrid/DepartmentGrid.module.css`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** the team should compare the new title size and the number style with the original.
- **Checked in a real headless Chrome at 1440px:** the title measures 51.84px; the six boxes show 1 to 6 with the right names, and each number sits above its name; and there is no sideways overflow. A screenshot looks as intended. Phone width was not checked.

### 65. Home hero: category bar, scroll cue, bigger upright slides, sharper photos, white navbar on hover
- **Date:** 2026-12-04
- **What was built:**
  - **Category bar** along the bottom of the hero: "01 Smartphones" to "06 Accessories". Each item has a thin line on top. Items are grey by default; the slide the wheel is showing gets a line in its category colour and a bold white number and name. Clicking an item turns the wheel to that slide.
  - **"SCROLL" cue** at the right end of the bar: a thin line track with a white thumb that slides down it every few seconds.
  - **Clicking a wheel slide opens the shop with that category filtered**, e.g. the Laptops slide opens `/new-in?category=Laptops` with Laptops already selected and applied. The panel's "Shop …" button goes to the same place.
  - **Bigger slides that stand upright** instead of leaning back with the tilted ring.
  - **Sharper photos:** six free Unsplash photos at 1200px wide replace the small category photos (the old ones were as small as 219px). They show on the wheel, in the Shop dropdown, and in the department boxes.
  - **Home navbar turns white on hover:** it goes from black to the white navbar used on the other pages while the mouse is over it, and back to black when the mouse leaves.
- **How it was implemented:**
  - **Category bar:** new `HeroCategoryNav` component: a `<nav>` with an ordered list of buttons. The active one has `aria-current="true"`. Its colour comes from the slide's `--slide-color`, and the line is a 2px `border-top` in a six-column grid. It sits in a new `.bottomBar` at the bottom of the hero and fades out on scroll with the panel. On phones the row scrolls sideways inside itself, so the page never does.
  - **Scroll cue:** new `ScrollCue` component: a 2px × 40px track holding a white thumb. A CSS keyframe slides the thumb down in the first 45% of a 3.2s loop, and it waits for the rest. Turned off for reduced-motion users.
  - **Slide links:** slides are now router `<Link>`s to `shopHref(slide)`, a new helper in `carouselData.js`. They're kept out of the tab order, because the panel's "Shop …" link reaches the same page by keyboard. `NewInPage` reads `?category=` with `useSearchParams`; if it's a real category, both the ticked and the applied filters start with it. An effect re-applies it if the link changes while you're already on the page.
  - **Upright slides:** each slide's transform ends with `rotateX(var(--ring-tilt))`, which cancels the wheel's 11° tip on the slide only, so the ring still looks like a tilted ellipse.
  - **Sizes and layout:**
    - Slides went from 260×370 to 320×450 px and the circle from 380 to 440 px.
    - The ring is wider (2.64 × the circle radius), so its front edge sits in front of the big front slide and stays easy to grab. In testing, the bigger slide had covered the front of the ring.
    - The wheel moved up and slightly left (centre at 57% / 31%) to make room for the bar.
    - The two back slides are dimmer (22%), so they read as behind the side slides.
  - **Photos:** the files in `src/assets/categories/` were replaced with the downloaded photos (all `.jpg`; `laptops.webp` became `laptops.jpg`). `pics/` is untouched. All are free under the Unsplash License, and no attribution is required. Credits:
    - Smartphones: hand holding a black iPhone, by Thai Nguyen (unsplash.com/photos/nIcfX8g7VGA)
    - Laptops: MacBook Pro on black, by AltumCode (fLEwqKoIQDo)
    - Headphones: red Sony headphones on dark, by Mustafi Numann (KeI2g1r_R3s)
    - Smartwatches: smartwatch with app display, by Simon Daoudi (2wFoa040m8g)
    - Tablets: black iPad, by Roberto Nickson (hLgYtX0rPgw)
    - Accessories: wireless earbuds and case on dark, by atelierbyvineeth (rN1hLIGV4gE)
  - **Navbar hover:** the light navbar colours now have their own tokens (`--color-nav-light-*` in `index.css`); the default `--color-nav-*` values point to them. On the home page, `.headerDark:hover` switches the bar's variables back to the light set, so the bar, links, search, dropdown, and logo all flip together. The Sign in button's white-on-black override now only applies while the bar isn't hovered. Background, text, and border colours fade over 300ms.
- **Key decisions:**
  - Team answers (Rule 3):
    - **Photos:** I found free-licence photos, showed the team each file and its source, and downloaded them only after approval.
    - **Shop page:** the slides go to the New in catalogue with the category filter applied, since there's no separate Shop page yet.
  - Assumptions:
    - "More slight rather than at an incline" was read as "straight": the slides stand upright facing you while the ring stays tilted.
    - Clicking an item in the category bar turns the wheel; it doesn't leave the page.
    - The scroll cue sits at the right end of the bottom bar, with a vertical track.
    - The navbar turns white on hover only, not when it gets keyboard focus.
- **Files changed:**
  - `src/components/HeroCarousel/HeroCategoryNav.jsx` (new) and `ScrollCue.jsx` (new)
  - `CarouselWheel.jsx`, `HeroCarousel.jsx`, `HeroPanel.jsx`, `carouselData.js` and `HeroCarousel.module.css`, all in `src/components/HeroCarousel/`
  - `src/assets/categories/*`
  - `src/pages/NewIn/NewInPage.jsx`
  - `src/components/Navbar/Navbar.module.css`
  - `src/index.css`
  - `IMPLEMENTATION.md`
- **Known gaps:**
  - The New in catalogue only has smartphone products so far, so filtered links for some categories show only one item or "No products match your filters".
  - The two back slides still partly overlap each other, though they're dimmed.
  - Checked in headless Chrome at 1440×900:
    - the bar highlight and clicking "03" turning the wheel
    - the scroll-thumb animation
    - the white navbar and black Sign in button on hover
    - a slide click opening `/new-in?category=Headphones` with Headphones applied
    - dragging the ring 300px switching to the next slide
    - the 12s auto-switch and scroll-out
    - no console errors and no sideways scrolling
  - Not compared with the original yet.

### 66. Merge: home hero bar branch with the cart, login, and brand work
- **Date:** 2026-12-04
- **What was built:** Merged the teammate's `feat/home-hero-bar` branch (entry 65: the hero's category bar, scroll cue, upright slides, sharper photos, and white navbar on hover) into `main`, together with the work from entries 59–64 (sign in and the signed-in menu, the forgot password popup, the cart and checkout, the lavender letter circle, the brand links, and the numbered department boxes). It was the only remote branch not yet in `main`.
- **How it was implemented:** only `IMPLEMENTATION.md` conflicted, because both sides numbered new entries 59 onward. The entries made here keep 59–64, and the teammate's entry was renumbered to **65**, with its text unchanged. `src/index.css` and `Navbar.module.css` merged automatically (the teammate's navbar change sits next to the cart badge and signed-in menu styles). No new packages. The production build passes.
- **Key decisions:** merged instead of rebasing, so shared history isn't rewritten (Rule 2).
- **Files changed:** `IMPLEMENTATION.md`
- **Known gaps:** none known. The "white navbar on hover" from the teammate and the signed-in pill (a black pill on the white navbar) should be looked at together.

### 67. Checkout step 4: the "Simulated Payment" box
- **Date:** 2026-12-04
- **What was built:** Step 4 of the checkout, laid out from the team's description. The fourth circle is now labelled **Payment**, and its box is titled **"Simulated Payment"** with a **folder icon** before the title. Inside the box, from top to bottom:
  - **Three white rounded boxes in a row, all the same width:** **UPI/QR**, **Credit/Debit**, and **Cash on Delivery**. One is chosen at a time (UPI/QR to start), outlined in lavender.
  - A **grey rounded box** headed **"Virtual Payment Address (VPA)"**, with a **white rectangle** under it holding **nexora.customer@okhdfcbank**, and under that the line **"Simulated transaction: Instant confirmation will be issued"**.
  - A **white box** with the figures, label on the left and value on the right: **Subtotal**, **Quantity**, **Savings** (in green), **Shipping**, and **Tax (GST 18%)**. Under a line across the box: **Total Payable**, in bold and a little bigger (22px against 15px for the rows). Then **"Expected delivery: 7th Dec 2026"**, and a **light green box** saying **"Secure sandbox payment"**.
  - At the bottom, **Back** with a backward arrow at the far left, and **"Confirm and place order"** with a black-and-white tick (a white circle with a black tick) at the far right.
- **How it was implemented:**
  - **New files:** `PaymentStep.jsx` (the whole inside of the box), `paymentData.js` (the three methods, the VPA, and the delivery date text), and `OrderPlaced.jsx`. `CheckoutPage` shows `PaymentStep` at step 4 with a `FolderIcon` title row. Two icons were added to `Icons.jsx`: `FolderIcon` and `ArrowLeftIcon`. The payment method the person picked is kept by the checkout page, so it stays chosen after going Back and forward again.
  - **The figures** come from the same `getPricing` as the order summary on the right, so the two always agree. **Subtotal** is the price total of the cart, **Quantity** is the number of items, **Savings** is the promo-code discount, and **Shipping** is the delivery fee from step 3 (Free or ₹199). Checked with a cart of 3 items and the code NEXORA10: ₹99,898, 3 items, −₹9,990, Free, and a total of ₹89,908, the same as the summary box.
  - **GST:** the prices on the site are taken to **include** 18% GST, so the Tax line shows the part of the price that is GST (`price × 18 ÷ 118`, here ₹13,715 "included"), and it is **not added on top**. That keeps Total Payable equal to the total in the order summary. `pricing.js` gained `GST_RATE`, `includedGst`, and a `gst` figure in `getPricing`.
  - **Layout:** the three methods are a 3-column grid (214px each at 1440px, all on one line); the Back and Confirm buttons sit at the two ends of one flex row, 49px from the edges of the box. On phones the methods stack and the buttons stack, with Confirm on top.
- **Key decisions / assumptions:**
  - **Quantity and Savings were read as two separate rows** ("Subtotal, Quantity [and] Savings"), which also covers the other reading.
  - **"Confirm and place order" places a simulated order**, which the team did not describe. It shows an **"Order placed"** screen (the first name, an order number like NX-935057, the total, the payment method, the expected delivery date, and a "Continue shopping" link to the shop) and **empties the cart**. Nothing is sent or charged. This is easy to change when the team describes what should happen next.
  - The **VPA box and the "Simulated transaction" line show for every payment method**, as in the description, even for Credit/Debit and Cash on Delivery.
  - **"Expected delivery: 7th Dec 2026" is fixed text**, as written, and does not change with the delivery method. The team typed "conformation" and "address", which are shown as "confirmation" and "Address".
  - The summary box on the right stays on this step, as on the other steps.
- **Files changed:** `src/pages/Checkout/PaymentStep.jsx`, `src/pages/Checkout/paymentData.js`, `src/pages/Checkout/OrderPlaced.jsx`, `src/pages/Checkout/CheckoutPage.jsx`, `src/pages/Checkout/Stepper.jsx`, `src/pages/Checkout/Checkout.module.css`, `src/cart/pricing.js`, `src/components/Icons/Icons.jsx`, `IMPLEMENTATION.md`
- **Known gaps:** what "Confirm and place order" should really do, and whether the VPA should show only for UPI/QR. The team should compare the box with the original.
- **Checked in a real headless Chrome at 1440px, with a cart of 3 items and NEXORA10:** the title is "Simulated Payment" with a folder icon before it; the three methods are 214px wide each and on one line, with UPI/QR chosen, and choosing Credit/Debit moves the choice; the VPA box is grey with a white address field and the simulation line; the five rows read ₹99,898, 3 items, −₹9,990 (green, `rgb(31,157,85)`), Free, and ₹13,715 included; Total Payable is ₹89,908 and matches the summary on the right; the delivery line and the light green box are there; Back is at the left with an arrow and Confirm at the right with a white circle holding a black tick; Back returns to the delivery step and forward comes back to this one; Confirm shows "Order placed" and empties the cart, with no redirect; Continue shopping opens the shop; and `/checkout` with an empty cart goes to `/cart`. The step-4 screenshot looks as described. Phone width was not checked.

### 68. Spotlight: smaller title beside the images, fading away on scroll
- **Date:** 2026-12-04
- **What was built:** In the Spotlight section, **"Built to be held" is now smaller and sits side by side with the images**: it is in the left half of the rounded panel, with the first two product cards beside it on the right (this is the empty left half of the team's first sketch in entry 41). **As you scroll, the title disappears**: it fades out and slides away to the left together with the row, while the cards roll past. This replaces the large headline above the panel from entry 40.
- **How it was implemented:**
  - **Smaller title:** `--spotlight-title-size` in `src/index.css` went from `clamp(3rem, 9vw, 8.5rem)` to `clamp(1.75rem, 3.6vw, 3.25rem)`, which is 52px at 1440px wide instead of 136px (the same size as the "Six aisles" title).
  - **Beside the images:** `Spotlight` now only holds the "— Spotlight" label above the panel, and passes the title to `SpotlightShowcase`. Inside the panel, the sliding row (`.track`) is now a flex row with the title block first (`.intro`, `--spotlight-intro-width`, `clamp(300px, 44vw, 640px)` wide, with the title centred up and down) and the list of cards after it. This replaces the 48% empty left padding of entry 41. At 1440px the title is at 37–379px of the panel and the first two cards are at 675–1006px and 1022–1353px, so they are side by side and never overlap.
  - **Disappearing on scroll:** the title is part of the row, so it slides left with the cards. In addition, `SpotlightShowcase` fades it as the row starts to move: its opacity is `1 − shift ÷ (title width × 0.6)`, so it is fully gone after about 400px of scrolling, before it has left the panel (opacity 1 at the start, then 0.69, 0.21, and 0 at 120px, 300px, and 420px of scrolling). Like the sliding, the fade is written straight to the DOM on scroll, with no React re-renders, and it reverses when you scroll back up.
  - **Phones (≤768px):** the title block is `min(78vw, 300px)` wide at the start of the row, with the cards after it.
- **Key decisions / assumptions:**
  - "Side to side" was read as the title and the images side by side in the same panel, with the title on the left. The label "— Spotlight" stays above the panel, because only the title was meant to disappear.
  - The size and the fade distance weren't specified: the title is the same size as the departments title, and it fades over 60% of its own width of scrolling. Both are single values to change.
- **Files changed:** `src/components/Spotlight/Spotlight.jsx`, `src/components/Spotlight/Spotlight.module.css`, `src/components/Spotlight/SpotlightShowcase.jsx`, `src/components/Spotlight/SpotlightShowcase.module.css`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** the team should compare the title size and the fade with the original.
- **Checked in a real headless Chrome at 1440px:** the title measures 51.84px and reads "Built to be held"; at the start it is in the left half and the first two cards are side by side on the right with no overlap; at 120, 300, and 420px of scrolling its opacity is 0.69, 0.21, and 0 while it slides left; the row still moves the full 1,406px, so the last cards still reach the panel; and there is no sideways overflow. Screenshots of the start and the fading state look as intended. Phone width was not checked.

### 69. Launch special as a rounded box in the middle, with a "— nexora launch special" label
- **Date:** 2026-12-04
- **What was built:** The launch special (entry 42) changed in two ways:
  - its label is now **"— nexora launch special"**, written as the team typed it (lowercase, with a short dash in front), in the same style as the other section labels but in white, because it sits on lavender,
  - the lavender area is **a box in the middle of the page, with rounded edges**, instead of a strip across the full width. The box is on a white band, between the black Spotlight section and the four columns.
- **How it was implemented:**
  - **Box:** `LaunchBanner` now has a white band (`.band`) with the lavender box (`.box`) inside it. The box is as wide as the page content (1361px at 1440px wide), with equal 32px gaps on both sides, **28px rounded corners** (`--radius-xl`), and more padding than before. The text inside is the same as before: the headline "Get 10% off on your first order", the code NEXORA10 with the minimum order, and the "See all offers" button. They still come from the Offers data. On phones the box's content stacks.
  - **Label:** `SectionLabel` (entry 36b) got a `tone` option: the default is lavender, and `tone="white"` makes the label and its dash white. The banner uses it with the text "nexora launch special". This replaces the plain "Nexora launch special" line from entry 42.
  - **Spacing:** the band only has padding above the box. The four columns below keep their own spacing.
- **Key decisions / assumptions:**
  - "A middle box" was read as a box in the centre of the page, inside the normal page width, not a narrower box with big gaps on both sides. If it should be narrower, change the `max-width` of `.box`.
  - The white band behind the box was needed, because the banner now sits between a black section above and a white one below.
- **Files changed:** `src/components/LaunchBanner/LaunchBanner.jsx`, `src/components/LaunchBanner/LaunchBanner.module.css`, `src/components/SectionLabel/SectionLabel.jsx`, `src/components/SectionLabel/SectionLabel.module.css`, `IMPLEMENTATION.md`
- **Known gaps:** the team should compare the box width and padding with the original.
- **Checked in a real headless Chrome at 1440px:** the label reads "nexora launch special", is white (`rgb(255,255,255)`), and has a dash; the box is 1361px wide with 32px on each side (so it is centred and not full width), has a 28px radius, is lavender (`rgb(90,112,240)`) on a white band, and shows the headline and code; and there is no sideways overflow. A screenshot looks as intended. Phone width was not checked.

### 70. The four columns under the launch box: the team's titles, with small paragraphs
- **Date:** 2026-12-04
- **What was built:** The four columns directly under the launch special box (entry 43) now have the team's titles, each with a small paragraph of about two lines under it. This replaces the sample titles (Free delivery, Genuine products, Secure payments, Real support):
  1. **Sealed & genuine**: "Factory-sealed boxes with the full manufacturer warranty and a serial number you can check."
  2. **Express by default**: "Orders ship within 24 hours, and express delivery is free over ₹5,000."
  3. **7 day replacement**: "Not what you expected? Swap it within 7 days of delivery, with no fuss."
  4. **Humans on call**: "Talk to a real person from 9am to 9pm, every day of the week."
- **How it was implemented:**
  - **Text:** `serviceColumnsData.js` has the four titles and paragraphs. The titles are written as the team typed them, with "&" in the first and capital first letters ("humans on call" is shown as "Humans on call").
  - **Small paragraphs:** the paragraph style in `ServiceColumns.module.css` went from `--font-size-md` (15px) to `--font-size-sm` (13px), grey, under the bold 22px title. The sample paragraphs were written to fit about two lines in a column.
  - The lines between the columns, the column heights, and the tablet and phone layouts are unchanged.
- **Key decisions / assumptions:**
  - **The paragraphs are samples**: the team gave only the four titles. They agree with what the team told us before (sealed boxes with the manufacturer warranty, shipping within 24 hours, free express over ₹5,000, 7-day replacement, and phone support from 9am to 9pm). The team should replace them with the real wording.
  - "Below the nexora launch special" was read as the strip that is already there, under the launch box, now with the new text.
- **Files changed:** `src/components/ServiceColumns/serviceColumnsData.js`, `src/components/ServiceColumns/ServiceColumns.module.css`, `IMPLEMENTATION.md`
- **Known gaps:** the real paragraph wording. The team should compare the text sizes with the original.
- **Checked in a real headless Chrome:** at 1440px wide, the four titles are 22px, each paragraph is 13px and sits under its title, and each comes to exactly 2 lines. At 900px wide (two columns), three come to 2 lines and the last to 1 line, with no overflow at either width. A screenshot looks as intended. Phone width was not checked.

### 71. Solid black brand names in the "Authorized partner" band
- **Date:** 2026-12-04
- **What was built:** The brand names in the "Authorized partner" band (entries 44 and 63) are now **solid black** instead of outlined letters (transparent inside, with a thin outline). They are still big and bold, still scroll from right to left, still have a lavender dot between them, still link to the shop, and still turn lavender on hover.
- **How it was implemented:** in `BrandMarquee.module.css`, `.brand` now has `color: var(--color-black)` and no `-webkit-text-stroke`. The hover and focus rule only changes the colour to lavender. The `--brand-stroke` token in `src/index.css`, which is no longer used, was removed, and the comments were updated.
- **Key decisions:** pure black (`#000`) was used, as the team said "black". The page's other dark text is a very dark grey, `#0a0a0a`, which looks the same.
- **Files changed:** `src/components/BrandMarquee/BrandMarquee.module.css`, `src/components/BrandMarquee/BrandMarquee.jsx`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** the team should compare the weight and size of the names with the original.
- **Checked in a real headless Chrome at 1440px:** the five names (Sony, Samsung, Bose, Dell, OnePlus) all have the colour `rgb(0,0,0)` and a text outline width of 0; the hover rule still sets lavender; and there is no sideways overflow. A screenshot looks as intended.

### 72. Wishlist page, laid out like the cart
- **Date:** 2026-12-04
- **What was built:** A **wishlist page** at `/wishlist`, laid out like the cart (the team said it should show "like cart and all"), with a real wishlist behind it:
  - **Boxes on the left**, one per saved product, in the same style as the cart's item boxes: the photo, the brand in lavender, the name, the category, the price, a **Move to cart** button, and a **Remove** button.
  - **A summary box on the right**, in the same style as the cart's order summary: **Saved items** (the number), **Total value**, a **Move all to cart** button, and a **Keep shopping** link.
  - **An empty state** when nothing is saved: "Your wishlist is empty", "Tap the heart on a product to save it here for later.", and a **Browse new arrivals** link to the shop.
  - **The heart on each New in product now saves it**: it fills in lavender when the product is saved, and clicking it again takes it out.
  - **The navbar heart** goes to the page and shows a **lavender count badge** like the cart icon. The "Wishlist" item in the signed-in dropdown, the one in the phone menu, and the footer's "Wishlist" link all go to the page.
- **How it was implemented:**
  - **The wishlist (`src/wishlist/WishlistContext.jsx`):** a React context, `WishlistProvider`, around the app, with `useWishlist()` giving `items`, `count`, `has(id)`, `toggleItem`, `removeItem`, and `clearWishlist`. It is kept in `localStorage` (`nexora-wishlist`), so it survives a reload, like the cart.
  - **Hearts:** in `ProductTile`, the heart was a link to a details page that doesn't exist (`#product-<id>`). It is now a real `<button>` with `aria-pressed` and the label "Add X to wishlist" or "Remove X from wishlist", and it draws a filled heart (`fill="currentColor"`, in lavender) when the product is saved.
  - **The page (`src/pages/Wishlist/WishlistPage.jsx`):** it reuses the cart page's styles for its boxes, picture, title, and empty state (importing `Cart.module.css`), so the two stay alike. Its own `Wishlist.module.css` has the summary box, the dark "Move to cart" pill, and the lavender "Move all to cart" button. **Move to cart** adds the product to the cart and takes it off the wishlist; **Move all to cart** does that for every saved product. On narrow screens the summary goes under the boxes.
- **Key decisions / assumptions:**
  - "Wishlist is showing like cart and all" was read as: build the wishlist page in the layout of the cart. The team didn't say how items get into it, so the heart on the New in products does it, as proposed earlier. This replaces the heart's old link to a details page that didn't exist yet. If a details link is still wanted, it needs its own button.
  - Only the New in products have a heart so far, so only they can be saved. The home page's sample products (The edit, Spotlight) have no wishlist button yet.
  - "Move to cart" removes the product from the wishlist (a move, not a copy). If the product is already in the cart, its quantity goes up by one.
- **Files changed:** `src/wishlist/WishlistContext.jsx`, `src/pages/Wishlist/*`, `src/components/NewIn/ProductTile.jsx`, `src/components/NewIn/NewIn.module.css`, `src/components/Navbar/Navbar.jsx`, `src/components/Navbar/UserMenu.jsx`, `src/components/Footer/footerData.js`, `src/App.jsx`, `src/main.jsx`, `IMPLEMENTATION.md`
- **Known gaps:** the team should compare the wishlist page with the original. The wishlist is only in this browser (no accounts or backend), like the cart.
- **Checked in a real headless Chrome at 1440px:** an empty wishlist shows its message and the navbar label is just "Wishlist"; hearting OnePlus Buds Pro 2 and Apple iPhone 16 on New in sets `aria-pressed`, fills the hearts, and makes the navbar say "Wishlist, 2 items"; the navbar heart opens `/wishlist` with both boxes (₹9,999 and ₹79,900) and a summary of 2 saved items and ₹89,899; Move to cart on the first leaves 1 item in the wishlist and 1 in the cart; the wishlist survives a reload; Remove brings back the empty state; clicking a filled heart again takes the product out; Move all to cart empties the wishlist and leaves the three products in the cart; the dropdown's Wishlist item opens `/wishlist`; the footer has a link to it; and there is no sideways overflow. Screenshots of the items and the empty state look as intended. Phone width was not checked.

### 73. Partner brand names: black border, filling black on hover
- **Date:** 2026-12-04
- **What was built:** In the "Authorized partner" band, each brand name now has a **black border** (the letters are drawn as outlines, with a clear inside), and it **becomes black (filled in) when the mouse is over it**. This replaces the solid black names of entry 71, and the lavender hover of entries 63 and 71.
- **How it was implemented:** in `BrandMarquee.module.css`, `.brand` has `color: transparent` and `-webkit-text-stroke: var(--brand-stroke) var(--color-black)` (1.5px, pure black), with a short colour transition. The hover and keyboard-focus rule now only sets `color: var(--color-black)`, which fills the letters in black while the black border stays. The `--brand-stroke` token was put back in `src/index.css`. Everything else about the band is unchanged: the names are big and bold, they scroll from right to left, the row pauses while the mouse is over it, each name links to the shop, and a lavender dot sits between them.
- **Key decisions / assumptions:**
  - The team's earlier message "the brand names should be black" was first read as solid black letters (entry 71). The new message says the names should have the border and become black on hover, so the border is the default look, in black, and the fill is the hover state.
  - Pure black (`#000`) is used for both the border and the fill, with no lavender anywhere on the names.
- **Files changed:** `src/components/BrandMarquee/BrandMarquee.module.css`, `src/components/BrandMarquee/BrandMarquee.jsx`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** the team should compare the border thickness (1.5px) with the original.
- **Checked in a real headless Chrome at 1440px, with a real mouse position:** with the mouse away, a name has a clear fill (`rgba(0,0,0,0)`) and a `1.5px` `rgb(0,0,0)` border; with the mouse over Samsung, its fill is `rgb(0,0,0)` while the names beside it stay outlined; and once the mouse leaves, it goes back to outlined. There is no sideways overflow. A screenshot of the hover looks as intended.

### 74. Double quote above each customer comment
- **Date:** 2026-12-04
- **What was built:** In the "customers" section (entries 45 and 50), a **big opening double quote (")** now sits **above each customer's comment**, in lavender, lined up with the left edge of the comment. It shows for all three customers.
- **How it was implemented:**
  - `Customers.jsx` puts a new `<span>` with the typographic opening quote mark before the comment inside the review box. It is `aria-hidden`, because it is only decoration and screen readers should read the comment on its own.
  - In `Customers.module.css`, the box (`.box`) now stacks its content in a column, with the quote on top and the comment under it, vertically centred in the box, instead of centring one line of text. `.quoteMark` is lavender, bold, in a serif font (Georgia) so it looks like a real quotation mark, sized by the new `--customer-quote-size` token (`clamp(3.5rem, 6vw, 5.5rem)`, 86px at 1440px wide). It has a short line box (`line-height: 0.7`, `height: 0.55em`), so the big glyph does not push the comment down, with 8px between it and the comment.
  - The box height, the comment size, the customer selector, and the fade-in are unchanged.
- **Key decisions / assumptions:** "Double quotes above their comment" was read as one big opening quote mark above the text, which is the usual look for a testimonial, not a quote mark on each side of the sentence. The quote shows in lavender, the brand colour, because no colour was given. If both opening and closing quotes are wanted, tell us.
- **Files changed:** `src/components/Customers/Customers.jsx`, `src/components/Customers/Customers.module.css`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:** the team should compare the quote's size and colour with the original.
- **Checked in a real headless Chrome at 1440px:** for each of the three customers, the quote mark is above the comment (8px gap), has the same left edge as the comment, is lavender (`rgb(90,112,240)`) at 86px, and fits inside the 280px box together with the comment; it is hidden from screen readers; and there is no sideways overflow. A screenshot looks as intended. Phone width was not checked.

### 75. The home page uses the shop's real products, with their photos
- **Date:** 2026-12-04
- **What was built:** The sample products made up for the home page (invented brands such as Vertex, Aero, Nova, and Horizon) are **removed**. "The edit" and the Spotlight cards now show **the shop's own products** (from the New in page), each with its **own photo**: **OnePlus Buds Pro 2, Apple iPhone 16, Samsung Galaxy S25+, OnePlus 13, and iPhone 16 Pro Max**. The shop tiles, the cart, and the wishlist show the same photos.
- **How it was implemented:**
  - **Photos:** copies of the photos in the `pics` folder were put in `src/assets/products/` with tidy names (for example `samsung-galaxy-s25-plus.jpg`), so the site can load them. The originals in `pics/` are untouched. Each shop product in `newInData.js` now has an `image`, and a small `findProduct(id)` helper finds a product by its id (the cart and wishlist keep only the id, so they look the photo up).
  - **"The edit":** `editData.js` no longer has its own sample products. Each tab picks four of the shop's products with the shop's own sorting: **Editor's picks** are the highest rated, **Trending** the most reviewed, and **Just landed** the newest. Because the shop has only five products so far, the tabs overlap, but each shows a different set in a different order. When the shop gets more products, the tabs show more without any change here. The cards show the photo (the whole product, on white, in a rounded box), the brand, the name, and the price, and they link to the shop.
  - **Spotlight:** `spotlightData.js` uses the shop's products directly (newest first), so there are five cards instead of six. The photo covers the whole card, with only the name and price on it, as before. They also link to the shop.
  - **Shop tiles:** `ProductTile` shows the product's photo (the whole product on white, growing a little on hover) and keeps the old gradient-and-icon art for any product without a photo.
  - **Cart and wishlist:** item boxes show the product's own photo, falling back to the category photo, and then to a gradient (for a PC build).
- **Key decisions / assumptions:**
  - "Remove what you made like the products and put the shop's products there" was read as replacing the sample products on the home page with the shop's real ones, which also removes the sample data itself.
  - Using the team's own product photos from `pics` also answers the earlier question about images for these products. No internet images were needed, so none were added.
  - The photos are small files (about 6 to 100 KB), so they look a little soft on large cards. Bigger photos can replace the files in `src/assets/products/` with the same names.
- **Files changed:** `src/assets/products/*`, `src/pages/NewIn/newInData.js`, `src/components/NewIn/ProductTile.jsx`, `src/components/NewIn/NewIn.module.css`, `src/components/TheEdit/editData.js`, `src/components/TheEdit/TheEdit.jsx`, `src/components/TheEdit/TheEdit.module.css`, `src/components/Spotlight/spotlightData.js`, `src/components/Spotlight/SpotlightShowcase.jsx`, `src/components/Spotlight/SpotlightShowcase.module.css`, `src/pages/Cart/CartItem.jsx`, `src/pages/Wishlist/WishlistPage.jsx`, `IMPLEMENTATION.md`
- **Known gaps:** only five products exist, so the three tabs overlap. The team should compare the photo framing with the original.
- **Checked in a real headless Chrome at 1440px:** none of the 12 sample brand names is left anywhere on the home page; "The edit" shows iPhone 16 Pro Max, Apple iPhone 16, Samsung Galaxy S25+, and OnePlus 13 under Editor's picks, Apple iPhone 16, iPhone 16 Pro Max, OnePlus Buds Pro 2, and Samsung Galaxy S25+ under Trending, and OnePlus Buds Pro 2, Apple iPhone 16, Samsung Galaxy S25+, and OnePlus 13 under Just landed, all with their photos loaded; Spotlight shows the five products with loaded photos; the five shop tiles have loaded photos; and the cart shows the Samsung's own photo. Screenshots look as intended. Phone width was not checked.

### 76. Brands and departments open the shop filtered
- **Date:** 2026-12-04
- **What was built:** Clicking something in the home page now opens the shop (the New in page) **showing only that**:
  - each **brand in "Authorized partner"** (Sony, Samsung, Bose, Dell, OnePlus) filters the shop to that brand,
  - each **department box** (Smartphones, Laptops, Headphones, Smartwatches, Tablets, Accessories) filters the shop to that category,
  - the **Shop dropdown** in the navbar and the **Shop column in the footer** use the same category links.
  This replaces the plain link to the shop in entry 63 and the `#` placeholders on the departments (entry 38).
- **How it was implemented:**
  - **Links:** `navData.js` has the helpers `categoryLink(name)` (`/new-in?category=Smartphones`) and `brandLink(name)` (`/new-in?brand=Samsung`). `SHOP_CATEGORIES` now holds a `to` link for each category instead of a `#` anchor. The department boxes, the dropdown, the footer, and the brand names all use them as router links.
  - **The shop page:** `NewInPage` already read `?category=` (added for the hero slides). It now also reads `?brand=`, and applies both as the starting filters. The sidebar shows the matching category and brand ticked, and the count line says how many products match. Following another filtered link while already on the shop page switches the filter too. **Sony** was added to the shop's brand list (it was missing), so the sidebar can show it ticked.
  - **Footer highlight:** a link with a filter in it is not "the current page", so `NavItemLink` draws links with a `?` in them as plain links. Without that, every footer Shop link would light up whenever the shop page was open.
- **Key decisions / assumptions:**
  - "Do the same for smartphones and everything in departments" was read as the six department boxes opening the shop filtered by category. The Shop dropdown and the footer links were switched to the same links, so a category link behaves the same everywhere.
  - **The shop only has a few products so far:** Smartphones show 4, Headphones 1, and Laptops, Smartwatches, Tablets, and Accessories none. By brand, OnePlus shows 2, Samsung 1, and Sony, Bose, and Dell none. The empty ones show the shop's existing "No products match your filters." message. They fill in as products are added.
- **Files changed:** `src/components/Navbar/navData.js`, `src/components/Navbar/ShopMenu.jsx`, `src/components/Navbar/NavItemLink.jsx`, `src/components/DepartmentGrid/DepartmentGrid.jsx`, `src/components/Footer/footerData.js`, `src/components/BrandMarquee/BrandMarquee.jsx`, `src/components/BrandMarquee/brandData.js`, `src/pages/NewIn/NewInPage.jsx`, `IMPLEMENTATION.md`
- **Known gaps:** a nicer message for an empty brand or category (for example "No Sony products yet"), once the team says what it should say.
- **Checked in a real headless Chrome at 1440px:** the six department boxes open `/new-in?category=…` with 4, 0, 1, 0, 0, and 0 products and the matching category ticked; the five brands open `/new-in?brand=…` with 0, 1, 0, 0, and 2 products (Samsung shows the Galaxy S25+, and OnePlus shows the Buds Pro 2 and OnePlus 13) with the matching brand ticked; the dropdown (desktop and phone menu) and footer Shop links have the same category links, and none of the footer links is marked as the current page; and opening the footer's Headphones link while on `/new-in?brand=Samsung` switches the filter to Headphones. There is no sideways overflow. Phone width was not checked.

### 77. Shop dropdown redesign: coloured category icons, descriptions, photo with "Browse collection"
- **Date:** 2026-12-04
- **What was built:** A new look for the navbar's Shop dropdown:
  - a white box with a grey **"CATEGORIES"** title at the top left
  - six rows, one per category. Each row has a soft grey square holding the category's icon, outlined in its colour:
    - Smartphones: lavender phone
    - Laptops: blue laptop
    - Headphones: orange headphones
    - Smartwatches: green watch
    - Tablets: pink tablet
    - Accessories: cyan charger
  - next to the square, the name in bold black, with the category's grey line from the home carousel underneath
  - hovering a row turns it grey, and the photo on the right switches to that category's carousel photo
  - at the bottom right of the photo: "01 / 06" to "06 / 06" in grey, the category name in bold white, and "Browse collection" with a north-east arrow in smaller text
  - clicking a row or the photo opens the **Explore Catalogue (New in) page with that category filtered**, e.g. `/new-in?category=Laptops`, and closes the dropdown
- **How it was implemented:**
  - **Data:** `ShopMenu` matches each `SHOP_CATEGORIES` entry to its carousel slide (`SLIDES` in `carouselData.js`), so the colour, description, photo, and link (`shopHref`) all come from one place. The department boxes still use `SHOP_CATEGORIES`' `href`, unchanged.
  - **Rows:** router `<Link>`s now, instead of `#` placeholder links. The icon colour comes from a `--category-color` variable on each row; the existing outline icons inherit it through `currentColor` (the Accessories icon is already a charger plug). While a row is grey, its icon square goes a shade darker so it stays visible.
  - **White box:** the desktop panel sets the navbar colour variables to the light set, so it is white with dark text even on the black home navbar. It's 380px of list next to a 300px-wide photo, with a 20px radius and a soft shadow.
  - **Photo:** a `<Link>` with the image filling it (`object-fit: cover`) and a dark gradient at the bottom so the white text stays readable. The caption is right-aligned at the bottom right. The photo zooms in slightly on hover and fades in each time the category changes. It repeats the row's link, so it's hidden from screen readers and the tab order.
  - **Icon:** added `ArrowUpRightIcon` (north-east arrow) to `Icons.jsx`.
  - **Mobile:** the hamburger accordion gets the same coloured icons, descriptions, and catalogue links, without the photo.
- **Key decisions:**
  - Team answers (Rule 3):
    - **Photo side:** the photo goes on the right, with the title and list on the left.
    - **Category destination:** the categories and the photo open the existing Explore Catalogue (New in) page filtered; there is no separate Shop page.
    - **"Shop" in the navbar:** clicking it only opens the dropdown, as before.
  - Assumptions:
    - "Bordered in purple" was read as the icon being drawn in the category colour (outline icons), inside a soft grey square.
    - The dropdown is plain white for now. The team will add the shared page background later.
- **Files changed:** `src/components/Navbar/ShopMenu.jsx`, `src/components/Navbar/Navbar.module.css`, `src/components/Navbar/navData.js`, `src/components/Icons/Icons.jsx`, `IMPLEMENTATION.md`
- **Known gaps:**
  - The neon-green smartwatch icon is faint on the light grey square.
  - The catalogue only has smartphones and one pair of headphones so far, so most categories show few or no products.
  - Checked in headless Chrome at 1440×900 on the home page and the Offers page:
    - the white box, the icon colours, and the descriptions
    - hovering Laptops showing "02 / 06 | Laptops | Browse collection"
    - a photo click opening `/new-in?category=Laptops` and closing the dropdown
    - no console errors
  - Not compared with the original yet.

### 78. 24-product catalogue with photos and pages, and a product detail page with a 3D "Open up" view
- **Date:** 2026-12-04
- **What was built:**
  - The Explore Catalogue (New in) page now lists the team's 24 products in the same tile format, 12 per page (4 rows of 3) over 2 pages, and every filter, search, and sort works on all of them.
  - A new product detail page opens when a product's photo or name is clicked.
- **How it was implemented:**
  - **Data (`src/data/products.js`):**
    - One shared list of all 24 products, used by the catalogue and the product page.
    - Each product has: brand, name, category, rating, review count, price, previous price, NEW flag, photo, a short description, colour options (name and swatch colour), units in stock, six technical specifications, three short customer reviews, and which simple 3D model to show.
    - The five products the team had already set (OnePlus Buds Pro 2, iPhone 16, Galaxy S25+, OnePlus 13, iPhone 16 Pro Max) keep their prices, ratings, and review counts. Every other value was made up to look realistic.
    - The order is newest first, so "Newest First" keeps it.
    - `newInData.js` now re-exports the products from there.
    - `BRANDS` is now worked out from the products, so Sony appears in the Brand filter.
  - **Pagination:**
    - `NewInPage` shows 12 of the filtered products at a time.
    - `Pagination.jsx` draws ‹ 1 2 › pill buttons under the grid: the current page is black, the arrows are faded at the ends, and the buttons are hidden when everything fits on one page.
    - Changing filters, search, or sort goes back to page 1. Changing page scrolls smoothly to the top.
    - The "Showing X of Y" line still counts every match.
  - **Tiles:**
    - `ProductTile` shows the product photo (`object-fit: cover`) in place of the gradient placeholder. The side-to-side tilt on hover now applies to the photo.
    - The photo and the name link to `/product/<id>`.
    - The heart, Add button, and everything else are unchanged.
  - **Product page (`/product/:id`, `ProductPage.jsx`):**
    - A breadcrumb (Catalogue / category / name), then two columns.
    - Below the columns: "Technical specifications" (a two-column label/value list) and "Customer reviews" (a big average, the stars, "Based on N customer reviews", then three review cards with an initial avatar, name, date, stars, and text), each in a white rounded box.
    - An unknown id shows "Product not found" with a link back.
  - **Left column (`ProductGallery`):**
    - A big square white box with large rounded corners. It sticks while the right side scrolls.
    - Over the photo the shared bubble cursor becomes a bigger (120px) lavender bubble saying "ZOOM". `BubbleCursor` gained an opt-in `data-cursor-size="large"` for this; other bubbles are unchanged.
    - Clicking opens the photo full screen on a dark backdrop. Clicking anywhere, the ✕, or Escape closes it.
    - Under the box, a "Photo | 3D" pill switch.
  - **3D view (`ProductViewer3D`, `productModels.js`):**
    - Reuses three.js, @react-three/fiber, and drei, as the PC Builder does. No new libraries.
    - The 3D code loads only when someone first presses "3D", so the page itself stays light.
    - Each product type (phone, tablet, foldable, laptop, watch, headphones, earbuds, monitor/TV, controller, charger, SSD, puck for the AirTag and MagSafe) is a list of simple boxes, cylinders, spheres, and rings.
    - The outer body takes the colour picked on the page. Inner parts use fixed looks: a green circuit board, a grey battery, a dark screen, and metal.
    - The model turns slowly by itself and can be dragged round.
    - "Open up" (black pill, lavender when on) eases every part out to its own "exploded" offset to show the components, and "Close up" puts them back.
    - Large models are scaled down so they fit the box when opened.
  - **Right column (`ProductInfo`):**
    - The brand in grey capitals, then the name in big bold black.
    - Five stars: grey stars with yellow ones laid over them, clipped to the rating, so 4.8 shows 4.8 yellow stars. Then the rating and "(N customer reviews)", which jumps to the reviews.
    - A thin line, then the price in big bold, the previous price struck through in grey, and "+18% GST at checkout" (the rate comes from the cart's `GST_RATE`).
    - Another thin line, then the description.
    - Colour swatches (round, with a black ring on the chosen one, its name next to "Colour:").
    - A − / + quantity stepper (1 to the cart's maximum of 10, or the stock if lower), and availability: a green "In stock", or orange "Only N left" at 10 or fewer.
    - Two big buttons side by side:
      - **Add to cart** (black): adds the product with the chosen colour and quantity to the shared cart, and turns green with "Added to cart" for a moment.
      - **Buy now** (white with a black outline, filling black on hover): adds the product, then opens `/checkout`.
    - Three smaller white boxes side by side, each with an outline icon (`TruckIcon`, `ShieldIcon`, and `ReturnIcon`, all new), a bold title, and a grey line: "Express shipping", "1 year warranty", "Easy returns".
  - **Responsive:** below 900px the page stacks into one column (photo first), and the specs and reviews go to one column. Below 480px the three service boxes stack.
- **Key decisions:**
  - Team answers (Rule 3):
    - **Pictures:** one free Unsplash photo per product, downloaded with the team's approval.
    - **Pages:** 2 pages of 12.
    - **Category:** the PS5 controller, AirTag, SSD, both chargers, the monitor, and the TV all go under **Accessories**. The six categories stay.
    - **Zoom:** hovering shows the ZOOM bubble; clicking opens the photo full screen, and clicking again closes it.
  - Assumptions (minor, decided without asking):
    - The product page lives at `/product/<id>`.
    - "Add to cart" uses the existing cart, and the cart line remembers the colour.
    - "Buy now" adds the product, then goes to checkout.
    - The 3D models are simple shapes, not accurate (as the team said). The "Open up" parts are generic (screen, battery, board, back glass, camera, and so on), not the real components.
    - The "Samsung Z Fold" is listed as the Galaxy Z Fold6, the "Samsung EVO Plus 2TB SSD" as the 990 EVO Plus 2TB, and the "Dell UltraSharp 32" 4K monitor" with that name.
    - "+18% GST at checkout" is shown as asked. Note that the cart treats prices as already including GST (entry 66), so the two texts disagree; the team should decide which is right.
    - Express shipping, warranty, and returns texts ("Delivered in 1–3 days", "Brand warranty included", "7-day replacement") are made up.
    - The old gradient placeholder colours (`--color-placeholder-from/to`) were removed, since every product now has a photo.
  - **Photos** (`src/assets/products/`): all free under the Unsplash License, no attribution required.
    - Credits:
      - `ps5-dualsense`: User_Pascal (yc5Z3xNlyUw)
      - `galaxy-z-fold`: 2H Media (6zbamWUdlmI)
      - `airtag`: Onur Binay (AA7F4FBpuUg)
      - `oneplus-buds-pro-2`: Behnam Norouzi (XGIulH5L8lU)
      - `samsung-ssd`: Behnam Norouzi (NrgmyTkyKC4)
      - `dell-monitor`: Ales Nesetril (ZYtZqoG4iCY)
      - `sony-tv`: Prydumano Design (AL9YkVEHc3U)
      - `sony-wf-1000xm5`: Onur Binay (-u4MXDy27SI)
      - `samsung-65w-charger`: Obi (UZzcM8NUPLI)
      - `magsafe-charger`: James Yarema (MVin7poIsoM)
      - `galaxy-tab-s10-ultra`: Yahdi Romelo (Pn9t7RNZYVw)
      - `galaxy-watch-7`: Daniel Romero (COvwQWG2XMc)
      - `bose-qc45`: Robert Torres (_tVTdeeLreA)
      - `dell-xps-15`: Rohan Krishnan (d8kp7EPgAmQ)
      - `oneplus-13`: AltumCode (vSKwFA6OnrM)
      - `galaxy-s25-ultra`: Amanz (tp0LCOGHe7o)
      - `iphone-16-pro-max`: Amanz (LqMK_dwsaxs)
    - Six products reuse the category photos (entry 65): iPhone 16 (smartphones), MacBook Pro (laptops), Sony WH-1000XM6 (headphones), Apple Watch (smartwatches), iPad Pro (tablets), and AirPods Pro (accessories).
    - The photo downloaded for the Galaxy S25+ turned out to be a leaf, so it was deleted, and the S25+ uses the S25 Ultra photo.
    - The photos show similar devices, not always the exact model.
- **Files changed:** `src/data/products.js`, `src/assets/products/*`, `src/pages/NewIn/newInData.js`, `src/pages/NewIn/NewInPage.jsx`, `src/components/NewIn/ProductTile.jsx`, `src/components/NewIn/Pagination.jsx`, `src/components/NewIn/NewIn.module.css`, `src/components/Product/*`, `src/pages/Product/ProductPage.jsx`, `src/App.jsx`, `src/components/BubbleCursor/BubbleCursor.jsx`, `src/components/BubbleCursor/BubbleCursor.module.css`, `src/components/Icons/Icons.jsx`, `src/index.css`, `IMPLEMENTATION.md`
- **Known gaps:**
  - Some photos only roughly match their product (similar devices), and the S25+ shares the S25 Ultra's photo.
  - The 3D models are rough stand-ins.
  - The "+18% GST at checkout" text disagrees with the cart's GST-included prices (see above).
  - The Cart (and the Wishlist, which reuses its picture) still shows the category photo for each item, not the product's own photo.
  - Checked in headless Chrome at 1440×900:
    - 24 products on 2 pages of 12, page 2 working, and the Accessories filter showing 7 products with no page buttons
    - Sony, Bose, and Dell in the Brand filter
    - a tile opening its product page
    - the 120px ZOOM bubble, full-screen open and close
    - colour and quantity changes, the 3D canvas, and Open up / Close up for all 12 model types
    - Add to cart storing the colour and quantity, and Buy now going to `/checkout`
    - an unknown product, no sideways scroll at 375px, and no console errors
  - Not compared with the original yet.

### 79. Merge of the product-page branch with the home-page product changes
- **Date:** 2026-12-04
- **What was built:** The teammate's `feat/product-page` branch (entries 77 and 78: the 24-product catalogue, pages, product detail page, and new Shop dropdown) was merged with entries 75 and 76 (the home page using the shop's products, and brand and department links that filter the shop).
- **How it was implemented:**
  - **Catalogue:** the shared `src/data/products.js` (24 products) is now the single list of products. `newInData.js` re-exports it and keeps `findProduct(id)` for the cart and wishlist photos. The brand list is built from the catalogue, so Sony, Bose, and Dell are in it, and the partner brand links now find products.
  - **Photos:** the teammate's photos were kept, except for **Apple iPhone 16** and **Samsung Galaxy S25+**, which now use the team's own photos from `pics` (the catalogue had a generic phone photo and the S25 Ultra photo for them). Where both branches added a file with the same name (`iphone-16-pro-max.jpg`, `oneplus-13.jpg`), the teammate's file was kept. The extra copy `oneplus-buds-pro-2.jpeg` was removed, since the catalogue uses its own `.jpg`.
  - **Shop tile and dropdown:** the teammate's versions were kept (the photo opens the product page, and the dropdown has descriptions). `navData.js` keeps the `categoryLink`/`brandLink` helpers used by the department boxes, footer, and partner brands.
  - **Spotlight:** it now shows the six newest products instead of all 24, so the scroll is as long as before.
- **Key decisions:** the teammate's catalogue wins, because the product page depends on it. Only the two wrong photos were swapped.
- **Files changed:** `src/data/products.js`, `src/pages/NewIn/newInData.js`, `src/components/Navbar/navData.js`, `src/components/Navbar/ShopMenu.jsx`, `src/components/NewIn/ProductTile.jsx`, `src/components/NewIn/NewIn.module.css`, `src/components/Spotlight/spotlightData.js`, `src/assets/products/*`, `IMPLEMENTATION.md`
- **Known gaps:** the cards in "The edit" and the Spotlight still open the shop, not the new product page.
- **Checked in Chrome (Claude in Chrome) at desktop width:** `/new-in?brand=Sony` shows 4 Sony products with no broken photos, `/new-in?category=Laptops` shows the MacBook Pro and Dell XPS, the iPhone 16 product page shows the team's photo, the home page's "The edit" photos load, Spotlight has 6 cards, the department and dropdown links point to the filtered shop, and the console shows no errors.

### 80. Project report (Word) with screenshot placeholders
- **Date:** 2026-12-04
- **What was built:** A 23-page project report for the hackathon, `docs/Nexora_Project_Report.docx`. Wherever a picture belongs, it has a `<screenshot>` placeholder box saying exactly what to capture, so the team can drop in the pictures.
- **How it was implemented:**
  - **Contents:**
    - Title page and contents list, then "How to finish this report" (how to run the site, set the width, take and insert screenshots, and update the contents).
    - Introduction with key figures, how we worked (the AGENTS.md rules and the build loop), and the tech stack.
    - Design system (colour tokens, spacing and shape).
    - Site-wide elements, the home page section by section, the catalogue, the product page and its 3D view, the PC Builder, offers / cart / checkout / wishlist / sign-in, and responsive design.
    - Challenges and solutions, known gaps, credits.
    - Appendix A: a checklist table of all screenshots.
  - **Placeholders:** 38 dashed lavender boxes. Each says `<screenshot>`, the figure number and screen width (1440 / 768 / 375 px), what to capture, and the URL or steps to reach it, with the figure caption underneath.
  - **Generation:** written with the `docx` npm library from a script kept outside the repository, so no dependency was added to the project. The file was then opened and saved once in Word so the contents list is filled in. A4, Arial, lavender `#5a70f0` headings and table headers.
  - **Facts:** all taken from this file, `AGENTS.md`, and the repository (88 commits, 77 `.jsx` files, 33 CSS Modules, 24 products, 10 routes).
- **Key decisions:**
  - The report covers the whole project, not only the latest change.
  - Team name, member names and roles are left as `<team name>` / `<member names and roles>` placeholders.
  - Screenshots of the original site are marked as to be taken by a team member, because the AI may not open the original (rule 4).
  - Also fixed the Overview's 3D line, which still said 3D was used only on the PC Builder.
- **Files changed:** `docs/Nexora_Project_Report.docx`, `IMPLEMENTATION.md`
- **Known gaps:**
  - The screenshots themselves still need to be taken and inserted.
  - Page numbers in the contents list must be updated in Word after the pictures are added.

### 81. PC Builder: every slot filled with products and 3D models, one-click offer codes at checkout, and payments that always fail
- **Date:** 2026-12-04
- **What was built:**
  - **PC Builder:** all eight slots now have products in the same card format as the processors (brand, name, spec chips, price, "60 left"), and every product has a 3D model in the viewer.
    - **Motherboard** (as the team listed them, 60 in stock each):
      - Vertex V650 Micro: Micro-ATX · Socket V7 · DDR5 · Wi-Fi 6, ₹14,900
      - Vertex V650 Mini: Mini-ITX · Socket V7 · DDR5 · Wi-Fi 6E, ₹21,900
      - Auron X870 Pro: ATX · Socket V7 · PCIe 5.0 · Wi-Fi 7, ₹28,900
      - Corex 760 B760: Micro-ATX · Socket C17 · DDR5, ₹12,900
      - Auron Z790 Max: ATX · Socket C17 · PCIe 5.0 · Wi-Fi 7, ₹42,900
    - **Memory:** Strata Flux 16 GB (₹4,900), Strata Flux 32 GB (₹9,400), Kyro Pulse RGB 32 GB (₹12,900), Strata Pro 48 GB (₹17,900), Kyro Pulse RGB 64 GB (₹21,900). All DDR5 kits of two sticks.
    - **Graphics card:** Vertex VX 7600 (₹27,900, 165 W), Nebula N4060 (₹29,900, 115 W), Vertex VX 7800 XT (₹49,900, 263 W), Nebula N4070 Super (₹62,900, 220 W), Nebula N4090 (₹1,74,900, 450 W).
    - **Cooler:** Glacier T120 air tower (₹2,400), Polaris L47 Low Profile (₹3,200), Glacier T240 Dual Tower (₹6,900), Polaris Liquid 240 (₹8,900), Polaris Liquid 360 ARGB (₹13,900).
    - **Power supply:** Voltix B550 Bronze (₹4,200), G750 Gold (₹8,900), G850 White Gold (₹11,900), P1000 Platinum (₹18,900), T1200 Titanium (₹27,900).
    - **Case:** Halo Core 300 (₹4,600), H5 Airflow (₹6,900), H5 Airflow White (₹7,400), Panorama 9 with dual glass and RGB fans (₹13,900), Atlas XL ARGB (₹16,900).
    - **Storage:** Orbit Q 1 TB (₹4,600), Lumen L3 1 TB (₹6,400), Lumen L3 2 TB (₹11,900), Lumen L5 Pro 2 TB with heatsink (₹19,900), Orbit Q 4 TB with heatsink (₹24,900). All M.2 NVMe.
    - With every slot filled, **Add PC to Cart** now works and puts the whole build in the cart as one item.
  - **Checkout offers:** the order summary (cart and checkout) lists the Offers page codes under **Available offers**, each with an **Apply** button.
  - **Payment:** "Confirm and place order" never places the order. It shows "Processing payment…" and then a random payment error.
- **How it was implemented:**
  - **Data (`pcBuilderData.js`):**
    - Each product has `price`, `watts` (added to Power use), `stock: 60`, and a `look` object that the 3D model reads (form factor, colours, fan count, card length, and so on).
    - Power supplies add 0 W, since they supply power rather than use it; their wattage is in the spec chips.
  - **3D layout:** the build now lies on its back like an open case seen through its glass side.
    - The motherboard is flat with the CPU socket at the origin.
    - The memory stands in the DIMM slots and the graphics card in the PCIe slot. The cooler sits on the CPU, the SSD lies in the M.2 slot, and the power supply is in the bottom chamber. The case surrounds everything.
    - Each slot got new `position` / `explode` values so the parts sit where they would in a real PC. "Open up" pulls everything out:
      - the case drops away
      - the power supply slides out of the bottom
      - the graphics card, cooler and memory lift off the board
  - **Models** (`src/components/PcBuilder/models/`), all built in code from simple shapes like the processor:
    - Shared pieces: `Box` (a coloured box, which can glow or be see-through), `Fan` (a ring, hub and seven blades that spin), and `Tube` (a straight hose between two points).
    - `MotherboardModel`:
      - a board sized by form factor (ATX, Micro-ATX, or Mini-ITX with only two DIMM slots and no chipset heatsink)
      - the socket frame
      - VRM heatsinks and a lit rear I/O cover in the brand colour (lavender for Vertex, grey for Corex, red or gold for Auron)
      - DIMM and PCIe slots, the M.2 connector, and the power connectors
    - `MemoryModel`: two sticks with gold contacts and a heat spreader. Plain kits get a coloured stripe; RGB kits get a glowing bar.
    - `GpuModel`:
      - board, bracket and backplate
      - a shroud in the card's colour with 2 or 3 spinning fans
      - a lit accent strip and the power connector
      - length, height and thickness come from the product, so the N4090 is clearly the biggest
    - `CoolerModel`:
      - air tower: copper base and heatpipes, 28 instanced fins, a cap and a side fan
      - dual tower: two fin stacks with two fans
      - low profile: a short fin block with the fan on top
      - liquid: a round pump with a glowing ring, two hoses, and a 240 or 360 mm radiator with RGB fans on the case's top panel
    - `PsuModel`: a rounded box with a fan and grille facing the glass and a strip in its 80+ rating colour. Modular units get sockets on the front.
    - `CaseModel`:
      - the tray, back, top and bottom walls in the case colour
      - a glass side panel with a frame
      - a mesh, solid or glass front with 1 to 3 intake fans, plus a rear fan on the Atlas XL
    - `StorageModel`: an M.2 stick with chips and a label, or a ridged heatsink.
  - **Viewer (`BuildViewer`):**
    - The build is now fitted to the window. Each slot has a `bounds` box (liquid coolers have their own bigger one).
    - The viewer works out the box around every chosen part at its current "Open up" position. It centres on that box and scales the build down until it fits, easing as parts are added or opened up.
    - A lone processor still shows at full size, as before. The floor shadow follows the bottom of the build.
    - The camera is a little higher (same distance) so you look into the case through the glass rather than at its walls.
  - **Available offers (`AvailableOffers.jsx` in `OrderSummary`):**
    - Lists `OFFERS` from `offersData.js` (the same list the Offers page shows), with the code in lavender, the offer text, and an **Apply** pill.
    - Apply goes through the same `applyPromo` as typing the code, so the minimum-order rules and messages are shared.
    - If the order is below an offer's minimum, the line says "Add ₹X more to use this" and Apply is disabled.
    - The list hides once a code is applied, and the existing applied box with **Remove** shows instead.
    - Typing a code still works as before.
  - **Payment failure (`PaymentStep.jsx`, `paymentData.js`):**
    - Confirming shows "Processing payment…" for 1.6 s, with both buttons disabled.
    - It then shows a red box with `role="alert"`: "Payment failed: <reason>", a line saying the order was not placed and nothing was charged, and an error code with a random reference number.
    - The reason is picked at random from six (gateway timeout, bank declined, payment server unreachable, security hold, session expired, service unavailable), never the same one twice in a row.
    - The cart is kept, so the user can try again (it fails again).
    - The old "Order placed" screen (`OrderPlaced.jsx` and its `.placed*` styles) could no longer be reached, so it was removed.
- **Key decisions:**
  - Asked by the team in this task: the five motherboards with 60 in stock each, 4–5 products with 3D models for every other slot, the offer codes usable at checkout, and a random error on confirming payment.
  - Assumptions (minor, decided without asking):
    - "Vertex V65o Mini" is read as **Vertex V650 Mini**.
    - Prices are realistic Indian street prices for comparable real parts (B650M, B650-ITX, X870, B760M, Z790 boards and so on). The brand and model names are made up, like the processors.
    - Socket V7 boards pair with Vertex CPUs and Socket C17 boards with Corex CPUs, but the builder **does not block** mismatched parts or warn when the power supply is too small. That wasn't asked for.
    - All other parts also show "60 left".
    - The offer codes were already usable at checkout by typing them in; this change makes them one click.
    - The payment error also happens for Cash on Delivery, since the team asked that no order can be placed.
- **Files changed:** `src/pages/PcBuilder/pcBuilderData.js`, `src/components/PcBuilder/BuildViewer.jsx`, `src/components/PcBuilder/models/*` (new: `Box`, `Fan`, `Tube`, `MotherboardModel`, `MemoryModel`, `GpuModel`, `CoolerModel`, `PsuModel`, `CaseModel`, `StorageModel`), `src/components/OrderSummary/AvailableOffers.jsx`, `src/components/OrderSummary/OrderSummary.jsx`, `src/components/OrderSummary/OrderSummary.module.css`, `src/pages/Checkout/PaymentStep.jsx`, `src/pages/Checkout/paymentData.js`, `src/pages/Checkout/CheckoutPage.jsx`, `src/pages/Checkout/Checkout.module.css`, `src/pages/Checkout/OrderPlaced.jsx` (removed), `IMPLEMENTATION.md`
- **Known gaps:**
  - No compatibility checks (socket, form factor, power supply wattage).
  - The 3D models are stylised stand-ins, not the real products. The Mini-ITX board sits in the same mid-tower case as the others.
  - With five products, the 2-column product grid has a single card on its last row.
  - Checked in Chrome at desktop width (1536px):
    - every slot shows 5 cards (4 for processors)
    - a full build shows all eight models, and Open up separates them
    - a Mini-ITX + air tower + N4090 build looks right
    - Add PC to Cart works
    - at checkout, Apply on NEXORA10 takes ₹27,370 off ₹2,73,700
    - Confirm shows "Processing payment…" then a different error each time
    - no console errors
  - Tablet and mobile widths were **not** checked this time (the browser window could not be resized). The PC Builder's layout CSS did not change.
  - Not compared with the original yet.