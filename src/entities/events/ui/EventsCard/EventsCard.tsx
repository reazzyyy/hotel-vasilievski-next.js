// import { EventsCardProps } from '@entities/events/model/types';
import styles from './EventsCard.module.scss';
import Image from 'next/image';
import type { InfoCardProps } from '@shared/ui/InfoCard';


export function EventsCard(props: InfoCardProps) {
  return (
    <div className={styles.event}>
      <Image key={props.id} src={props.images} alt="" width={415} height={300}></Image>
      <div className={styles.event__info}>
        <p className={styles.date}>{props.date}</p>
        <h3 className={styles.title}>{props.title}</h3>
      </div>
    </div>
  );
}
