import {CardProps} from "@/shared/ui/cardInfo/model/types"
import styles from './cardInfo.module.scss'
import Image from 'next/image';
import clsx from 'clsx';

export function CardInfo({ imageSrc, date, title, className}: CardProps) {
  return (
    <div className={clsx(styles.card__info, className)}>
      <Image src={imageSrc} alt="" width={415} height={300}/>

      <div className={styles.content}>
        {date && <p className={styles.date}>{date}</p>}
        {title && <h3 className={styles.title}>{title}</h3>}
      </div>
    </div>
  );
}
