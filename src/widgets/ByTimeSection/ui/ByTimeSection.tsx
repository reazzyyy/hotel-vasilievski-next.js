import { ByTimeCard } from '@entities/byTime/ui/ByTimeCard/ByTimeCard';
import styles from './ByTimeSection.module.scss';
import { BY_TIME_SM } from '@entities/byTime/ui/ByTimeCard/type';
import type { ByTimeProps } from '@entities/byTime/ui/ByTimeCard/type';

export function ByTimeSection() {
  return (
    <section className={styles['by-time']}>
      <div className="container">
        <div className={styles['by-time-wrapper']}>
          <h2 className={styles['by-time-wrapper__title']}>Досуг</h2>

          <div className={styles['by-time-wrapper__cards']}>
            {BY_TIME_SM.map((card: ByTimeProps) => (
              <ByTimeCard {...card} key={card.id} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
