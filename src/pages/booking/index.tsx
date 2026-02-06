'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { useSearchParams } from 'next/navigation';

export default function BookingPage() {
  const searchParams = useSearchParams();
  const roomTypeId = searchParams?.get('roomTypeId'); // <-- optional chaining

  useEffect(() => {
    const container = document.getElementById('book-widget');
    if (!container) return;

    container.innerHTML = '';

    if ((window as any).FD24BookWidget) {
      try {
        (window as any).FD24BookWidget.createWidget(
          'book-widget',
          '772F0121-1678-4D12-8844-1AE6393E6F0C',
          { roomTypeId }
        );
        console.log('✅ FD24BookWidget реинициализирован, roomTypeId:', roomTypeId);
      } catch (error) {
        console.error('❌ Ошибка при реинициализации FD24BookWidget:', error);
      }
    }
  }, [roomTypeId]);

  return (
    <>
      <div id="book-widget" />

      <Script
        src="https://pms.frontdesk24.ru/onlineWidget/bookWidget.js"
        strategy="afterInteractive"
        onLoad={() => {
          const container = document.getElementById('book-widget');
          if (!container) return;

          try {
            (window as any).FD24BookWidget.createWidget(
              'book-widget',
              '772F0121-1678-4D12-8844-1AE6393E6F0C',
              { roomTypeId }
            );
            console.log('✅ FD24BookWidget успешно инициализирован после загрузки скрипта, roomTypeId:', roomTypeId);
          } catch (error) {
            console.error('❌ Ошибка при инициализации FD24BookWidget после загрузки скрипта:', error);
          }
        }}
      />
    </>
  );
}
