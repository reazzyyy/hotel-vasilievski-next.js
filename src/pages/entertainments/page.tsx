import { HERO_IMAGES } from './model';
import { HeroSection } from './ui/HeroSection/HeroSection';
import styles from './page.module.scss';

export function EntertainmentsPage() {
  return <HeroSection {...HERO_IMAGES}></HeroSection>;

}
