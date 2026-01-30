import { CorporateCardsProps } from '@pages/corporate/model/types';
import { CORPORATE_CARDS_DATA } from '../../model';
import styles from './CorporateCards.module.scss';
import Image from 'next/image';
import clsx from 'clsx';

export function CorporateCards({cards} : CorporateCardsProps) {
  const cardsData = CORPORATE_CARDS_DATA;
  return (
    <section className={styles['corporate-cards']}>
        <div className={clsx(styles['corporate-container'], 'container')}>
          <h1 className={styles['corporate-cards__title']}>Корпоративный отдых</h1>
          <p className={styles['corporate-cards__description']}>Парк-Отель «Васильевский» - идеальное место для проведения корпоративного мероприятия Вашей компании</p>
        <div className={styles['corporate-wrapper']}>
        {cardsData.map(card => (
          <a key={card.id} className={styles['corporate-card']} href={`${card.href}`}>
            <Image src={card.icon} alt='' width={48} height={48}></Image>
            <div className={styles['corporate-card__group']}>
              <h4 className={styles['corporate-card__title']}>{card.title}</h4>
              <p className={styles['corporate-card__text']}>{card.subtitle}</p>
            </div>
          </a>
        ))}
      </div>
      </div>
    </section>
  );
}
