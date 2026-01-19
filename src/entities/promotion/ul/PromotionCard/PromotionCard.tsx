import styles from './PromotionCard.module.scss';
import type { PromotionCardProps } from '../../model';
import Image from 'next/image';
import Link from 'next/link';

export function PromotionCard(props: PromotionCardProps) {
  return (
    <Link href={`/promotion/${props.id}`} className={styles['promotion-card']}>
      <div className={styles['promotion-card-top']}>
        {props.allInclusive && (
          <div className={styles['promotion-card-top__left']}>
            <Image src={'https://main.hotel-vasilevsky.ru/' + props.allInclusive.icon} alt={''} width={6} height={6} />
            <span>{props.allInclusive.text}</span>
          </div>
        )}
        <div className={styles['promotion-card-top__right']}>
          <Image
            src={'https://main.hotel-vasilevsky.ru/' + props.dateNumber.icon}
            alt={props.dateNumber.text}
            width={24}
            height={24}
          />
          <span>{props.dateNumber.text}</span>
        </div>
      </div>

      <Image
        className={styles['promotion-card-image']}
        src={'https://main.hotel-vasilevsky.ru/' + props.images}
        alt={props.title}
        width={415}
        height={480}
      />

      <h3 className={styles['promotion-card-bottom']}>{props.title}</h3>
    </Link>
  );
}
