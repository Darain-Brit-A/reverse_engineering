import { useState } from 'react';
import { useCart } from '../../cart/CartContext';
import BuildSummary from '../../components/PcBuilder/BuildSummary';
import BuildViewer from '../../components/PcBuilder/BuildViewer';
import PartSlot from '../../components/PcBuilder/PartSlot';
import ProductCard from '../../components/PcBuilder/ProductCard';
import { PRODUCTS, SLOTS, findProduct } from './pcBuilderData';
import styles from './PcBuilderPage.module.css';

const MESSAGES = {
  idle: 'Choose a part for every slot',
  incomplete: 'Choose a part for every slot before adding to cart',
  added: 'PC added to cart',
};

export default function PcBuilderPage() {
  const [activeSlotId, setActiveSlotId] = useState(SLOTS[0].id);
  // Chosen product id per slot, e.g. { processor: 'vertex-v5-8600' }. One product per slot.
  const [build, setBuild] = useState({});
  const [explode, setExplode] = useState(0);
  const [status, setStatus] = useState('idle');
  const { addItem } = useCart();

  const activeSlot = SLOTS.find((slot) => slot.id === activeSlotId);
  const products = PRODUCTS[activeSlotId] ?? [];

  const chosenParts = SLOTS.filter((slot) => build[slot.id]).map((slot) => ({
    slot,
    product: findProduct(slot.id, build[slot.id]),
  }));
  const total = chosenParts.reduce((sum, { product }) => sum + product.price, 0);
  const watts = chosenParts.reduce((sum, { product }) => sum + product.watts, 0);

  function toggleProduct(productId) {
    setBuild((current) => {
      const next = { ...current };
      if (next[activeSlotId] === productId) delete next[activeSlotId];
      else next[activeSlotId] = productId;
      return next;
    });
    setStatus('idle');
  }

  function addToCart() {
    if (chosenParts.length !== SLOTS.length) {
      setStatus('incomplete');
      return;
    }
    // The whole build goes into the cart as one item, with its parts listed under the name.
    addItem({
      id: `pc-${chosenParts.map(({ product }) => product.id).join('+')}`,
      name: 'Custom PC build',
      brand: 'nexora',
      category: 'PC build',
      price: total,
      detail: chosenParts.map(({ slot, product }) => `${slot.label}: ${product.name}`).join(' · '),
    });
    setStatus('added');
  }

  function startAgain() {
    setBuild({});
    setExplode(0);
    setActiveSlotId(SLOTS[0].id);
    setStatus('idle');
  }

  return (
    <section className={styles.page} aria-labelledby="pc-builder-title">
      <header className={styles.intro}>
        <p className={styles.eyebrow}>Custom PC</p>
        <h1 id="pc-builder-title" className={styles.title}>
          Build your PC
        </h1>
      </header>

      <div className={styles.layout}>
        <aside className={styles.sidebar} aria-label="Parts">
          <ul className={styles.slotList}>
            {SLOTS.map((slot) => (
              <li key={slot.id}>
                <PartSlot
                  slot={slot}
                  chosen={findProduct(slot.id, build[slot.id])}
                  active={slot.id === activeSlotId}
                  onSelect={setActiveSlotId}
                />
              </li>
            ))}
          </ul>
        </aside>

        <div className={styles.products} aria-label={`${activeSlot.label} options`} role="group">
          {products.length > 0 ? (
            <ul className={styles.productGrid}>
              {products.map((product) => (
                <li key={product.id}>
                  <ProductCard
                    product={product}
                    selected={build[activeSlotId] === product.id}
                    onToggle={toggleProduct}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.empty}>{activeSlot.label} options are coming soon.</p>
          )}
        </div>

        <div className={styles.preview}>
          <BuildViewer parts={chosenParts} explode={explode} />
          <BuildSummary
            explode={explode}
            onExplodeChange={setExplode}
            watts={watts}
            total={total}
            message={MESSAGES[status]}
            onAddToCart={addToCart}
            onReset={startAgain}
          />
        </div>
      </div>
    </section>
  );
}
