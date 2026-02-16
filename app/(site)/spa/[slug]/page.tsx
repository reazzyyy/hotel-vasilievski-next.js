import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { Gallery } from '@widgets/GallerySection';
import { getSeoMetadata } from '@shared/api/bitrix/seo';
import styles from './Page.module.scss';
import { getSpaBySlug } from '@/shared/api/bitrix/spa';
import type { Metadata } from 'next';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return getSeoMetadata(`/spa/${slug}`);
}

export default async function SpaDetailPage({ params }: Props) {
  const { slug } = await params;
  const DATA = await getSpaBySlug(slug);

  const GALLERY = DATA?.images;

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
        <div className={styles['spa-detail__description']} dangerouslySetInnerHTML={{ __html: String(DATA?.description) }}></div>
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

      <section>
        <div className='container'>
          <h2 className={'title'}>Фотогалерея</h2>
          {GALLERY ?
            <Gallery images={GALLERY} />
            : <div>Ничего не найдено</div>
          }
        </div>
      </section>


    </section>
  );
}
