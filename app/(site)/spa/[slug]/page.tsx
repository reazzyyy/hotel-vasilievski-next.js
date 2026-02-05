// import { SPA_DETAIL_DATA } from '@/pages/spa/model';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { Gallery } from '@widgets/GallerySection';
import styles from './Page.module.scss';
import { getSpaBySlug } from '@/shared/api/bitrix/spa';

export default async function SpaDetailPage({ params }: { params: Promise<{ slug: string; }>; }) {
  const { slug } = await params;
  // const DATA = SPA_DETAIL_DATA.find(item => item.id === slug);
  const DATA = await getSpaBySlug(slug);

  const SPA_DETAIL_IMAGES = DATA?.images;

  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Спа-центр',
    href: '/spa',
  }];

  breadcrumbs.push({
    label: DATA?.title || '',
    href: `/spa/${slug}`,
  });

  return (
        <section className={styles['spa-detail']}>
          <Breadcrumbs items={breadcrumbs} />
          <div className="container">
            <h1>{DATA?.title}</h1>
            <p className={styles['spa-detail__description']}>{DATA?.description}</p>
            {DATA?.card?.[0] ? (
              <div className={styles['spa-detail__card']}>
                <div className={styles['spa-detail__wrapper']}>
                  {DATA.card.map((item, index) =>
                    item.time && item.subtitle ? (
                      <div key={index} className={styles['spa-detail__item']}>
                        <div>
                          <p className={styles['spa-detail__time']}>{item.time}</p>
                          <p className={styles['spa-detail__text']}>{item.subtitle}</p>
                        </div>
                      </div>
                    ) : null
                  )}
                </div>

                {DATA.subtext && (
                  <p className={styles['spa-detail__subtext']}>
                    {DATA.subtext}
                  </p>
                )}
              </div>
            ) : null}
          </div>

          {DATA?.images && (
            <Gallery {...SPA_DETAIL_IMAGES}/>
          )}
          
        </section>
  );
}
