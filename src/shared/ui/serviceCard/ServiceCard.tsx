import styles from './ServiceCard.module.scss';
import type { ServiceCardProps } from './model';
import Image from 'next/image';
import Link from 'next/link';

export function ServiceCard(props: ServiceCardProps) {
  const imageUrl = props.images.startsWith('http') ? props.images : `https://main.hotel-vasilevsky.ru/${props.images}`;
  
  const content = (
    <>
      <div className={styles['service-card-top']}>
        {props.topLeftBadge && (
          <div className={styles['service-card-top__left']}>
            <Image 
              src={props.topLeftBadge.icon.startsWith('http') ? props.topLeftBadge.icon : `https://main.hotel-vasilevsky.ru/${props.topLeftBadge.icon}`} 
              alt={''} 
              width={6} 
              height={6} 
            />
            <span>{props.topLeftBadge.text}</span>
          </div>
        )}
        {props.topRightBadge && (
          <div className={styles['service-card-top__right']}>
            <Image
              src={props.topRightBadge.icon.startsWith('http') ? props.topRightBadge.icon : `https://main.hotel-vasilevsky.ru/${props.topRightBadge.icon}`}
              alt={props.topRightBadge.text}
              width={24}
              height={24}
            />
            <span>{props.topRightBadge.text}</span>
          </div>
        )}
      </div>

      <Image
        className={styles['service-card-image']}
        src={imageUrl}
        alt={props.title}
        width={415}
        height={480}
      />

      <h3 className={styles['service-card-bottom']}>{props.title}</h3>
    </>
  );

  if (props.href) {
    return (
      <Link href={props.href} className={styles['service-card']}>
        {content}
      </Link>
    );
  }

  return (
    <div className={styles['service-card']}>
      {content}
    </div>
  );
}
