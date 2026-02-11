
import { Gallery } from '@/widgets/GallerySection';
import { RESTAURANT_IMAGES_DATA_ALL } from './model';
import { HeroSection } from './ui/HeroSection';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';

export function RestaurantPage() {
  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Ресторанный комплекс',
    href: '/complex',
  }, {
    label: 'Ресторан',
    href: '/restaurant',
  }];
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <HeroSection />
      <section>
        <div className='container'>
          <h2 className={'title'}>Фотогалерея</h2>
          <Gallery images={RESTAURANT_IMAGES_DATA_ALL} />
        </div>
      </section>
    </>
  );
}
