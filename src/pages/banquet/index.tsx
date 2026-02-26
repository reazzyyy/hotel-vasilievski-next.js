
import { Gallery } from '@/widgets/GallerySection';
import { HeroSection } from './ui';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { getBanquetPageGallery } from '@shared/api/bitrix/gallery';


export async function BanquetPage() {
  const GALLERY = await getBanquetPageGallery();
  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Ресторанный комплекс',
    href: '/restaurant',
  }, {
    label: 'Банкеты',
    href: '/restaurant/bankety',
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
