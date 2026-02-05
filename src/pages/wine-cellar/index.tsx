
import { GallerySection } from '@/widgets/GallerySection';
import { GALLERY_ITEMS } from '@/widgets/GallerySection/model';
import { HeroSection } from './ui/HeroSection';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';

export function WineCellarPage() {
  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Ресторанный комплекс',
    href: '/complex',
  }, {
    label: 'Винный погреб',
    href: '/wine-cellar',
  }];
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <HeroSection />
      <GallerySection images={GALLERY_ITEMS} />;
    </>
  );
}
