import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { CORPORATE_ABOUT_DATA, CORPORATE_CARDS_DATA, CORPORATE_GALLERY_DATA } from './model/types';
import { CorporateCards, CorporateGallery, CorporateAbout } from './model';
import { GallerySection, GALLERY_ITEMS } from '@widgets/GallerySection';

export default function CorporatePage() {
  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Корпоративный отдых',
    href: '/corporate',
  }];
  return (
          <>
          <Breadcrumbs items={breadcrumbs} />
          <CorporateCards cards={CORPORATE_CARDS_DATA} />
          <CorporateGallery images={CORPORATE_GALLERY_DATA}/>
          <CorporateAbout props={CORPORATE_ABOUT_DATA}/>
          <GallerySection images={GALLERY_ITEMS}/>
          </>
  );  
}
