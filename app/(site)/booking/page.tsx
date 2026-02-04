'use client';

import Script from 'next/script';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect } from 'react';

// Отслеживаем, был ли виджет уже инициализирован в этой сессии.
// При повторном переходе по клиентской навигации делаем полную перезагрузку.
let widgetInitialized = false;

function BookingContent() {
  const searchParams = useSearchParams();

  useEffect(() => {
    if (widgetInitialized) {
      // Повторный заход — скрипт уже загружен, виджет ломается. Делаем полную перезагрузку.
      window.location.reload();
    }
  }, []);

  return (
    <>
      <div
        id="book-widget"
        style={{
          minHeight: '600px',
          width: '100%',
          padding: '20px'
        }}
      ></div>

      <Script
        src="https://pms.frontdesk24.ru/onlineWidget/bookWidget.js"
        strategy="afterInteractive"
        onLoad={() => {
          if (typeof window !== 'undefined' && (window as Window & { FD24BookWidget?: unknown; }).FD24BookWidget) {
            try {
              const roomTypeId = searchParams?.get('roomTypeId') ?? undefined;
              (window as unknown as { FD24BookWidget: { createWidget: (a: string, b: string, c?: string) => void; }; }).FD24BookWidget.createWidget(
                'book-widget',
                '772F0121-1678-4D12-8844-1AE6393E6F0C',
                roomTypeId
              );
              widgetInitialized = true;
            } catch (error) {
              // eslint-disable-next-line no-console
              console.error('Ошибка инициализации FD24BookWidget:', error);
            }
          }
        }}
        onError={() => {
          // eslint-disable-next-line no-console
          console.error('Ошибка загрузки скрипта bookWidget.js');
        }}
      />
    </>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: '600px', width: '100%', padding: '20px' }} />}>
      <BookingContent />
    </Suspense>
  );
}
