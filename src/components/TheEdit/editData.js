import { DEFAULT_FILTERS, PRODUCTS, selectProducts } from '../../pages/NewIn/newInData';

// Content for the "The edit" section on the home page.
export const EDIT_LABEL = 'The edit';
export const EDIT_TITLE = 'What people are actually buying';

export const EDIT_TABS = [
  { id: 'editors', label: "Editor's picks" },
  { id: 'trending', label: 'Trending' },
  { id: 'new', label: 'Just landed' },
];

// The products are the shop's own (the New in page), not separate sample ones. The shop only has a few
// products so far, so each tab shows the best four for its meaning, using the shop's own sorting:
//  - Editor's picks: the highest rated,
//  - Trending: the most reviewed,
//  - Just landed: the newest.
// When the shop gets more products, the tabs will show more different ones with no change here.
const topFour = (sortId) => selectProducts(PRODUCTS, DEFAULT_FILTERS, '', sortId).slice(0, 4);

export const EDIT_PRODUCTS = {
  editors: topFour('rating'),
  trending: topFour('popular'),
  new: topFour('newest'),
};
