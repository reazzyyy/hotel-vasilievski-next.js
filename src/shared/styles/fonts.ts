// app/fonts.ts
import localFont from 'next/font/local';

export const manrope = localFont({
  src: [
    {
      path: '../../../public/fonts/Manrope-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../../public/fonts/Manrope-Semibold.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../../../public/fonts/Manrope-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-manrope',
  display: 'swap',
});

export const alice = localFont({
  src: [
    {
      path: '../../../public/fonts/Alice-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
  ],
  variable: '--font-alice',
  display: 'swap',
});
