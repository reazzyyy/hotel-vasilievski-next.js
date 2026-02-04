import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { additionalServices } from '@shared/ui/table';
import { Table } from '@shared/ui';
import { Gallery } from '@/widgets/GallerySection/ui/Gallery';
import styles from './page.module.scss';
import { getLeisureItemsBySlug } from '@/shared/api/bitrix/leisure';



export default async function LeisureDetailPage({ params }: { params: Promise<{ slug: string; }>; }) {
  const { slug } = await params;
  

  const LEISURE_DETAIL_DATA = await getLeisureItemsBySlug(slug);



  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Досуг',
    href: '/leisure',
  }];

  breadcrumbs.push({
    label: slug || '',
    href: `/leisure-detail/${slug}`,
  });

  const images = LEISURE_DETAIL_DATA?.images?.map((img, index) => ({
    id: `img-${index}`,
    image: `https://main.hotel-vasilevsky.ru/${img}`,
    alt: `${LEISURE_DETAIL_DATA?.title}`,
    category: 'all',
  })) || [];
  
  

  return (
    <>
      <section className={styles['leisure-detail']}>
      <Breadcrumbs items={breadcrumbs} />
      <div className='container'>
        <h1 className={styles['leisure-detail__title']}>{LEISURE_DETAIL_DATA?.title}</h1>
        <p className={styles['leisure-detail__description']}>{LEISURE_DETAIL_DATA?.subtitle}</p>
        <Table {...additionalServices} /> 
      
      </div>


    </section>

    <section className={styles['leisure-detail-gallery']}>
        <h2 className={styles['leisure-detail-gallery__subtitle']}>Фотогаллерея</h2>
        <Gallery images={images}></Gallery>
    </section>
    </>
  );
}
