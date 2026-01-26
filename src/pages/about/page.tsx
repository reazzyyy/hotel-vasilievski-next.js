import styles from './page.module.scss';
import { GallerySection, GALLERY_ITEMS } from '@widgets/GallerySection';
import { HeroSection } from './ui/HeroSection';
import { EventsSection } from '@widgets/EventsSection/';
import { Button } from '@shared/ui';
import { HERO } from './model';
import { BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { Breadcrumbs } from '@shared/ui/Breadcrumbs';

const breadcrumbs = [...BREADCRUMBS_ITEMS, {
  label: 'О нас',
  href: '/about',
}];

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <HeroSection {...HERO} />

      <GallerySection images={GALLERY_ITEMS}>
        <Button className={styles.btn} variant="primary" link="/gallery">
          Смотреть все фото отеля
        </Button>
      </GallerySection>

      <EventsSection />
    </>
  );
}
