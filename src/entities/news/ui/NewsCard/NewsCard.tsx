import { InfoCardProps } from '@shared/ui/InfoCard/model/types';
import styles from './NewsCard.module.scss';
import Image from 'next/image';

export function NewsCard(props: InfoCardProps) {
  return (
    <div className={styles.newsCard}>
      <Image key={props.id} src={props.images} alt="" width={415} height={300}></Image>
      <div className={styles.newsCard__info}>
        <p className={styles.date}>{props.date}</p>
        <h3 className={styles.title}>{props.title}</h3>
      </div>
    </div>
  );
}
