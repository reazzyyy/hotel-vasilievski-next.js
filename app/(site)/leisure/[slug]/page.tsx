import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { Table } from '@shared/ui';
import { Gallery } from '@widgets/GallerySection/ui/Gallery';
import { getSeoMetadata } from '@shared/api/bitrix/seo';
import styles from './page.module.scss';
import { getLeisureItemsBySlug } from '@shared/api/bitrix/leisure';
import { TableSchema } from '@shared/ui/table';
import { parseTableFromHtml } from '@shared/ui/table';
import type { Metadata } from 'next';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return getSeoMetadata(`/leisure/${slug}`);
}

export default async function LeisureDetailPage({ params }: Props) {
  const { slug } = await params;

  const LEISURE_DETAIL_DATA = await getLeisureItemsBySlug(slug);

  const table = parseTableFromHtml(String(LEISURE_DETAIL_DATA?.table?.TEXT));

  const TABLE_DATA = table && TableSchema.parse(table);

  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Досуг',
    href: '/leisure',
  }, {
    label: LEISURE_DETAIL_DATA?.title || '',
    href: `/leisure-detail/${slug}`,
  }];

  const images = LEISURE_DETAIL_DATA?.images?.map((image, index) => ({
    id: index,
    image,
    alt: `${LEISURE_DETAIL_DATA?.title}`,
  })) || [];

  return (
    <>
      <section className={styles['leisure-detail']}>
        <Breadcrumbs items={breadcrumbs} />
        <div className='container'>
          <h1 className={styles['leisure-detail__title']}>{LEISURE_DETAIL_DATA?.title}</h1>

          <div className={styles['leisure-detail__description']} dangerouslySetInnerHTML={{ __html: String(LEISURE_DETAIL_DATA?.description) }}></div>

          {LEISURE_DETAIL_DATA?.card?.[0] ? (
          <div className={styles['leisure-detail__card']}>
            <div className={styles['leisure-detail__wrapper']}>
              {LEISURE_DETAIL_DATA.card.map((item, index) =>
                item.time && item.subtitle ? (
                  <div key={index} className={styles['leisure-detail__item']}>
                    <div>
                      <p className={styles['leisure-detail__time']}>{item.time}</p>
                      <p className={styles['leisure-detail__text']}>{item.subtitle}</p>
                    </div>
                  </div>
                ) : null
              )}
            </div>

            {LEISURE_DETAIL_DATA.subtext && (
              <p className={styles['leisure-detail__subtext']}>
                {LEISURE_DETAIL_DATA.subtext}
              </p>
            )}
          </div>
        ) : null}

          {TABLE_DATA && <Table {...TABLE_DATA} />}

        </div>

      </section>

      <section className={styles['leisure-detail-gallery']}>
        <div className='container'>

          <h2 className={styles['leisure-detail-gallery__subtitle']}>Фотогалерея</h2>
          <Gallery images={images}></Gallery>

        </div>
      </section>
    </>
  );
}
