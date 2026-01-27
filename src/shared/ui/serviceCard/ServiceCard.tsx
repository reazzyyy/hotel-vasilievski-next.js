import styles from './ServiceCard.module.scss';
import type { ServiceCardProps } from './model';
import Image from 'next/image';
import Link from 'next/link';
import Button from '../button';

export function ServiceCard(props: ServiceCardProps) {
  const content = (
    <>
      <div className={styles['service-card-top']}>
        {props.topLeftBadge && (
          <div className={styles['service-card-top__left']}>
            <Image src={props.topLeftBadge.icon} alt={''} width={6} height={6} />
            <span>{props.topLeftBadge.text}</span>
          </div>
        )}
        {props.topRightBadge && (
          <div className={styles['service-card-top__right']}>
            <Image src={props.topRightBadge.icon} alt={props.topRightBadge.text} width={24} height={24} />
            <span>{props.topRightBadge.text}</span>
          </div>
        )}
      </div>

      <Image className={styles['service-card-image']} src={'https://main.hotel-vasilevsky.ru' + props.images} alt={props.title} width={415} height={480} />
      <div className={styles.services__caption}>
      <h3 className={styles['service-card-bottom']}>{props.title}</h3>
      <p className={styles.services__text}>{props.serviseText}</p>
      {/* <p className={styles.services__text}>Парк-отель приглашает на скоростной картинг с полной экипировкой, инструктажем и безопасной трассой.</p> */}
      <Button variant="tertiary">Узнать подробнее</Button>
      </div>
    </>
  );

  if (props.href) {
    return (
      <Link href={props.href} className={styles['service-card']}>
        {content}
      </Link>
    );
  }

  return <div className={styles['service-card']}>{content}</div>;
}
