// Six slides: each text on the left matches one image in the 3D ring.
// `headline` is the text shown on the left: plain strings, plus `{ italic: '...' }` for
// italic words. Slides without a headline show their `label` until the team gives the text.
// Placeholder cards for now. To use a real image, put the file in `public/carousel/`
// and set `image: '/carousel/<file>'`; the gradient is then only a fallback.
export const SLIDES = [
  { label: 'Smartphones', image: null, gradient: ['var(--color-lavender)', '#a78bfa'] },
  {
    label: 'Laptops',
    headline: ['Silicon that ', { italic: 'thinks' }, ' faster'],
    image: null,
    gradient: ['#0ea5e9', '#6366f1'],
  },
  { label: 'Headphones', image: null, gradient: ['#ec4899', '#f97316'] },
  { label: 'Smartwatches', image: null, gradient: ['#10b981', '#0ea5e9'] },
  { label: 'Tablets', image: null, gradient: ['#f59e0b', '#ef4444'] },
  { label: 'Accessories', image: null, gradient: ['#7c3aed', '#ec4899'] },
];
