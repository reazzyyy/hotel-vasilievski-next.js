'use client';

import Script from 'next/script';
import { useSearchParams } from 'next/navigation';
import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    FD24BookWidget?: any;
  }
}

export default function BookingWidget() {
  const searchParams = useSearchParams();
  const roomTypeId = searchParams?.get('roomTypeId');

  const initializedRef = useRef(false);

  useEffect(() => {
    if (!window.FD24BookWidget) return;

    const container = document.getElementById('book-widget');
    if (!container) return;

    // 💣 полностью сбрасываем DOM виджета
    container.innerHTML = '';

    window.FD24BookWidget.createWidget(
      'book-widget',
      '772F0121-1678-4D12-8844-1AE6393E6F0C'
    );

  }, [roomTypeId]);

  return (
    <>
      <div id="book-widget" />

      <Script
        src="https://pms.frontdesk24.ru/onlineWidget/bookWidget.js"
        strategy="afterInteractive"
        onLoad={() => {
          if (!window.FD24BookWidget) return;
          if (initializedRef.current) return;

          initializedRef.current = true;

          window.FD24BookWidget.createWidget(
            'book-widget',
            '772F0121-1678-4D12-8844-1AE6393E6F0C',
            undefined
          );

        }}
      />
    </>
  );
}
