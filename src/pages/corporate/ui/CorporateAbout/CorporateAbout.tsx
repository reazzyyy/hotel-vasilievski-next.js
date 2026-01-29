import { CorporateAboutProps } from '@pages/corporate/model/types';
import { CORPORATE_ABOUT_DATA } from '../../model';
import styles from './CorporateAbout.module.scss';
import Image from 'next/image';
import { Button } from '@shared/ui';
import clsx from 'clsx';


export function CorporateAbout({} : CorporateAboutProps) {
  const aboutData = CORPORATE_ABOUT_DATA;
  return (
      <section>
        <div className={clsx(styles['corporate-container'], 'container')}>
        {aboutData.map(card => (
            <div key={card.id} className={styles['corporate-about']}> 
              <div className={styles['corporate-about__group']}>
                <h3 className={styles['corporate-about__title']}>{card.title}</h3>
                <p className={styles['corporate-about__text']}>{card.description}</p>
                <p className={styles['corporate-about__text']}>{card.text}</p>
                <ul className={styles['corporate-about__list']}>
                {card.list.map((list, index) => (
                    <li key={index} className={styles['corporate-about__item']}>
                      <Image src={list.icon} alt='' width={36} height={36}></Image>
                      <p>{list.text}</p>
                    </li>
                ))}
                </ul>
                <Button href={'/about'} variant='primary' className={styles['corporate-about__button']}>Узнать больше об отеле</Button>
              </div>
              <Image src={card.image} alt={card.title} width={850} height={741} className={styles['corporate-about__image']}></Image>
          </div>
        ))}
      </div>
      </section>
  );
}
