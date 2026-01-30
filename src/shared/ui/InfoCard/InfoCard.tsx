import Link from 'next/link';
import Image from 'next/image';
import clsx from 'clsx';
import { InfoCardProps } from './model/';
import styles from './InfoCard.module.scss';

export function InfoCard({ id, slug, images, title, date, className, newTab, path }: InfoCardProps & { newTab?: boolean; path: string; className?: string; }) {
  return (
    <Link
      href={path + '/' + (slug || id)}
      className={clsx(styles.card__info, className)}
      target={newTab ? '_blank' : undefined}
      rel={newTab ? 'noopener noreferrer' : undefined}
    >
      <Image src={'https://main.hotel-vasilevsky.ru' + images} alt={title || ''} width={415} height={300} />
      <div className={styles.content}>
        {date && <p className={styles.date}>{date}</p>}
        {title && <h3 className={styles.title}>{title}</h3>}
      </div>
    </Link>
  );

}
