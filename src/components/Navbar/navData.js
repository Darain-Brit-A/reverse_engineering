export const SHOP_CATEGORIES = [
  { label: 'Smartphones', href: '#smartphones', icon: 'smartphone' },
  { label: 'Laptops', href: '#laptops', icon: 'laptop' },
  { label: 'Headphones', href: '#headphones', icon: 'headphones' },
  { label: 'Smartwatches', href: '#smartwatches', icon: 'smartwatch' },
  { label: 'Tablets', href: '#tablets', icon: 'tablet' },
  { label: 'Accessories', href: '#accessories', icon: 'accessories' },
];

// Plain links shown after "Shop". Only Shop has a dropdown.
// `to` is a React Router page; `href` is a placeholder until that page exists.
export const NAV_LINKS = [
  { label: 'New in', href: '#new-in' },
  { label: 'PC Builder', to: '/pc-builder' },
  { label: 'Offers', to: '/offers' },
];
