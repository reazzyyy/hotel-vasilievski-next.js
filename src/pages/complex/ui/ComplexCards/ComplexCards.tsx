import { ServiceCard, ServiceCardProps } from '@shared/ui';
import { COMPLEX_CARD_DATA } from '@pages/complex/model';
import styles from './ComplexCards.module.scss';
import Button from '@shared/ui/button';
import Image from 'next/image';
import Link from 'next/link';

export function ComplexCards() {
  const items = COMPLEX_CARD_DATA;
  return (
    <>
      <section className={styles['complex-cards']}>
        <div className="container">
          <h2 className={styles.title}>Что входит в комплекс</h2>

          <div className={styles['complex-cards__wrapper']}>
            {items.map((item) => (
              <ServiceCard
                key={item.id}
                id={item.id}
                title={item.title}
                images={item.images}
                topRightBadge={item.topRightBadge}
              />
            ))}
            <div className={styles.unical}>
              <h3 className={styles.unical__title}>
                А еще у нас можно праздновать <span>свадьбы и мероприятия!</span>
              </h3>
              <p className={styles.unical__text}>Узнайте больше об уникальных условиях и выгодных предложениях</p>
              <Link href="/wedding">
                <Button variant="primary">
                  <div>
                    <Image
                      src="/_static/complex/white-popper.svg"
                      alt="Иконка развлечений"
                      width={24}
                      height={24}
                      className={styles.unical__image}
                    />
                    Читать про свадьбы
                  </div>
                </Button>
              </Link>
              <Link href="/sevents">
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
