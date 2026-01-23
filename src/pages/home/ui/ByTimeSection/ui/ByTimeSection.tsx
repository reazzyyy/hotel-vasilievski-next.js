import styles from './ByTimeSection.module.scss';
import { ByTimeCard, BY_TIME_SM, ByTimeProps } from '@pages/home/ui/ByTimeSection/ui/ByTimeCard';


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
