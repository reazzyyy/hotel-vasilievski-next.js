
import { InfoCard } from '@shared/ui/InfoCard/InfoCard';
import { Pagination } from '@features/Pagination';
import styles from './InfoCardSection.module.scss';
import type { InfoCardSectionProps } from '../model';
import clsx from 'clsx';

export default function InfoCardSection({ cards, title, searchParams, path, className }: InfoCardSectionProps & { path: string; className?: string; }) {
  return (
    <section className={clsx(styles.section, className)}>
      <div className="container">
        {title && <h1 className="title">{title}</h1>}

        <div className={styles.cards__container}>
          {cards.map(card => (
            <InfoCard key={card.id} {...card} path={path} />
          ))}
        </div>

        <Pagination page={Number(searchParams?.page ?? 1)} total={cards.length} path={path} />
      </div>
    </section>
  );
}
