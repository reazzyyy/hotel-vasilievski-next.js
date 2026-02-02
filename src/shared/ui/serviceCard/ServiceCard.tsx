import styles from './ServiceCard.module.scss';
import type { ServiceCardProps } from './model';
import Image from 'next/image';
import Link from 'next/link';
import Button from '../button';
import clsx from 'clsx';

export function ServiceCard({ isMobile, variant, ...props }: ServiceCardProps) {
  const content = (
    <>
      <div className={styles['service-card-top']}>
        {props.topLeftBadge && (
          <div className={styles['service-card-top__badge']}>
            <Image src={props.topLeftBadge.icon} alt="" width={6} height={6} />
            <span>{props.topLeftBadge.text}</span>
          </div>
        )}
        {props.topRightBadge && (
          <div className={styles['service-card-top__date']}>
            <Image src={props.topRightBadge.icon} alt={props.topRightBadge.text} width={24} height={24} />
            <span>{props.topRightBadge.text}</span>
          </div>
        )}
      </div>

      {/* <div className={styles['service-card__image_wrapper']}> */}
      <Image
        className={styles['service-card__image']}
        src={'https://main.hotel-vasilevsky.ru' + props.images}
        alt={props.title}
        width={415}
        height={480}
      />
      {/* </div> */}

      {variant && <h3 className={styles['service-card__title']}>{props.title}</h3>}

      {!variant && <div className={styles['service-card__caption']}>
        <h3 className={styles['service-card__title']}>{props.title}</h3>
        <p className={styles['service-card__description']}>
          {props.serviseText}
        </p>

        {
          isMobile ? (
            <Button variant="primary">Узнать подробнее</Button>
          ) : (
            <Button variant="tertiary">Узнать подробнее</Button>
          )
        }

      </div>
      }
    </>
  );

  const cardClass = clsx(
    styles['service-card'],
    variant && styles[variant],
    props.className && props.className
  );

  if (props.href) {
    return <Link href={props.href} className={cardClass}>{content}</Link>;
  }

  return <div className={cardClass}>{content}</div>;
}
