'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';

export default function BookingPage() {
  const pathname = usePathname();

  useEffect(() => {
    // Сбрасываем контейнер виджета при каждом заходе на страницу
    const container = document.getElementById('book-widget');
    if (container) container.innerHTML = '';

    // Если скрипт уже загрузился, создаём виджет
    if ((window as any).FD24BookWidget) {
      // @ts-expect-error window.FD24BookWidget is not defined
      window.FD24BookWidget.createWidget(
        'book-widget',
        '772F0121-1678-4D12-8844-1AE6393E6F0C',
        undefined
      );
    }
  }, [pathname]); // срабатывает при любом переходе на /booking

  return (
    <>
      <div id="book-widget" />

      <Script
        src="https://pms.frontdesk24.ru/onlineWidget/bookWidget.js"
        strategy="afterInteractive"
      />
    </>
  );
}
