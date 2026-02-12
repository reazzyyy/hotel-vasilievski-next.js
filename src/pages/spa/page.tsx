import { getSpaPageGallery } from '@shared/api/bitrix/gallery';
import { SpaCardsSection } from './ui/SpaCards';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { GallerySection } from '@widgets/GallerySection';


export async function SpaPage() {
  const GALLERY = await getSpaPageGallery();

  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Спа-центр',
    href: '/spa',
  }];
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <SpaCardsSection />
      {GALLERY &&
        <GallerySection items={GALLERY.items} tabs={GALLERY.tabs} />}
    </>
  );
}
