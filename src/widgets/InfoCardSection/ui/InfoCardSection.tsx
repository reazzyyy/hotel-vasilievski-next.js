
import { InfoCard } from '@shared/ui/InfoCard/InfoCard';
import { Pagination } from '@features/Pagination';
import styles from './InfoCardSection.module.scss';
import type { InfoCardSectionProps } from '../model';

export default function InfoCardSection({ cards, title, searchParams, path }: InfoCardSectionProps & { path: string; }) {
  return (
    <section className={styles.section}>
      <div className="container">
        {title && <h1 className="title">{title}</h1>}

        <div className={styles.cards__container}>
          {cards.map(card => (
            <InfoCard key={card.id} {...card} path={path} />
          ))}
        </div>

        <Pagination page={Number(searchParams?.page ?? 1)} total={cards.length} />
      </div>
    </section>
  );
}
