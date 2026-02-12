import type { Metadata } from 'next';
import Script from 'next/script';
import type { ReactNode } from 'react';
import './globals.scss';

import { Header } from '@widgets/Header';
import { Footer } from '@widgets/Footer';
import { NavigationBottom } from '@widgets/HeaderBottomNavigation';
import { manrope, alice } from '@/shared/styles/fonts';
import 'swiper/css';
import 'swiper/css/pagination';

export const metadata: Metadata = {
  metadataBase: new URL(`${process.env.NEXT_PUBLIC_SITE_BASE_URL}`),
  title: 'Парк-Отель «Васильевский»',
  description: 'Официальный сайт базы отдыха «Парк-отель Васильевский» в Безенчукском районе. В нашем гостинично-ресторанном комплексе есть все для Вашего комфортного отдыха',
  openGraph: {
    title: 'Гостиница Парк-Отель «Васильевский» — загородный ресторанно-гостиничный комплекс в Самаре',
    description: 'Официальный сайт базы отдыха «Парк-отель Васильевский» в Безенчукском районе. В нашем гостинично-ресторанном комплексе есть все для Вашего комфортного отдыха',
    url: process.env.NEXT_PUBLIC_SITE_BASE_URL,
    type: 'article',
    images: '/app/icon0.svg',
  },
  icons: {
    icon: '/app/icon1.png',
    apple: '/app/apple-icon.png'
  },
  appleWebApp: {
    title: 'Парк-Отель «Васильевский»',
  },
  manifest: `${process.env.NEXT_PUBLIC_SITE_BASE_URL}public/_static/meta/manifest.json`,

};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const yandexMapsApiKey = process.env.NEXT_PUBLIC_YANDEX_MAPS_API_KEY || '';

  return (
    <html lang="ru" className={`${manrope.variable} ${alice.variable}`}>
      <body>
        <Script
          id="yandex-maps"
          src={`https://api-maps.yandex.ru/3.0/?apikey=${yandexMapsApiKey}&lang=ru_RU`}
          strategy="beforeInteractive"
        />
        <Script id="deploy-version" strategy="afterInteractive">
          {'console.log("Deploy version: 23.01.2026 14,41");'}
        </Script>
        <Header />
        <main>
          {children}

          <NavigationBottom />

        </main>
        <Footer />
      </body>
    </html>
  );
}
