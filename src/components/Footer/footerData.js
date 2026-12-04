// Footer link columns. `to` is a React Router page; `href` is a placeholder until that page exists.
export const FOOTER_COLUMNS = [
  {
    title: 'Shop',
    links: [
      { label: 'Smartphone', href: '#smartphones' },
      { label: 'Laptops', href: '#laptops' },
      { label: 'Headphones', href: '#headphones' },
      { label: 'Smartwatches', href: '#smartwatches' },
      { label: 'Tablets', href: '#tablets' },
      { label: 'Accessories', href: '#accessories' },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Profile', href: '#profile' },
      { label: 'Order', href: '#orders' },
      { label: 'Wishlist', href: '#wishlist' },
      { label: 'Cart', href: '#cart' },
      { label: 'Sign in', href: '#sign-in' },
      { label: 'Create account', href: '#create-account' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#about' },
      { label: 'Contact', href: '#contact' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Offers', to: '/offers' },
    ],
  },
];

export const CONTACT = {
  address: 'NEXORA HQ, Koramangala, Banglore 560034',
  phone: '+91 1800-NEXORA',
  phoneHref: 'tel:+911800639672', // NEXORA on a phone keypad = 639672
  email: 'support@nexora.com',
};

export const SOCIAL_LINKS = [
  { label: 'Instagram', href: '#instagram', icon: 'instagram' },
  { label: 'Twitter', href: '#twitter', icon: 'twitter' },
  { label: 'YouTube', href: '#youtube', icon: 'youtube' },
  { label: 'LinkedIn', href: '#linkedin', icon: 'linkedin' },
];
