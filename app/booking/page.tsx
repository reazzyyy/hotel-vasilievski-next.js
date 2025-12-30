'use client';

import Script from 'next/script';

export default function BookingPage() {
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
          if (typeof window !== 'undefined' && (window as any).FD24BookWidget) {
            try {
              (window as any).FD24BookWidget.createWidget(
                "book-widget",
                "772F0121-1678-4D12-8844-1AE6393E6F0C",
                undefined
              );
              console.log('✅ FD24BookWidget успешно инициализирован');
            } catch (error) {
              console.error('❌ Ошибка инициализации FD24BookWidget:', error);
            }
          } else {
            console.error('❌ FD24BookWidget не найден');
          }
        }}
        onError={(e) => {
          console.error('❌ Ошибка загрузки скрипта bookWidget.js:', e);
        }}
      />
    </>
  );
}