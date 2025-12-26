import { ModalBackupProps } from '@entities/modalBackup/model';
import styles from './ModalBackupCard.module.scss';
import Image from 'next/image';
import { Button } from '@shared/ui';

export function ModalBackupCard(props: ModalBackupProps) {
  return (
    <div className={styles.backupCard}>
      <Button variant="icon" className={styles.backupCard__close}>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={styles.iconSvg}
        >
          <rect x="4" y="11" width="16" height="2" fill="currentColor" className={styles.horizontalLine} />
          <rect x="11" y="4" width="2" height="16" fill="currentColor" className={styles.verticalLine} />
        </svg>
      </Button>

      <Image key={props.id} src={props.images} alt="" width={804} height={616}></Image>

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
