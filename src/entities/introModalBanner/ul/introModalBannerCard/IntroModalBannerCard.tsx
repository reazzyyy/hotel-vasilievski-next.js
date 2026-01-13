  import { IntroModalBannerProps } from '@entities/introModalBanner/model';
import styles from './IntroModalBannerCard.module.scss';
import Image from 'next/image';
import { Button } from '@shared/ui';

export function IntroModalBannerCard(props: IntroModalBannerProps) {
  return (
    <div className={styles.backupCard}>
      <Image
        key={props.id}
        src={props.images}
        alt=""
        className={styles.backupCard__image}
        width={804}
        height={616}
      ></Image>

      <div className={styles.backupCard__info}>
        <h2 className={styles.title}>{props.title}</h2>

        <div className={styles.date}>
          <Image src={props.date.icon} alt="" width={24} height={24} />
          <p className={styles.date__text}>{props.date.text}</p>
        </div>

        <h3 className={styles.subtitle}>{props.subTitle}</h3>

        <div className={styles.advantages}>
          {props.advantages.map((item, index) => (
            <div key={index} className={styles.advantages__item}>
              <Image src={item.icon} alt={item.text} width={24} height={24} />
              <p className={styles.advantages__item_text}>{item.text}</p>
            </div>
          ))}
        </div>

        <div className={styles.price}>
          <h3 className={styles.price__title}>{props.price}</h3>
          <p className={styles.price__text}>{props.subTitle}</p>
          <Button variant="primary" link="#" className={styles.backup__button}>
            Забронировать
          </Button>
        </div>
      </div>
    </div>
  );
}
