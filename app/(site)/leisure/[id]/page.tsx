import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { additionalServices } from '@shared/ui/table';
import { Table } from '@shared/ui';
import { GallerySection } from '@/widgets/GallerySection';
import { GALLERY_ITEMS } from '@/widgets/GallerySection';
import styles from './page.module.scss';




export default async function LeisureDetailPage({ params }: { params: Promise<{ id: string; }>; }) {
  const { id } = await params;

  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Досуг',
    href: '/leisure',
  }];

  breadcrumbs.push({
    label: id || '',
    href: `/leisure-detail/${id}`,
  });

  return (

    <section className={styles['leisure-detail']}>
      <Breadcrumbs items={breadcrumbs} />
      <div className='container'>
        <h1 className={styles['leisure-detail__title']}>Спортивные площадки</h1>
        <p className={styles['leisure-detail__description']}>Спортивные площадки с профессиональным покрытием - мини футбольное поле (размер поля - 20х40 м; размер ворот - 2х3 м), баскетбольная/волейбольная площадка, теннисный корт, мини гольф.</p>
        <Table {...additionalServices} />
        <GallerySection images={GALLERY_ITEMS} ></GallerySection>
      </div>


    </section>

  );
}
