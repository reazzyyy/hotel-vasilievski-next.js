import { Suspense } from 'react';
import BookingPage from '@pages/booking';
import { getSeoMetadata } from '@shared/api/bitrix/seo';
import styles from './Page.module.scss';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata('/booking');
}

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
