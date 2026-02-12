import styles from './EventsSection.module.scss';
import Link from 'next/link';
import { Button, InfoCardsSlider } from '@shared/ui';
import { getEvents } from '@shared/api/bitrix/events';

export async function EventsSection() {
  const EVENTS_DATA = await getEvents();
  return (
    <section className={styles.promotion}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>События</h2>
        </div>
        <InfoCardsSlider cards={EVENTS_DATA} href='/events' />
        <Link href="/events">
          <Button className={`${styles.button} ${styles['events-sale-btn']}`} variant="primary">
            Смотреть все события
          </Button>
        </Link>
      </div>
    </section>
  );
}
