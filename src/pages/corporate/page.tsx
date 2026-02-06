import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { CORPORATE_ABOUT_DATA, CORPORATE_CARDS_DATA, CORPORATE_OFFER_DATA } from './model/types';
import { CorporateCards, CorporateOffer, CorporateAbout } from './model';
import { Gallery } from '@widgets/GallerySection';
import { CORPORATE_IMAGES_DATA_ALL } from './model';


export default function CorporatePage() {
  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Корпоративный отдых',
    href: '/corporate',
  }];
  return (
          <>
          <Breadcrumbs items={breadcrumbs} />
          <CorporateCards cards={CORPORATE_CARDS_DATA} />
          <CorporateOffer images={CORPORATE_OFFER_DATA}/>
          <CorporateAbout props={CORPORATE_ABOUT_DATA}/>
          <section>
            <div className='container'>
            <h2 className={'title'}>Фотогаллерея</h2>
            <Gallery images={CORPORATE_IMAGES_DATA_ALL} />
            </div>
          </section>
          </>
  );  
}
