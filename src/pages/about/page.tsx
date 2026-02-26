import styles from './page.module.scss';
import { GallerySection } from '@widgets/GallerySection';
import { HeroSection } from './ui/HeroSection';
import { EventsSection } from '@widgets/EventsSection/';
import { Button } from '@shared/ui';
import { HERO } from './model';
import { BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { Breadcrumbs } from '@shared/ui/Breadcrumbs';
import { getAboutPageGallery } from '@shared/api/bitrix/gallery';

export default async function AboutPage() {
  const GALLERY = await getAboutPageGallery();

  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'О нас',
    href: '/company',
  }];


  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <HeroSection {...HERO} />
      {GALLERY &&
        <GallerySection items={GALLERY.items} tabs={GALLERY.tabs}>
          <Button className={styles.btn} variant="primary" link="/gallery">
            Смотреть все фото отеля
          </Button>
        </GallerySection>
      }

      <EventsSection />
    </>
  );
}
