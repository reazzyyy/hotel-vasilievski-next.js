'use client';
import Script from 'next/script';

export default function FD24Widget() {
  return (
    <Script
      src="https://pms.frontdesk24.ru/onlineWidget/startWidget.js"
      strategy="lazyOnload"
      onLoad={() => {
        if (typeof window !== 'undefined' && (window as any).FD24StartWidget) {
          // Формируем полный URL для страницы с результатами поиска
          const searchResultsUrl = `${window.location.origin}/booking`;
      
          (window as any).FD24StartWidget.createWidget(
            'start-widget',
            '772F0121-1678-4D12-8844-1AE6393E6F0C',
            undefined,
            searchResultsUrl, // URL страницы с результатами поиска
          );
        }
      }}
    />
  );
}



