import accessoriesImage from '../../assets/categories/accessories.jpg';
import headphonesImage from '../../assets/categories/headphones.jpg';
import laptopsImage from '../../assets/categories/laptops.jpg';
import smartphonesImage from '../../assets/categories/smartphones.jpg';
import smartwatchesImage from '../../assets/categories/smartwatches.jpg';
import tabletsImage from '../../assets/categories/tablets.jpg';

// The shop catalogue with this slide's category filter already applied.
export const shopHref = (slide) => `/new-in?category=${encodeURIComponent(slide.label)}`;

/*
 * The six home-carousel slides, in order. Also read by the Shop dropdown, the department
 * boxes, Spotlight and The edit, which use `label`, `image` and `gradient`.
 *
 * - `color`: the category colour: light from the ring's centre, the label and the CTA arrow.
 * - `title`: lines of the big heading; `{ italic: '...' }` marks italic words.
 */
export const SLIDES = [
  {
    label: 'Smartphones',
    color: 'var(--color-cat-smartphones)',
    title: [['Pocket-sized'], [{ italic: 'flagships' }]],
    description: 'Flagship cameras, titanium frames, all-day silicon.',
    cta: 'Shop smartphones',
    image: smartphonesImage,
    gradient: ['var(--color-lavender)', '#a78bfa'],
  },
  {
    label: 'Laptops',
    color: 'var(--color-cat-laptops)',
    title: [['Silicon that ', { italic: 'thinks' }, ' faster']],
    description: 'Workstation power that still fits in a backpack.',
    cta: 'Shop laptops',
    image: laptopsImage,
    gradient: ['#0ea5e9', '#6366f1'],
  },
  {
    label: 'Headphones',
    color: 'var(--color-cat-headphones)',
    title: [['Silence'], [{ italic: 'engineered' }]],
    description: 'Quiet when you want it. Detail when you need it.',
    cta: 'Shop headphones',
    image: headphonesImage,
    gradient: ['#ec4899', '#f97316'],
  },
  {
    label: 'Smartwatches',
    color: 'var(--color-cat-smartwatches)',
    title: [['Time,'], [{ italic: 're-imagined' }]],
    description: 'Health sensors and notifications, on your wrist.',
    cta: 'Shop smartwatches',
    image: smartwatchesImage,
    gradient: ['#10b981', '#0ea5e9'],
  },
  {
    label: 'Tablets',
    color: 'var(--color-cat-tablets)',
    title: [['Canvas meets'], [{ italic: 'compute' }]],
    description: 'A sketchbook, a studio and a second screen.',
    cta: 'Shop tablets',
    image: tabletsImage,
    gradient: ['#f59e0b', '#ef4444'],
  },
  {
    label: 'Accessories',
    color: 'var(--color-cat-accessories)',
    title: [['The ', { italic: 'details' }, ' that matter']],
    description: 'Chargers, cables and everything in between.',
    cta: 'Shop accessories',
    image: accessoriesImage,
    gradient: ['#7c3aed', '#ec4899'],
  },
];
