import styles from './PromotionCard.module.scss';
import type { PromotionCardProps } from '../../model';
import Image from 'next/image';

export function PromotionCard(props: PromotionCardProps) {
  return (
    <div className={styles['promotion-card']}>
      <div className={styles['promotion-card-top']}>
        {props.allInclusive && (
          <div className={styles['promotion-card-top__left']}>
            <Image src={props.allInclusive.icon} alt={''} width={6} height={6} />
            <span>{props.allInclusive.text}</span>
          </div>
        )}
        <div className={styles['promotion-card-top__right']}>
          <Image src={props.dateNumber.icon} alt={props.dateNumber.text} width={24} height={24} />
          <span>{props.dateNumber.text}</span>
        </div>
      </div>

      <Image className={styles['promotion-card-image']} src={props.images} alt={props.title} width={415} height={480} />

      <div className={styles['promotion-card-bottom']}>
        <span>{props.title}</span>
      </div>
    </div>
  );
}
