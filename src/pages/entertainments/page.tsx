import { HeroSection } from './ui/HeroSection/HeroSection';
import { GallerySection } from '@widgets/GallerySection';
import { GALLERY_ITEMS } from '@/widgets/GallerySection';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';

export function EntertainmentsPage() {
  const breadcrumbs = [...BREADCRUMBS_ITEMS,
  {
    label: 'Ресторанный комплекс',
    href: '/complex',
  },
  {
    label: 'Мероприятия ',
    href: '/entertainments',
  }];
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <HeroSection />
      <GallerySection images={GALLERY_ITEMS} />
    </>
  );
}
