export const SHOP_CATEGORIES = [
  { label: 'Smartphones', href: '#smartphones' },
  { label: 'Laptops', href: '#laptops' },
  { label: 'Headphones', href: '#headphones' },
  { label: 'Smartwatches', href: '#smartwatches' },
  { label: 'Tablets', href: '#tablets' },
  { label: 'Accessories', href: '#accessories' },
];

// Plain links shown after "Shop". Only Shop has a dropdown.
// `to` is a React Router page; `href` is a placeholder until that page exists.
export const NAV_LINKS = [
  { label: 'New in', href: '#new-in' },
  { label: 'PC Builder', href: '#pc-builder' },
  { label: 'Offers', to: '/offers' },
];
