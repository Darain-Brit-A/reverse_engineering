// The six phrases that scroll across the home page. A sparkle symbol is placed between every two
// of them automatically. The team wrote "rupees 5,000"; it is shown with the rupee sign, like prices elsewhere.
const PHRASES = [
  '7 day replacement',
  'Ships in 24 hours',
  'No-cost EMI on cards',
  'Sealed manufacturer warranty',
  'Free express delivery over ₹5,000',
  'Genuine serial numbers',
];

export const MARQUEE_ROWS = [
  {
    // Top row: black text, moving right to left.
    words: PHRASES,
    // Seconds for one full loop: bigger = slower.
    duration: 45,
  },
  {
    // Bottom row: grey text, moving left to right, so text that leaves the top row at the left
    // seems to come back in from below. It repeats the same phrases in reverse order, so it is hidden
    // from screen readers (they read each phrase once, from the top row).
    words: [...PHRASES].reverse(),
    duration: 45,
    reverse: true,
    muted: true,
    decorative: true,
  },
];
