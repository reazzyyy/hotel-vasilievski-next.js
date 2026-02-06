'use client';

import Script from 'next/script';
import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';

export default function BookingPage() {
  const router = useRouter();
  const pathname = usePathname();

  // Нельзя дергать router во время render (и `next/router` не работает в app router).
  // Если нужно "почистить" URL/сбросить состояние — делаем это только на клиенте.
  useEffect(() => {
    if (!pathname) return;
    router.replace(pathname);
  }, [router, pathname]);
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

