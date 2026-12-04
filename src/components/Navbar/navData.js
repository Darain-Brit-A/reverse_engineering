// The shop is the New in page. A link with ?category=... or ?brand=... opens it already filtered.
export const SHOP_PATH = '/new-in';
export const categoryLink = (category) => `${SHOP_PATH}?category=${encodeURIComponent(category)}`;
export const brandLink = (brand) => `${SHOP_PATH}?brand=${encodeURIComponent(brand)}`;

// Shop categories, in carousel order. The Shop dropdown takes each one's colour, description,
// photo and catalogue link from the matching home carousel slide; `icon` picks its outline icon.
// `to` (the shop filtered to that category) is used by the department boxes and the footer.
export const SHOP_CATEGORIES = [
  { label: 'Smartphones', to: categoryLink('Smartphones'), icon: 'smartphone' },
  { label: 'Laptops', to: categoryLink('Laptops'), icon: 'laptop' },
  { label: 'Headphones', to: categoryLink('Headphones'), icon: 'headphones' },
  { label: 'Smartwatches', to: categoryLink('Smartwatches'), icon: 'smartwatch' },
  { label: 'Tablets', to: categoryLink('Tablets'), icon: 'tablet' },
  { label: 'Accessories', to: categoryLink('Accessories'), icon: 'accessories' },
];

// Plain links shown after "Shop". Only Shop has a dropdown.
// `to` is a React Router page; `href` is a placeholder until that page exists.
export const NAV_LINKS = [
  { label: 'New in', to: '/new-in' },
  { label: 'PC Builder', to: '/pc-builder' },
  { label: 'Offers', to: '/offers' },
];
