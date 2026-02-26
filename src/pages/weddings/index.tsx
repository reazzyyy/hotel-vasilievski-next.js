import { HeroSection } from './ui/HeroSection';
import { Gallery } from '@/widgets/GallerySection';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { getWeddingsPageGallery } from '@shared/api/bitrix/gallery';



export async function WeddingsPage() {
  const GALLERY = await getWeddingsPageGallery();


  const breadcrumbs = [...BREADCRUMBS_ITEMS,
  {
    label: 'Ресторанный комплекс',
    href: '/restaurant',
  },
  {
    label: 'Свадьбы',
    href: '/restaurant/wedding',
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
