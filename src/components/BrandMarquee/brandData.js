import { EDIT_PRODUCTS } from '../TheEdit/editData';

export const BRANDS_LABEL = 'Authorized partner';

// Placeholder brand names (the team hasn't given the real partner list yet). They reuse the
// made-up brands from the sample products in "The edit", so no real company is named.
export const BRANDS = [...new Set(Object.values(EDIT_PRODUCTS).flat().map((product) => product.brand))];

// Seconds for one full loop: bigger = slower.
export const BRANDS_LOOP_SECONDS = 60;
