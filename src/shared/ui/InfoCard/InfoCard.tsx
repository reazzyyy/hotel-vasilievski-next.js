import Link from 'next/link';
import Image from 'next/image';
import clsx from 'clsx';
import { InfoCardProps } from './model/';
import styles from './InfoCard.module.scss';

export function InfoCard({ id, slug, images, title, date, className, path }: InfoCardProps & { path: string; className?: string; }) {

  const src = images.startsWith('http') ? images : 'https://main.hotel-vasilevsky.ru' + images;
  return (
    <Link
      href={path + '/' + slug}
      className={clsx(styles.card__info, className)}
    >
      <Image src={src} alt={title || ''} width={415} height={300} />
      <div className={styles.content}>
        {date && <p className={styles.date}>{date}</p>}
        {title && <h3 className={styles.title}>{title}</h3>}
      </div>
    </Link>
  );

}
