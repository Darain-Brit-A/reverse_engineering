import HeroCarousel from '../../components/HeroCarousel/HeroCarousel';
import Starfield from '../../components/Starfield/Starfield';
import TextMarquee from '../../components/TextMarquee/TextMarquee';
import styles from './HomePage.module.css';

export default function HomePage() {
  return (
    <div className={styles.home}>
      <Starfield />
      <HeroCarousel />
      <TextMarquee />
    </div>
  );
}
