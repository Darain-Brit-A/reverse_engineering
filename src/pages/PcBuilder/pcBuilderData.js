// Part slots shown in the left sidebar, top to bottom.
// `position` is where the part sits in the assembled 3D build; `explode` is the
// direction it moves when the "Open up" slider is dragged.
export const SLOTS = [
  { id: 'processor', label: 'Processor', position: [0, 0.12, 0], explode: [0, 0.9, 0] },
  { id: 'motherboard', label: 'Motherboard', position: [0, 0, 0], explode: [0, 0, 0] },
  { id: 'memory', label: 'Memory', position: [1.3, 0.4, 0], explode: [1.2, 0.6, 0] },
  { id: 'graphics', label: 'Graphics card', position: [0, -0.6, 1], explode: [0, -0.6, 1.4] },
  { id: 'cooler', label: 'Cooler', position: [0, 0.6, 0], explode: [0, 2.6, 0] },
  { id: 'power', label: 'Power supply', position: [0, -1.8, 0], explode: [0, -1.4, 0] },
  { id: 'case', label: 'Case', position: [0, 0, -0.6], explode: [0, 0, -1.6] },
  { id: 'storage', label: 'Storage', position: [-1.3, -1, 0], explode: [-1.2, -0.4, 0] },
];

// Products per slot. Only processors exist so far; the other slots come later.
export const PRODUCTS = {
  processor: [
    {
      id: 'vertex-v5-8600',
      brand: 'VERTEX',
      name: 'Vertex V5 8600',
      specs: ['6 cores', 'Socket V7', '65 W'],
      price: 18900,
      watts: 65,
      stock: 60,
    },
    {
      id: 'vertex-v9-9900x',
      brand: 'VERTEX',
      name: 'Vertex V9 9900X',
      specs: ['12 cores', 'Socket V7', '140 W', 'Unlocked'],
      price: 44900,
      watts: 140,
      stock: 60,
    },
    {
      id: 'corex-c5-14500',
      brand: 'COREX',
      name: 'Corex C5 14500',
      specs: ['14 cores', 'Socket C17', '80 W'],
      price: 21900,
      watts: 80,
      stock: 60,
    },
    {
      id: 'corex-c9-14900k',
      brand: 'COREX',
      name: 'Corex C9 14900K',
      specs: ['14 cores', 'Socket C17', '180 W', 'Unlocked'],
      price: 52900,
      watts: 180,
      stock: 60,
    },
  ],
};

export function findProduct(slotId, productId) {
  return PRODUCTS[slotId]?.find((product) => product.id === productId);
}

export function formatRupees(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}
