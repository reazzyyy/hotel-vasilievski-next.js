'use client';

import Script from 'next/script';
import { useRouter } from 'next/router';

export default function BookingPage() {
  const router = useRouter();
  router.replace(router.pathname);
  return (
    <>
      <Script src="https://pms.frontdesk24.ru/onlineWidget/bookWidget.js" />
      <div id="book-widget"></div>
      <Script id="book-widget-script">
        {'FD24BookWidget.createWidget("book-widget", "772F0121-1678-4D12-8844-1AE6393E6F0C", undefined);'}
      </Script>
      <Script src="https://booking.b2clink.com/bookings/script/2319524263611591356" />
    </>
  );
}

