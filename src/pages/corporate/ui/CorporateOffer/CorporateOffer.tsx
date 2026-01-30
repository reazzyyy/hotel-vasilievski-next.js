import { CorporateOfferProps } from '@pages/corporate/model/types';
import { CORPORATE_OFFER_DATA } from '../../model';
import styles from './CorporateOffer.module.scss';
import Image from 'next/image';
import { Button } from '@shared/ui';
import clsx from 'clsx';


export function CorporateOffer({images} : CorporateOfferProps) {
  const cardsData = CORPORATE_OFFER_DATA;
  return (
      <section>
      <div className={clsx(styles['corporate-container'], 'container')}>


        <div className={styles['corporate-special']}> 
            <h2 className={styles['corporate-special__title']}>Специальные условия</h2>
            <p className={styles['corporate-special__text']}>Предложение действует до 11 декабря 2025 г. (с понедельника по четверг) для групп от 30 персон. Скидки не суммируются</p>
            <p className={styles['corporate-special__text']}>Предложение не распространяется на ранее сделанные бронирования и специальные заезды (праздничные даты, каникулы)</p>
            <Button variant="tertiary" href='#' className={styles['corporate-special__button']}>Подать заявку</Button>
        </div>

        <div className={styles['corporate-offer']}>

        {cardsData.map(card => (
          <div key={card.id} className={styles['corporate-offer__item']}>
            <p className={styles['corporate-offer__text']}>{card.title}</p>
            <Image src={card.image} alt='' width={850} height={400}></Image>
          </div>
          
        ))}

        </div>
        </div>

      </section>
  );
}
