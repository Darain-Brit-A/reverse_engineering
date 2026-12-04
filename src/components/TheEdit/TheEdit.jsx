import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import formatRupees from '../../utils/formatRupees';
import { SLIDES } from '../HeroCarousel/carouselData';
import SectionLabel from '../SectionLabel/SectionLabel';
import { EDIT_LABEL, EDIT_PRODUCTS, EDIT_TABS, EDIT_TITLE } from './editData';
import styles from './TheEdit.module.css';

const gradientFor = (category) => SLIDES.find((slide) => slide.label === category)?.gradient ?? [];

/**
 * "— The edit": a title on the left and a pill of three tabs (Editor's picks, Trending,
 * Just landed) on the right. Below, four products that change with the chosen tab.
 */
export default function TheEdit() {
  const [activeTab, setActiveTab] = useState(EDIT_TABS[0].id);
  const tabRefs = useRef({});

  // Left/Right arrow keys move between tabs, like a native tab list.
  function handleKeyDown(e, index) {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = EDIT_TABS[(index + step + EDIT_TABS.length) % EDIT_TABS.length];
    setActiveTab(next.id);
    tabRefs.current[next.id]?.focus();
  }

  return (
    <section className={styles.edit} aria-labelledby="edit-label">
      <SectionLabel as="h2" id="edit-label">
        {EDIT_LABEL}
      </SectionLabel>

      <div className={styles.intro}>
        <h3 className={styles.title}>{EDIT_TITLE}</h3>

        <div className={styles.tabs} role="tablist" aria-label="Product lists">
          {EDIT_TABS.map((tab, index) => (
            <button
              key={tab.id}
              ref={(node) => {
                tabRefs.current[tab.id] = node;
              }}
              type="button"
              role="tab"
              id={`edit-tab-${tab.id}`}
              aria-selected={activeTab === tab.id}
              aria-controls="edit-panel"
              tabIndex={activeTab === tab.id ? 0 : -1}
              className={styles.tab}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* `key` remounts the list on every tab change, which replays its fade-in. */}
      <ul
        key={activeTab}
        id="edit-panel"
        role="tabpanel"
        aria-labelledby={`edit-tab-${activeTab}`}
        className={styles.grid}
      >
        {EDIT_PRODUCTS[activeTab].map((product) => {
          const [from, to] = gradientFor(product.category);
          return (
            <li key={product.id}>
              <Link to="/new-in" className={styles.card} data-cursor="view">
                <span className={styles.image} style={{ '--card-from': from, '--card-to': to }}>
                  {product.image && <img src={product.image} alt="" className={styles.photo} />}
                </span>
                <span className={styles.brand}>{product.brand}</span>
                <span className={styles.name}>{product.name}</span>
                <span className={styles.price}>{formatRupees(product.price)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
