// 'use client';

// import React, { useEffect, useMemo, useState } from 'react';
// import type { YMapLocationRequest } from '@yandex/ymaps3-types';

// import type { MapCenterType } from '../model';

// import styles from './Map.module.scss';
// import clsx from 'clsx';

// export function Map({ children }: { children?: React.ReactNode; }) {
//   const [mapCenter, setMapCenter] = useState<MapCenterType>([49.290129, 53.140468]);

//   // Обновление координат центра при изменении размера окна
//   useEffect(() => {
//     const updateMapCenter = () => {
//       if (window.innerWidth <= 768) {
//         setMapCenter([49.300814, 53.133744]);
//       } else {
//         setMapCenter([49.290129, 53.140468]);
//       }
//     };

//     // Устанавливаем начальное значение
//     updateMapCenter();

//     // Добавляем обработчик изменения размера окна
//     window.addEventListener('resize', updateMapCenter);

//     // Очистка при размонтировании
//     return () => {
//       window.removeEventListener('resize', updateMapCenter);
//     };
//   }, []);

//   const MAP_MARKER_CENTER: [number, number] = [49.299536, 53.14014]; // [lng, lat]

//   const [MapComponent, setMapComponent] = useState<React.ComponentType | null>(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     let mounted = true;

//     async function loadMap() {
//       try {
//         // Ждем загрузки скрипта ymaps3
//         const checkYmaps = () => {
//           return new Promise((resolve) => {
//             // Проверяем, загружен ли скрипт
//             const script = document.querySelector('script[src*="api-maps.yandex.ru"]');
//             if (!script) {
//               console.warn('Скрипт Яндекс.Карт не найден в DOM');
//             }

//             if ((window as any).ymaps3) {
//               console.log('ymaps3 найден сразу');
//               resolve(true);
//               return;
//             }

//             // Проверяем каждые 100ms в течение 15 секунд
//             let attempts = 0;
//             const maxAttempts = 150;
//             const interval = setInterval(() => {
//               attempts++;
//               if ((window as any).ymaps3) {
//                 console.log(`ymaps3 загружен после ${attempts * 100}ms`);
//                 clearInterval(interval);
//                 resolve(true);
//               } else if (attempts >= maxAttempts) {
//                 console.error(`ymaps3 не загружен после ${maxAttempts * 100}ms. Проверьте API ключ и консоль браузера на ошибки.`);
//                 clearInterval(interval);
//                 resolve(false);
//               }
//             }, 100);
//           });
//         };

//         const isLoaded = await checkYmaps();

//         if (!isLoaded) {
//           const apiKey = process.env.NEXT_PUBLIC_YANDEX_MAPS_API_KEY;
//           throw new Error(
//             `Не удалось загрузить Яндекс.Карты. ${apiKey ? `API ключ: ${apiKey.substring(0, 8)}...` : 'API ключ не найден. Проверьте переменную окружения NEXT_PUBLIC_YANDEX_MAPS_API_KEY.'}`
//           );
//         }

//         if (!mounted) return;

//         const ymaps3 = (window as any).ymaps3;

//         // Ждем, пока ymaps3 будет готов
//         await ymaps3.ready;

//         // For each object in the JS API, there is a React counterpart
//         // To use the React version of the API, include the module @yandex/ymaps3-reactify
//         const ymaps3React = await ymaps3.import('@yandex/ymaps3-reactify');

//         const ReactDOM = await import('react-dom');

//         const reactify = ymaps3React.reactify.bindTo(React, ReactDOM.default);
//         const { YMap, YMapDefaultSchemeLayer, YMapDefaultFeaturesLayer, YMapMarker } = reactify.module(ymaps3);

//         if (!mounted) return;

//         setMapComponent(() => {
//           return function MapInner() {
//             const location = useMemo<YMapLocationRequest>(() => ({
//               center: MAP_MARKER_CENTER,
//               zoom: 15,
//             }), []);

//             return (
//               <YMap location={location} showScaleInCopyrights={true}>
//                 <YMapDefaultSchemeLayer />
//                 <YMapDefaultFeaturesLayer />
//                 <YMapMarker coordinates={MAP_MARKER_CENTER}>
//                   <img src="/_static/map-bullet.svg" alt="Marker" width={85} height={128} />
//                 </YMapMarker>
//               </YMap>
//             );
//           };
//         });

//         setIsLoading(false);
//       } catch (err) {
//         if (!mounted) return;
//         console.error('Ошибка загрузки карты:', err);
//         setError(err instanceof Error ? err.message : 'Ошибка загрузки карты');
//         setIsLoading(false);
//       }
//     }

//     loadMap();

//     return () => {
//       mounted = false;
//     };
//   }, [mapCenter]);

//   if (error) {
//     return (
//       <div className={clsx(styles.map)}>
//         <div style={{ padding: '20px', textAlign: 'center', color: 'red' }}>{error}</div>
//         {children}
//       </div>
//     );
//   }

//   if (isLoading || !MapComponent) {
//     return (
//       <div className={clsx(styles.map)}>
//         <div style={{ padding: '20px', textAlign: 'center' }}>Загрузка карты...</div>
//         {children}
//       </div>
//     );
//   }

//   return (
//     <div className={clsx(styles.map)}>
//       <MapComponent />
//       {children}
//     </div>
//   );
// }


'use client';
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import type { ReactifiedModule } from '@yandex/ymaps3-types/reactify/reactify';
import type { LngLat, YMapLocationRequest } from '@yandex/ymaps3-types';
import styles from './Map.module.scss';
import { Button } from '@/shared/ui';
import Image from 'next/image';
import { Suspense } from 'react';
import { useIsMobile } from '@shared/lib';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ReactifiedApi = ReactifiedModule<any>;

type Ymaps3Global = {
  import: (id: string) => Promise<{ reactify: unknown }>;
  ready: Promise<void>;
  [key: string]: unknown;
};

function getYmaps3WhenReady(): Promise<Ymaps3Global> {
  return new Promise<Ymaps3Global>((resolve, reject) => {
    const win = typeof window !== 'undefined' ? (window as unknown as { ymaps3?: Ymaps3Global }) : null;
    if (win?.ymaps3) {
      resolve(win.ymaps3);
      return;
    }
    let attempts = 0;
    const maxAttempts = 150; // 15 sec
    const id = setInterval(() => {
      attempts++;
      const ym = typeof window !== 'undefined' ? (window as unknown as { ymaps3?: Ymaps3Global }).ymaps3 : undefined;
      if (ym) {
        clearInterval(id);
        resolve(ym);
      } else if (attempts >= maxAttempts) {
        clearInterval(id);
        reject(new Error('ymaps3 не загружен. Проверьте скрипт Яндекс.Карт и API ключ.'));
      }
    }, 100);
  });
}

export function Map({ children }: { children?: React.ReactNode; }) {
  const [reactifiedApi, setReactifiedApi] = React.useState<ReactifiedApi>();
  const [zoom, setZoom] = React.useState(15);
  const [mapCenter, setMapCenter] = React.useState<[number, number]>([49.299536, 53.14014]);

  const LOCATION: YMapLocationRequest = {
    center: mapCenter, // starting position [lng, lat]
    zoom
  };
  const isMobile = useIsMobile(1200);

  React.useEffect(() => {
    let isMounted = true;

    getYmaps3WhenReady()
      .then((ymaps3) => {
        if (!isMounted) return;
        return Promise.all([ymaps3.import('@yandex/ymaps3-reactify'), ymaps3.ready]).then(([mod]) => {
          if (!isMounted) return;
          const reactify = mod.reactify as { bindTo: (a: typeof React, b: typeof ReactDOM) => { module: (ym: Ymaps3Global) => ReactifiedApi } };
          setReactifiedApi(reactify.bindTo(React, ReactDOM).module(ymaps3));
        });
      })
      .catch((err: unknown) => {
        if (isMounted && process.env.NODE_ENV === 'development') {
          // eslint-disable-next-line no-console
          console.error('Ошибка загрузки карты:', err);
        }
      });

    if (typeof window !== 'undefined' && window.innerWidth <= 1200) {
      setMapCenter([49.300814, 53.133744]);
    }

    return () => {
      isMounted = false;
    };
  }, []);

  if (!reactifiedApi) {
    return null;
  }

  const MARKER_COORDINATES: LngLat = [49.299596, 53.13914];

  const {
    YMap,
    YMapDefaultSchemeLayer,
    YMapDefaultFeaturesLayer,
    YMapMarker,
    YMapControls,
    YMapControl
  } = reactifiedApi;

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 1, 19));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 1, 3));
  };

  return (
    <div className={styles.map}>

      <Suspense fallback='...loading'>
        <YMap location={LOCATION} behaviors={['drag', 'pinchZoom']}>
          <YMapDefaultSchemeLayer />
          <YMapDefaultFeaturesLayer />
          <YMapMarker coordinates={MARKER_COORDINATES} >
            <Image className={styles.marker} src="/_static/map-bullet.svg" alt="Marker" width={85} height={128} />
          </YMapMarker>
          <YMapControls position={isMobile ? 'right top' : 'right'}>
            <YMapControl>
              <Button onClick={handleZoomIn}>+</Button>
            </YMapControl>
            <YMapControl>
              <Button onClick={handleZoomOut}>-</Button>
            </YMapControl>
          </YMapControls>
        </YMap>
      </Suspense>
      {children}
    </div >
  );
}


