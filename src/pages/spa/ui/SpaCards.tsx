import styles from './SpaCards.module.scss';
import { SPA_IMAGES_DATA } from '../model';
import { ServiceCard } from '@shared/ui';

export function SpaCardsSection() {
  const card = SPA_IMAGES_DATA;
  return (
    <section className={styles.spa}>
      <div className="container">
        <h1 className={`title ${styles['spa__title']}`}>Спа-центр</h1>
        <div className={styles['spa__wrapper']}>
          {card.map((card) => (
              <ServiceCard
                key={card.id}
                id={card.id}
                title={card.title}
                images={card.images}
                href={`/spa/${card.id}`}
                className={styles['spa__card']}
              />
            ))}
          </div>
      </div>
    </section>
  );
}
