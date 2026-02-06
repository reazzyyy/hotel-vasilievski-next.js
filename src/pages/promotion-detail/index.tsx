import styles from './page.module.scss';
import Image from 'next/image';
import { getPromotionBySlug, getPromotions } from '@shared/api/bitrix/promotion';
import { Button, ServiceCardsSlider } from '@shared/ui';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import clsx from 'clsx';

export default async function PromotionDetailPage({ params }: { params: Promise<{ slug: string; }>; }) {
  const { slug } = await params;
  const promotion = await getPromotionBySlug(slug);
  const SIMILAR_PROMOTIONS = await getPromotions();

  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Акции',
    href: '/promotion',
  }, {
    label: promotion?.title || '',
    href: `/promotion/${slug}`,
  }];

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <section className={styles.promotion}>
        <div className={clsx('container', styles.promotion__container)}>
          <h1><div dangerouslySetInnerHTML={{__html:String(promotion?.title)}}></div></h1>
          <div className={styles.promotion__wrapper}>

          
              {promotion?.description?.[0].trim() && (
                <div className={styles.promotion__content}>
                  {promotion.description?.[0] && (
                    <div dangerouslySetInnerHTML={{__html:String(promotion?.description)}}>
                  </div>
                  )}
                  <Button link="/booking" variant="primary">Забронировать проживание</Button>
                </div>
              )}
                
                  <div className={styles.promotion__image}>
                    {promotion?.image && (
                      <Image
                        src={'https://main.hotel-vasilevsky.ru/' + promotion?.image}
                        alt={promotion?.title}
                        width={850}
                        height={400}
                      />
                    )}
                  </div>
        
          </div>
        </div>
      </section>
      <section className={styles.similar}>
        <div className="container">
          <h2 className={styles.similar__title}>Похожие акции</h2>
          <ServiceCardsSlider cards={SIMILAR_PROMOTIONS} href='/promotion' />
        </div>
      </section >
    </>
  );
}
