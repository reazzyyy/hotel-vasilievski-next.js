import styles from './SpaCards.module.scss';
import { SPA_IMAGES_DATA } from '../model';
import { ServiceCard } from '@shared/ui';
import { getSpa } from '@/shared/api/bitrix/spa';
import { cookies } from 'next/headers';


export async function SpaCardsSection() {
  // const card = SPA_IMAGES_DATA;
  const isMobile = (await cookies()).get('isMobile')?.value === 'true';

  const cards = await getSpa();

  return (
    <section className={styles.spa}>
      <div className="container">
        <h1 className={`title ${styles['spa__title']}`}>Спа-центр</h1>
        <div className={styles['spa__wrapper']}>
          {cards.map((card) => (
            <ServiceCard
              key={card.id}
              id={card.id}
              title={card.title}
              images={card.images}
              href={`/spa/${card.slug}`}
              className={styles['spa__card']}
              isMobile={isMobile}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
