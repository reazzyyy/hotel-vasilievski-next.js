import styles from './ServiceCard.module.scss';
import type { ServiceCard } from './model';
import Image from 'next/image';
import Link from 'next/link';


import Button from '../button';

import clsx from 'clsx';

interface ServiceCardWithMobileProps extends ServiceCard {
  isMobile?: boolean;
}


export function ServiceCard({ isMobile, ...props }: ServiceCardWithMobileProps) {
  const content = (
    <>
      <div className={styles['service-card-top']}>
        {props.topLeftBadge && (
          <div className={styles['service-card-top__left']}>
            <Image src={'https://main.hotel-vasilevsky.ru' + props.topLeftBadge.icon} alt={''} width={6} height={6} />
            <span>{props.topLeftBadge.text}</span>
          </div>
        )}
        {props.topRightBadge && (
          <div className={styles['service-card-top__right']}>
            <Image src={'https://main.hotel-vasilevsky.ru' + props.topRightBadge.icon} alt={props.topRightBadge.text} width={24} height={24} />
            <span>{props.topRightBadge.text}</span>
          </div>
        )}
      </div>
      <div className={styles['service-image__wrapper']}>
        <Image className={styles['service-card-image']} src={'https://main.hotel-vasilevsky.ru' + props.images} alt={props.title} width={415} height={480} />
      </div>
      <div className={styles.services__caption}>
        <h3 className={styles['service-card-bottom']}>{props.title}</h3>
        <p className={styles.services__text}>Прозрачная вода, очищенная безопасными методами, а также противоток, имитирующим прибой</p>
        {isMobile ? (
          <Button link={props.href} variant="primary">Узнать подробнее</Button>
        ) : (
          <Button link={props.href} variant="tertiary">Узнать подробнее</Button>
        )}

      </div>
    </>
  );

  if (props.href) {
    return (

      <Link href={props.href} className={clsx(styles['service-card'], props.className && props.className)}>
        {content}
      </Link>
    );
  }

  return <div className={clsx(styles['service-card'], props.className && props.className)}>{content}</div>;
}
