
import { GallerySection } from '@/widgets/GallerySection';
import { GALLERY_ITEMS } from '@/widgets/GallerySection/model';
import { HeroSection } from './ui/HeroSection';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';

const breadcrumbs = [...BREADCRUMBS_ITEMS, {
  label: 'Ресторанный комплекс',
  href: '/complex',
}, {
  label: 'Ресторан',
  href: '/restaurant',
}];

export function RestaurantPage() {
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <HeroSection />
      <GallerySection images={GALLERY_ITEMS} />;
    </>
  );
}
