import BrandMarquee from '../../components/BrandMarquee/BrandMarquee';
import Customers from '../../components/Customers/Customers';
import Departments from '../../components/Departments/Departments';
import HeroCarousel from '../../components/HeroCarousel/HeroCarousel';
import LaunchBanner from '../../components/LaunchBanner/LaunchBanner';
import Starfield from '../../components/Starfield/Starfield';
import ServiceColumns from '../../components/ServiceColumns/ServiceColumns';
import Spotlight from '../../components/Spotlight/Spotlight';
import TextMarquee from '../../components/TextMarquee/TextMarquee';
import TheEdit from '../../components/TheEdit/TheEdit';
import WhyNexora from '../../components/WhyNexora/WhyNexora';
import WhyPoints from '../../components/WhyPoints/WhyPoints';
import styles from './HomePage.module.css';

export default function HomePage() {
  return (
    <div className={styles.home}>
      {/* Black "space" with stars: the hero with the 3D carousel and the outlined nexora. */}
      <div className={styles.space}>
        <Starfield />
        <HeroCarousel />
      </div>

      {/* From just below the outlined nexora, the page is white. */}
      <div className={styles.light}>
        <TextMarquee />
        <WhyNexora />
        <WhyPoints />
        <Departments />
        <TheEdit />
      </div>

      {/* Black again from the Spotlight section down to the footer. */}
      <Spotlight />

      {/* Full-width launch offer box under the Spotlight section. */}
      <LaunchBanner />

      {/* Four columns closed in by lines, between the launch box and the footer. */}
      <ServiceColumns />

      {/* "Authorized partner" band: outlined brand names scrolling right to left. */}
      <BrandMarquee />

      {/* Three customers, each with an initial circle and a two-line review. */}
      <Customers />
    </div>
  );
}
