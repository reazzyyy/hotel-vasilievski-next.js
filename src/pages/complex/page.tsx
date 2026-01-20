import styles from './page.module.scss';
import { HeroSection } from './ui/HeroSection/HeroSection';
import { COMPLEX_CARD_DATA, HERO_DATA } from './model';
import { ComplexCards } from './ui/ComplexCards/ComplexCards';

export default function ComplexPage() {
  return (
    <>
      <HeroSection {...HERO_DATA} />

      <ComplexCards {...COMPLEX_CARD_DATA} />
    </>
  );
}
