
import { Gallery } from '@/widgets/GallerySection';
import { BANQUET_IMAGES_DATA_ALL } from './model';
import { HeroSection } from './ui';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';

export function BanquetPage() {
  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Ресторанный комплекс',
    href: '/complex',
  }, {
    label: 'Банкеты',
    href: '/banquet',
  }];
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <HeroSection />
      <section>
        <div className='container'>
          <h2 className={'title'}>Фотогалерея</h2>
          <Gallery images={BANQUET_IMAGES_DATA_ALL} />
        </div>
      </section>
    </>
  );
}
