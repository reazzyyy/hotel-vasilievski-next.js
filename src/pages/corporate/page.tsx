import styles from './page.module.scss';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { CORPORATE_CARDS_DATA, CORPORATE_GALLERY_DATA } from './model/types';
import { CorporateCards, CorporateGallery } from './model';

export default function CorporatePage() {
  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Корпоративный отдых',
    href: '/corporate',
  }];
  return (

      <section className={styles.corporate}>
        <div className='container'>
          <Breadcrumbs items={breadcrumbs} />
          <h1 className={styles['corporate__title']}>Корпоративный отдых</h1>
          <p className={styles['corporate__description']}>Парк-Отель «Васильевский» - идеальное место для проведения корпоративного мероприятия Вашей компании</p>

          <CorporateCards cards={CORPORATE_CARDS_DATA} />
          <CorporateGallery images={CORPORATE_GALLERY_DATA}/>
        </div>
      </section>
  );
}
