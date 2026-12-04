import iphone16Image from '../../assets/products/apple-iphone-16.avif';
import iphone16ProMaxImage from '../../assets/products/iphone-16-pro-max.jpg';
import oneplus13Image from '../../assets/products/oneplus-13.jpg';
import budsProImage from '../../assets/products/oneplus-buds-pro-2.jpeg';
import galaxyS25Image from '../../assets/products/samsung-galaxy-s25-plus.jpg';

// Catalogue shown on the New in page, newest first. More products will be added later.
// `image` is the product's own photo (copies of the files in the `pics` folder). The home page uses
// these same products, so the shop and the home page always show the same ones.
export const PRODUCTS = [
  {
    id: 'oneplus-buds-pro-2',
    image: budsProImage,
    brand: 'OnePlus',
    name: 'OnePlus Buds Pro 2',
    category: 'Headphones',
    rating: 4.5,
    reviews: 287,
    price: 9999,
    mrp: 11999,
    isNew: true,
  },
  {
    id: 'apple-iphone-16',
    image: iphone16Image,
    brand: 'Apple',
    name: 'Apple iPhone 16',
    category: 'Smartphones',
    rating: 4.7,
    reviews: 456,
    price: 79900,
    mrp: 89900,
    isNew: true,
  },
  {
    id: 'samsung-galaxy-s25-plus',
    image: galaxyS25Image,
    brand: 'Samsung',
    name: 'Samsung Galaxy S25+',
    category: 'Smartphones',
    rating: 4.7,
    reviews: 213,
    price: 99999,
    mrp: 109999,
    isNew: true,
  },
  {
    id: 'oneplus-13',
    image: oneplus13Image,
    brand: 'OnePlus',
    name: 'OnePlus 13',
    category: 'Smartphones',
    rating: 4.7,
    reviews: 194,
    price: 69999,
    mrp: 79999,
    isNew: true,
  },
  {
    id: 'iphone-16-pro-max',
    image: iphone16ProMaxImage,
    brand: 'Apple',
    name: 'iPhone 16 Pro Max',
    category: 'Smartphones',
    rating: 4.9,
    reviews: 342,
    price: 134900,
    mrp: 149900,
    isNew: true,
  },
];

/** Finds a catalogue product by its id (the cart and wishlist keep only the id, not the photo). */
export const findProduct = (id) => PRODUCTS.find((product) => product.id === id);

export const CATEGORIES = ['Accessories', 'Headphones', 'Laptops', 'Smartphones', 'Smartwatches', 'Tablets'];
export const BRANDS = ['Apple', 'Bose', 'Dell', 'OnePlus', 'Samsung', 'Sony'];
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
