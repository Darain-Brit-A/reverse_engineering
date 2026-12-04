// Content for the "The edit" section on the home page.
export const EDIT_LABEL = 'The edit';
export const EDIT_TITLE = 'What people are actually buying';

export const EDIT_TABS = [
  { id: 'editors', label: "Editor's picks" },
  { id: 'trending', label: 'Trending' },
  { id: 'new', label: 'Just landed' },
];

// Sample products (the team hasn't given real ones yet): four per tab.
// `category` picks the placeholder colours from the matching home-carousel slide.
export const EDIT_PRODUCTS = {
  editors: [
    { id: 'e1', brand: 'Vertex', name: 'V5 Pro 256GB', price: 54999, category: 'Smartphones' },
    { id: 'e2', brand: 'Aero', name: 'Book 14 Ultra', price: 89999, category: 'Laptops' },
    { id: 'e3', brand: 'Pulse', name: 'ANC Over-Ear', price: 12999, category: 'Headphones' },
    { id: 'e4', brand: 'Orbit', name: 'Watch S2', price: 18499, category: 'Smartwatches' },
  ],
  trending: [
    { id: 't1', brand: 'Nova', name: '12 5G 128GB', price: 24999, category: 'Smartphones' },
    { id: 't2', brand: 'Stride', name: 'Gaming Laptop 15', price: 74999, category: 'Laptops' },
    { id: 't3', brand: 'Echo', name: 'Buds Air', price: 3999, category: 'Headphones' },
    { id: 't4', brand: 'Slate', name: 'Tab 11 Wi-Fi', price: 21999, category: 'Tablets' },
  ],
  new: [
    { id: 'n1', brand: 'Horizon', name: 'Fold 512GB', price: 129999, category: 'Smartphones' },
    { id: 'n2', brand: 'Zenith', name: 'Slim 13 OLED', price: 99999, category: 'Laptops' },
    { id: 'n3', brand: 'Ember', name: 'Fast Charge Kit', price: 2499, category: 'Accessories' },
    { id: 'n4', brand: 'Halo', name: 'Tab Pro 12.9', price: 64999, category: 'Tablets' },
  ],
};
