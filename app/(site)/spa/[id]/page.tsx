import { SPA_DETAIL_DATA } from '@/pages/spa/model';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { GallerySection } from '@/widgets/GallerySection'; 
import {GALLERY_ITEMS} from '@/widgets/GallerySection';
import styles from './Page.module.scss';


export default async function SpaDetailPage({ params }: { params: Promise<{ id: string; }>; }) {
  const { id } = await params;
  const DATA = SPA_DETAIL_DATA.find(item => item.id === id);

  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Спа-центр',
    href: '/spa',
  }];

  breadcrumbs.push({
    label: DATA?.title || '',
    href: `/spa/${id}`,
  });

  return (
    <>
      {DATA && (
        <section className={styles['spa-detail']}>
        <Breadcrumbs items={breadcrumbs} />
                <div className="container">
                        <h1>{DATA?.title}</h1>
                        <p className={styles['spa-detail__description']}>{DATA?.subtitle}</p>
                        <div className={styles['spa-detail__card']}>
                          <div className={styles['spa-detail__wrapper']}>
                            {DATA.card.map((item, index) => (
                              item.time && item.subtitle && (
                                <div key={index} className={styles['spa-detail__item']}>
                                  <div>
                                  <p className={styles['spa-detail__time']}>{item.time}</p>
                                  <p className={styles['spa-detail__text']}>{item.subtitle}</p>
                                  </div>
                                </div>
                              )
                            ))}
                          </div>
  
                          <p className={styles['spa-detail__subtext']}>
                            {DATA.subtext}
                          </p>
                        </div>
                      
                      </div>
  
          <GallerySection images={GALLERY_ITEMS} ></GallerySection>
        </section>
      )}
    </>
  );
}
