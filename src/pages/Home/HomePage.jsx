import HeroCarousel from '../../components/HeroCarousel/HeroCarousel';
import Starfield from '../../components/Starfield/Starfield';
import TextMarquee from '../../components/TextMarquee/TextMarquee';
import WhyNexora from '../../components/WhyNexora/WhyNexora';
import styles from './HomePage.module.css';

export default function HomePage() {
  return (
    <div className={styles.home}>
      <Starfield />
      <HeroCarousel />
      <TextMarquee />
      <WhyNexora />
    </div>
  );
}
