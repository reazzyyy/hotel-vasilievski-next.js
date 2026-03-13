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
import Image from 'next/image';

export const metadata: Metadata = {
  metadataBase: new URL('https://hotel-vasilevsky.ru/'),
  title: 'Парк-Отель «Васильевский»',
  description: 'Официальный сайт базы отдыха «Парк-отель Васильевский» в Безенчукском районе. В нашем гостинично-ресторанном комплексе есть все для Вашего комфортного отдыха',
  openGraph: {
    title: 'Гостиница Парк-Отель «Васильевский» — загородный ресторанно-гостиничный комплекс в Самаре',
    description: 'Официальный сайт базы отдыха «Парк-отель Васильевский» в Безенчукском районе. В нашем гостинично-ресторанном комплексе есть все для Вашего комфортного отдыха',
    url: 'https://hotel-vasilevsky.ru/',
    type: 'article',
    images: '/app/icon0.svg',
  },
  icons: {
    icon: './icon1.png',
    apple: './apple-icon.png'
  },
  appleWebApp: {
    title: 'Парк-Отель «Васильевский»',
  },
  manifest: 'https://hotel-vasilevsky.ru/public/_static/meta/manifest.json',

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
        <Script id="yandex-metrika" strategy="afterInteractive" type="text/javascript">
          {`(function (d, w, c) {
            (w[c] = w[c] || []).push(function () {
              try {
                w.yaCounter13607444 = new Ya.Metrika({
                  id: 13607444,
                  clickmap: true,
                  trackLinks: true,
                  accurateTrackBounce: true,
                  webvisor: true
                });
              } catch (e) { }
            });

          var n = d.getElementsByTagName("script")[0],
          s = d.createElement("script"),
          f = function () {n.parentNode.insertBefore(s, n); };
          s.type = "text/javascript";
          s.async = true;
          s.src = "https://mc.yandex.ru/metrika/watch.js";

          if (w.opera == "[object Opera]") {
            d.addEventListener("DOMContentLoaded", f, false);
            } else {f(); }
        })(document, window, "yandex_metrika_callbacks");`}
        </Script>

        <noscript><div><Image src="https://mc.yandex.ru/watch/13607444" width={0} height={0} style={{ position: 'absolute', left: '-9999px' }} alt="" /></div></noscript>

        <Script
          id="yandex-maps"
          src={`https://api-maps.yandex.ru/3.0/?apikey=${yandexMapsApiKey}&lang=ru_RU`}
          strategy="afterInteractive"
        />
        <Script id="deploy-version" strategy="lazyOnload">
          {`console.log("Deploy version: ${new Date().toLocaleDateString()}");`}
        </Script>
        <Header />
        <main>
          {children}

          <NavigationBottom />

        </main>
        <Footer />

        <Script strategy="afterInteractive" type="text/javascript" src="https://simplegram.ru/uploads/widget.js"></Script>
        <Script id="simplegram-widget" strategy="lazyOnload" type="text/javascript">
          {'SimplegramWidget.init({bot_name: "hotel_vasilevsky_bot", form: "square", size: "md", text: "" });'}
        </Script>

        <style>
          {`
          @media (max-width: 768px) {
            .simplegram-widget {
                bottom: 80px;
              }
            }
          `}
        </style>
      </body>
    </html>
  );
}
