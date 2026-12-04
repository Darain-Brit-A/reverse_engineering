import HeroCarousel from '../../components/HeroCarousel/HeroCarousel';
import Starfield from '../../components/Starfield/Starfield';
import styles from './HomePage.module.css';

export default function HomePage() {
  return (
    <div className={styles.home}>
      <Starfield />
      <HeroCarousel />
    </div>
  );
}
