import { IntroModalBannerProps } from '@entities/introModalBanner/model';
import styles from './IntroModalBannerCard.module.scss';
import Image from 'next/image';
import { Button } from '@shared/ui';

export function IntroModalBannerCard(props: IntroModalBannerProps & { onHandleClose: () => void; }) {


  return (
    <div className={styles['backup-card']}>
      <div className={styles['backup-card__image_wrapper']}>
        <Image
          key={props.id}
          src={process.env.NEXT_PUBLIC_SITE_BASE_URL + props.image}
          alt=""
          fill
        ></Image>
      </div>

      <div className={styles['backup-card__info']}>
        <h2 className={styles.title}>{props.title}</h2>

        <div className={styles.date}>
          <Image src={'/_static/modal-backup/calendar-days.svg'} alt="Иконка календаря" width={24} height={24} />
          <p className={styles.date__text}>{props.date.text}</p>
        </div>

        <h3 className={styles.subtitle}>{props.subTitle}</h3>

        <div className={styles.advantages}>
          {props.advantages.map((item: { icon: string; text: string; }, index: number) => (
            <div key={index} className={styles.advantages__item}>
              <Image src={process.env.NEXT_PUBLIC_SITE_BASE_URL + item.icon} alt={item.text} width={24} height={24} />
              <p className={styles.advantages__item_text}>{item.text}</p>
            </div>
          ))}
        </div>

        <div className={styles.price}>
          <h3 className={styles.price__title}>{props.price}</h3>
          <p className={styles.price__text}>{props.subText}</p>
          <Button onClick={props.onHandleClose} variant="primary" link="#fos2" className={styles.backup__button}>
            Забронировать
          </Button>
        </div>
      </div>
    </div>
  );
}
