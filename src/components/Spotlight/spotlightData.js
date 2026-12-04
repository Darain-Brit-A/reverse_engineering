import { EDIT_PRODUCTS } from '../TheEdit/editData';

// Text for the "Spotlight" section.
export const SPOTLIGHT_LABEL = 'Spotlight';

// The team wrote "build to be held"; this assumes they meant "Built to be held".
export const SPOTLIGHT_TITLE = 'Built to be held';

// One sample product per category, in the same order as the Shop menu (Smartphones, Laptops,
// Headphones, Smartwatches, Tablets, Accessories). They reuse the sample products from "The edit"
// until the team gives real ones.
const ALL_PRODUCTS = Object.values(EDIT_PRODUCTS).flat();
const SHOWCASE_IDS = ['e1', 'e2', 'e3', 'e4', 't4', 'n3'];

export const SHOWCASE_ITEMS = SHOWCASE_IDS.map((id) => ALL_PRODUCTS.find((product) => product.id === id));
