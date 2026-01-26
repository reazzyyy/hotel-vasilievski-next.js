import styles from './page.module.scss';
import { GallerySection } from '@widgets/GallerySection';
import { GALLERY_ITEMS_ALL } from './model';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';

const breadcrumbs = [...BREADCRUMBS_ITEMS, {
  label: 'Об отеле',
  href: '/about',
}, {
  label: 'Фотогалерея',
  href: '/gallery',
}];

export function GalleryPage() {

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <GallerySection images={GALLERY_ITEMS_ALL} className={styles.gallery} />
    </>
  );
}
