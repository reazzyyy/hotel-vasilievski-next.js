import styles from './page.module.scss';
import { GallerySection } from '@widgets/GallerySection';
import { getGallery } from '@shared/api/bitrix/gallery';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';

export async function GalleryPage() {
  const GALLERY = await getGallery();

  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Об отеле',
    href: '/company',
  }, {
    label: 'Фотогалерея',
    href: '/gallery',
  }];

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      {GALLERY &&
        <GallerySection items={GALLERY.items} tabs={GALLERY.tabs} className={styles.gallery} />}
    </>
  );
}
