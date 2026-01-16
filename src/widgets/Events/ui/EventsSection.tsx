import { EventsSlider } from '@entities/events/ui/EventsSlider/EventsSlider';
import { EVENTS_DATA_SM } from '@entities/events/model';
import styles from './EventsSection.module.scss';
import { Button } from '@shared/ui';
import Link from 'next/link';

export function EventsSection() {
  return (
    <section className={styles.promotion}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>События</h2>
        </div>
        <EventsSlider cards={EVENTS_DATA_SM} />
        <Link href="/events">
          <Button className={`${styles.button} ${styles['events-sale-btn']}`} variant="primary">
            Смотреть все события
          </Button>
        </Link>
      </div>
    </section>
  );
}
