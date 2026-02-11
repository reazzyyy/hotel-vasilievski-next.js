import { Suspense } from 'react';
import BookingPage from '@pages/booking';
import styles from './Page.module.scss';

export default function Booking() {
  return (
    <section className={styles.booking}>
      <div className="container">
        <h1>Аренда коттеджей в Самарской области</h1>
        <Suspense fallback={null}>
          <BookingPage />
        </Suspense>
      </div>
    </section>
  );
}
