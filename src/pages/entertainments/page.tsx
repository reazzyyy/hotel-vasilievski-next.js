import { HeroSection } from './ui/HeroSection/HeroSection';
import { GallerySection } from '@widgets/GallerySection';
import { GALLERY_ITEMS } from '@/widgets/GallerySection';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';

const breadcrumbs = [...BREADCRUMBS_ITEMS,
{
  label: 'Ресторанный комплекс',
  href: '/complex',
},
{
  label: 'Мероприятия ',
  href: '/entertainments',
}];

export function EntertainmentsPage() {
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <HeroSection />
      <GallerySection images={GALLERY_ITEMS} />
    </>
  );
}
