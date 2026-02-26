
import { Gallery } from '@/widgets/GallerySection';
import { HeroSection } from './ui/HeroSection';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { getWinePageGallery } from '@shared/api/bitrix/gallery';


export async function WineCellarPage() {
  const GALLERY = await getWinePageGallery();

  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Ресторанный комплекс',
    href: '/restaurant',
  }, {
    label: 'Винный погреб',
    href: '/restaurant/vinnyy-pogreb',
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
