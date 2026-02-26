import { HeroSection } from './ui/HeroSection/HeroSection';
import { Gallery } from '@widgets/GallerySection';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { getEntetainmentsPageGallery } from '@shared/api/bitrix/gallery';


export async function EntertainmentsPage() {
  const GALLERY = await getEntetainmentsPageGallery();

  const breadcrumbs = [...BREADCRUMBS_ITEMS,
  {
    label: 'Ресторанный комплекс',
    href: '/restaurant',
  },
  {
    label: 'Мероприятия ',
    href: '/restaurant/activity',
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
