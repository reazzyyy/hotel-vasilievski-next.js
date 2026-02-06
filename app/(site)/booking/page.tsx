import { Suspense } from 'react';
import BookingPage from '@pages/booking';

export default function Booking() {
  return (
    <Suspense fallback={null}>
      <BookingPage />
    </Suspense>
  );
}
