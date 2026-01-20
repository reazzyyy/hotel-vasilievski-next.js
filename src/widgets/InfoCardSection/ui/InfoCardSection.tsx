'use client';

import { useIsMobile } from '@shared/lib/hooks/useIsMobile';
import { CardInfo } from '@shared/ui/cardInfo/CardInfo';
import { Pagination } from '@features/Pagination';
import styles from './InfoCardSection.module.scss';
import type { InfoCardSectionProps } from '../model/types';

export default function InfoCardSection({ cards, title, searchParams }: InfoCardSectionProps) {
  const isMobile = useIsMobile(1100);

  if (isMobile === null) return null;

  const limit = isMobile ? 8 : 12;
  const visibleCards = cards.slice(0, limit);

  return (
    <section className={styles.section}>
      <div className="container">
        {title && <h1 className="title">{title}</h1>}

        <div className={styles.cards__container}>
          {visibleCards.map(card => (
            <CardInfo key={card.id} {...card} />
          ))}
        </div>

        <Pagination page={Number(searchParams?.page ?? 1)} total={cards.length} />
      </div>
    </section>
  );
}
