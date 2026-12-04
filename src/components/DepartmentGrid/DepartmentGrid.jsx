import { Link } from 'react-router-dom';
import { SLIDES } from '../HeroCarousel/carouselData';
import { SHOP_CATEGORIES } from '../Navbar/navData';
import styles from './DepartmentGrid.module.css';

// Each box reuses the matching home-carousel slide for its image (or placeholder gradient).
const slideFor = (label) => SLIDES.find((slide) => slide.label === label);

/**
 * Six rounded boxes in a bento layout. Their order is the order of SHOP_CATEGORIES:
 * the largest box is Smartphones, followed by Laptops, Headphones, Smartwatches, Tablets and Accessories.
 * Each box shows its number (1 to 6) above its name. The grid positions (large left box, two wide boxes on the right, three along the bottom)
 * are set per box in the CSS.
 */
export default function DepartmentGrid() {
  return (
    <ul className={styles.grid}>
      {SHOP_CATEGORIES.map((category, index) => {
        const slide = slideFor(category.label);
        return (
          <li key={category.label} className={styles.cell}>
            <Link
              to={category.to}
              className={styles.box}
              data-cursor="view"
              style={{ '--card-from': slide?.gradient[0], '--card-to': slide?.gradient[1] }}
            >
              {slide?.image && <img src={slide.image} alt="" className={styles.image} />}
              {/* The number (1 to 6, in the order of the boxes) sits above the name. */}
              <span className={styles.text}>
                <span className={styles.number} aria-hidden="true">
                  {index + 1}
                </span>
                <span className={styles.name}>{category.label}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
