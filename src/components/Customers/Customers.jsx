import { useRef, useState } from 'react';
import SectionLabel from '../SectionLabel/SectionLabel';
import { CUSTOMERS, CUSTOMERS_LABEL } from './customersData';
import styles from './Customers.module.css';

/**
 * "— customers": three customers stacked on the left, each a circle with the first letter of
 * their name and the name beside it. A big rounded box on the right shows the chosen customer's
 * review in big text. The first customer is chosen to begin with.
 */
export default function Customers() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);

  // Up/Down (or Left/Right) arrow keys move between customers, like a native tab list.
  function handleKeyDown(e, index) {
    const step = ['ArrowDown', 'ArrowRight'].includes(e.key) ? 1 : ['ArrowUp', 'ArrowLeft'].includes(e.key) ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + CUSTOMERS.length) % CUSTOMERS.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section className={styles.customers} aria-labelledby="customers-label">
      <div className={styles.inner}>
        <SectionLabel as="h2" id="customers-label">
          {CUSTOMERS_LABEL}
        </SectionLabel>

        <div className={styles.layout}>
          <div className={styles.tabs} role="tablist" aria-orientation="vertical" aria-label="Customers">
            {CUSTOMERS.map((customer, index) => (
              <button
                key={customer.name}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`customer-tab-${index}`}
                aria-selected={active === index}
                aria-controls="customer-panel"
                tabIndex={active === index ? 0 : -1}
                className={styles.tab}
                onClick={() => setActive(index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
              >
                <span className={styles.avatar} aria-hidden="true">
                  {customer.name.charAt(0)}
                </span>
                <span className={styles.name}>{customer.name}</span>
              </button>
            ))}
          </div>

          {/* `key` remounts the box on every change, which replays the fade-in. */}
          <figure
            key={active}
            id="customer-panel"
            role="tabpanel"
            aria-labelledby={`customer-tab-${active}`}
            className={styles.box}
          >
            {/* A big opening double quote above the comment. It is only decoration. */}
            <span className={styles.quoteMark} aria-hidden="true">
              {'“'}
            </span>
            <blockquote className={styles.review}>{CUSTOMERS[active].review}</blockquote>
          </figure>
        </div>
      </div>
    </section>
  );
}
