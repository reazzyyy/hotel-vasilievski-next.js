import styles from './page.module.scss';
import { GallerySection, GALLERY_ITEMS } from '@widgets/GallerySection';
import { HeroSection } from './ui/HeroSection';
import { EventsSection } from '@widgets/EventsSection/';
import { Button } from '@shared/ui';
import { HERO } from './model';

export default function AboutPage() {
  return (
    <>
      <HeroSection {...HERO} />

      <GallerySection images={GALLERY_ITEMS}>
        <Button className={styles.btn} variant="primary" link="/gallery">
          Смотреть все фото отеля
        </Button>
      </GallerySection>

      <GallerySection images={GALLERY_ITEMS} />

      <EventsSection />
    </>
  );
}
