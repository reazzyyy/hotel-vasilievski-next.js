import { GallerySection } from '@widgets/GallerySection/ui/GallerySection';
import { GALLERY_ITEMS } from '@widgets/GallerySection/model/types';

import { HeroSection } from './ui/HeroSection';
import { HERO } from './model/HeroSection/types';
import { EventsSection } from '../../widgets/Events/ui/EventsSection';
import { Button } from '@shared/ui';
import styles from './page.module.scss';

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
