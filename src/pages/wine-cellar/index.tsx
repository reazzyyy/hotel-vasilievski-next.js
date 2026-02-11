
import { Gallery } from '@/widgets/GallerySection';
import { WINE_CELLAR_IMAGES_DATA_ALL } from './model';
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
      <section>
        <div className='container'>
          <h2 className={'title'}>Фотогалерея</h2>
          <Gallery images={WINE_CELLAR_IMAGES_DATA_ALL} />
        </div>
      </section>
    </>
  );
}
