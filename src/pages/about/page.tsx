import styles from './page.module.scss';
import { GallerySection, GALLERY_ITEMS } from '@widgets/GallerySection';
import { HeroSection } from './ui/HeroSection';
import { EventsSection } from '@widgets/EventsSection/';
import { Button } from '@shared/ui';
import { HERO } from './model';
import { BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { Breadcrumbs } from '@shared/ui/Breadcrumbs';

export default function AboutPage() {
  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'О нас',
    href: '/about',
  }];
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
