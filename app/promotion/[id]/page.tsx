import styles from './Page.module.scss';
import Image from 'next/image';
import { getBitrixPromotionById } from '@shared/api/bitrix/promotion';
import { Button } from '@shared/ui';

export default async function PromotionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const promotion = await getBitrixPromotionById(id);

  return (
    <section className={styles.promotion}>
      <div className="container">
        <h2>{id}</h2>
        {promotion && (
          <>
            <h1>{promotion?.title}</h1>
            <h2>{promotion?.subtitle}</h2>
            <div className={styles.promotion__content}>
              <div className={styles.promotion__content__right}>
                {promotion?.description.map((item) => (
                  <p key={item}>{item}</p>
                ))}
                {promotion?.highlight && <p className={styles.promotion__content__highlight}>{promotion?.highlight}</p>}
                <Button variant="primary">Забронировать проживание</Button>
              </div>
              <div className={styles.promotion__content__left}>
                {promotion?.image && (
                  <Image
                    src={'https://main.hotel-vasilevsky.ru/' + promotion?.image}
                    alt={promotion?.title || ''}
                    width={415}
                    height={480}
                  />
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
