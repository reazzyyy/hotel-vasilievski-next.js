import styles from './page.module.scss';
import Image from 'next/image';
import { getPromotionBySlug } from '@shared/api/bitrix/promotion';
import { Button } from '@shared/ui';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import clsx from 'clsx';

export default async function PromotionDetailPage({ params }: { params: Promise<{ slug: string; }>; }) {
  const { slug } = await params;
  const promotion = await getPromotionBySlug(slug);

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
          <h1>{promotion?.title}</h1>
          <div className={styles.promotion__wrapper}>
            {promotion && (
              <>
                {(promotion?.subtitle || promotion?.description?.[0]) && (
                <div className={styles.promotion__content}>
                  {promotion.subtitle && <h3>{promotion?.subtitle}</h3>}

                  {promotion?.description.map((item) => (
                    <p key={item}>{item}</p>
                  ))}
                  {promotion?.highlight && <p className={styles.promotion__content__highlight}>{promotion?.highlight}</p>}
                  <Button link="/booking" variant="primary">Забронировать проживание</Button>
                </div>
                )}
                {promotion?.image && (
                <div className={styles.promotion__image}>
                    {promotion.image && (
                    <Image
                      src={'https://main.hotel-vasilevsky.ru/' + promotion?.image}
                        alt={promotion?.title}
                      width={850}
                      height={400}
                    />
                  )}
                </div>
                )}
              </>
            )}
          </div>
        </div>
      </section >
    </>
  );
}
