import Link from 'next/link';
import Image from 'next/image';
import clsx from 'clsx';
import { CardProps } from './model/types';
import styles from './InfoCard.module.scss';

export function InfoCard({ id, images, title, date, className, href, onClick, newTab }: CardProps & { newTab?: boolean; }) {
  const content = (
    <>
      <Image src={'https://main.hotel-vasilevsky.ru' + images} alt={title || ''} width={415} height={300} />
      <div className={styles.content}>
        {date && <p className={styles.date}>{date}</p>}
        {title && <h3 className={styles.title}>{title}</h3>}
      </div>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={clsx(styles.card__info, className)}
        target={newTab ? '_blank' : undefined}
        rel={newTab ? 'noopener noreferrer' : undefined}
      >
        {content}
      </Link>
    );
  }

  return <div className={clsx(styles.card__info, className)} onClick={() => onClick?.(id)}>{content}</div>;
}
