import { PRODUCTS } from '../../data/products';

// The catalogue's products live in src/data/products.js (shared with the product page).
export { PRODUCTS };

// Products per page: 4 rows of 3.
export const PAGE_SIZE = 12;

/** Finds a catalogue product by its id (the cart and wishlist keep only the id, not the photo). */
export const findProduct = (id) => PRODUCTS.find((product) => product.id === id);

export const CATEGORIES = ['Accessories', 'Headphones', 'Laptops', 'Smartphones', 'Smartwatches', 'Tablets'];
// Every brand in the catalogue, A to Z.
export const BRANDS = [...new Set(PRODUCTS.map((product) => product.brand))].sort();
export const RATINGS = [4, 3, 2];

export const SORT_OPTIONS = [
  { id: 'newest', label: 'Newest First' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'rating', label: 'Highest Rated' },
  { id: 'popular', label: 'Most Popular' },
];

export const DEFAULT_FILTERS = {
  category: 'all',
  brand: 'all',
  minPrice: '',
  maxPrice: '',
  minRating: null,
};

// Applies the sidebar filters (after "Apply Filters"), the search text, and the sort order.
export function selectProducts(products, filters, search, sortId) {
  const query = search.trim().toLowerCase();
  const min = filters.minPrice === '' ? -Infinity : Number(filters.minPrice);
  const max = filters.maxPrice === '' ? Infinity : Number(filters.maxPrice);

  const matching = products.filter(
    (product) =>
      (filters.category === 'all' || product.category === filters.category) &&
      (filters.brand === 'all' || product.brand === filters.brand) &&
      product.price >= min &&
      product.price <= max &&
      (filters.minRating === null || product.rating >= filters.minRating) &&
      (query === '' || `${product.brand} ${product.name} ${product.category}`.toLowerCase().includes(query)),
  );

  const order = products.map((product) => product.id);
  const compare = {
    newest: (a, b) => order.indexOf(a.id) - order.indexOf(b.id),
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
    popular: (a, b) => b.reviews - a.reviews,
  }[sortId];

  return [...matching].sort(compare);
}
