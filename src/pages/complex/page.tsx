import styles from './page.module.scss';
import { HeroSection } from './ui/HeroSection/HeroSection';
import { HERO_DATA } from './model';
import { ComplexCards } from './ui/ComplexCards/ComplexCards';

export default function ComplexPage() {
  return (
    <>
      <HeroSection {...HERO_DATA} />

      <ComplexCards />
    </>
  );
}
