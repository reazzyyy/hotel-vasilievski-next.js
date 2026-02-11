import { HeroSection } from './ui/HeroSection/HeroSection';
import { Gallery } from '@widgets/GallerySection';
import { HERO_IMAGES_DATA_ALL } from './model';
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
      <section>
        <div className='container'>
          <h2 className={'title'}>Фотогалерея</h2>
          <Gallery images={HERO_IMAGES_DATA_ALL} />
        </div>
      </section>
    </>
  );
}
