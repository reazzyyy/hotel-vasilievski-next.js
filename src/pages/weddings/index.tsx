import { HeroSection } from './ui/HeroSection';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';


export function WeddingsPage() {

  const breadcrumbs = [...BREADCRUMBS_ITEMS,
  {
    label: 'Ресторанный комплекс',
    href: '/complex',
  },
  {
    label: 'Свадьбы',
    href: '/weddings',
  }];
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <HeroSection />
    </>
  );
}
