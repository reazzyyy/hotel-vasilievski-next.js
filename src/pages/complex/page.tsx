import styles from './page.module.scss';
import { HeroSection } from './ui/HeroSection';
import { HERO_DATA } from './model';

export default function ComplexPage() {
  return (
    <>
      <HeroSection {...HERO_DATA} />
    </>
  );
}
