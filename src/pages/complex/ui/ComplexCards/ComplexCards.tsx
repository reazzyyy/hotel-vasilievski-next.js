import { ServiceCard } from '@shared/ui';
import { COMPLEX_CARD_DATA } from '@pages/complex/model';
import styles from './ComplexCards.module.scss';
import Button from '@shared/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { cookies } from 'next/headers';


export async function ComplexCards() {
  const isMobile = (await cookies()).get('isMobile')?.value === 'true';

  const items = COMPLEX_CARD_DATA;
  return (
    <>
      <section className={styles['composition']}>
        <div className="container">
          <h2 className={styles['composition__title']}>Что входит в комплекс</h2>

          <div className={styles['composition__wrapper']}>
            {items.map((item) => (
              <ServiceCard
                key={item.id}
                id={item.id}
                title={item.title}
                images={item.images}
                topRightBadge={item.topRightBadge}
                href={item.href}
                className={styles['composition__card']}
                isMobile={isMobile}
              />
            ))}
            <div className={`${styles['composition-more']} ${styles['composition__card']}`}>
              <h3 className={styles['composition-more__title']}>
                А еще у нас можно праздновать <span>свадьбы и мероприятия!</span>
              </h3>
              <p className={styles['composition-more__text']}>Узнайте больше об уникальных условиях и выгодных предложениях</p>
              <Link href="/complex/weddings">
                <Button variant="primary">
                  <div>
                    <Image
                      src="/_static/complex/white-popper.svg"
                      alt="Иконка развлечений"
                      width={24}
                      height={24}
                      className={styles['composition-more__image']}
                    />
                    Читать про свадьбы
                  </div>
                </Button>
              </Link>
              <Link href="/complex/entertainments">
                <Button variant="primary">
                  <div>
                    <Image
                      src="/_static/complex/white-diamond.svg"
                      alt="Иконка кольца"
                      width={24}
                      height={24}
                      className={styles.unical__image}
                    />
                    Узнать больше про мероприятия
                  </div>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
