import {CardProps} from "@/shared/ui/cardInfo/model/types"
import Image from 'next/image';
import clsx from 'clsx';
import styles from './CardInfo.module.scss';

export function CardInfo({
  id,
  images,
  title,
  date,
  className,
  onClick,
}: CardProps) {
  return (
    <div
      className={clsx(styles.card__info, className)}
      onClick={() => onClick?.(id)}
    >
      <Image src={images} alt={title || ''} width={415} height={300} />

      <div className={styles.content}>
        {date && <p className={styles.date}>{date}</p>}
        {title && <h3 className={styles.title}>{title}</h3>}
      </div>
    </div>
  );
}
