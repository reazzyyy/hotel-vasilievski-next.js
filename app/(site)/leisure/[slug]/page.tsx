import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { Table } from '@shared/ui';
import { Gallery } from '@widgets/GallerySection/ui/Gallery';
import styles from './page.module.scss';
import { getLeisureItemsBySlug } from '@shared/api/bitrix/leisure';
import { TableSchema } from '@shared/ui/table';
import { parseTableFromHtml } from '@shared/ui/table';




export default async function LeisureDetailPage({ params }: { params: Promise<{ slug: string; }>; }) {
  const { slug } = await params;

  const LEISURE_DETAIL_DATA = await getLeisureItemsBySlug(slug);

  const table = parseTableFromHtml(String(LEISURE_DETAIL_DATA?.table?.TEXT));

  const TABLE_DATA = table && TableSchema.parse(table);

  const breadcrumbs = [...BREADCRUMBS_ITEMS,  {
    label: 'Досуг',
    href: '/leisure',
  }, {
    label: LEISURE_DETAIL_DATA?.title || '',
    href: `/leisure-detail/${slug}`,
  }];

  const images = LEISURE_DETAIL_DATA?.images?.map((img, index) => ({
    id: `img-${index}`,
    image: `https://main.hotel-vasilevsky.ru/${img}`,
    alt: `${LEISURE_DETAIL_DATA?.title}`,
  })) || [];
  
  return (
    <>
      <section className={styles['leisure-detail']}>
      <Breadcrumbs items={breadcrumbs} />
      <div className='container'>
        <h1 className={styles['leisure-detail__title']}>{LEISURE_DETAIL_DATA?.title}</h1>

        <div className={styles['leisure-detail__description']} dangerouslySetInnerHTML={{__html:String(LEISURE_DETAIL_DATA?.description)}}></div>

          {TABLE_DATA && <Table {...TABLE_DATA} />}

        </div>

      </section>

      <section className={styles['leisure-detail-gallery']}>
        <div className='container'> 

          <h2 className={styles['leisure-detail-gallery__subtitle']}>Фотогаллерея</h2>
          <Gallery images={images}></Gallery>
          
        </div>
      </section>
    </>
  );
}
