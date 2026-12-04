import { PRODUCTS } from '../../pages/NewIn/newInData';

// Text for the "Spotlight" section.
export const SPOTLIGHT_LABEL = 'Spotlight';

// The team wrote "build to be held"; this assumes they meant "Built to be held".
export const SPOTLIGHT_TITLE = 'Built to be held';

// The cards that roll past are the shop's six newest products (the New in page), each with its own
// photo, name and price. The catalogue now has 24 products; six keeps the scroll the same length as before.
export const SHOWCASE_ITEMS = PRODUCTS.slice(0, 6);
