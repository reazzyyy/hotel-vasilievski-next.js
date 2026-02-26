
import { Gallery } from '@/widgets/GallerySection';
import { HeroSection } from './ui/HeroSection';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { getRestaurantPageGallery } from '@shared/api/bitrix/gallery';

export async function RestaurantPage() {
  const GALLERY = await getRestaurantPageGallery();

  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Ресторанный комплекс',
    href: '/restaurant',
  }, {
    label: 'Ресторан',
    href: '/restaurant/restoran',
  }];
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <HeroSection />
      <section>
        <div className='container'>
          <h2 className={'title'}>Фотогалерея</h2>
          {GALLERY ?
            <Gallery images={GALLERY.items} />
            : <div>Ничего не найдено</div>
          }
        </div>
      </section>
    </>
  );
}
