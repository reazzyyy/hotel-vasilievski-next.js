'use client';

import React, { useEffect, useState } from 'react';
import type { YMapLocationRequest } from '@yandex/ymaps3-types';

import type { MapCenterType } from '../model';

import { ContactInfo } from './ContactInfo';
import styles from './Map.module.scss';
import clsx from 'clsx';

export function Map({ children }: { children?: React.ReactNode; }) {
  const [mapCenter, setMapCenter] = useState<MapCenterType>([49.290129, 53.140468]);

  // Обновление координат центра при изменении размера окна
  useEffect(() => {
    const updateMapCenter = () => {
      if (window.innerWidth <= 768) {
        setMapCenter([49.300814, 53.133744]);
      } else {
        setMapCenter([49.290129, 53.140468]);
      }
    };

    // Устанавливаем начальное значение
    updateMapCenter();

    // Добавляем обработчик изменения размера окна
    window.addEventListener('resize', updateMapCenter);

    // Очистка при размонтировании
    return () => {
      window.removeEventListener('resize', updateMapCenter);
    };
  }, []);

  const MAP_MARKER_CENTER: [number, number] = [49.299536, 53.14014]; // [lng, lat]

  const [MapComponent, setMapComponent] = useState<React.ComponentType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function loadMap() {
      try {
        // Ждем загрузки скрипта ymaps3
        const checkYmaps = () => {
          return new Promise((resolve) => {
            // Проверяем, загружен ли скрипт
            const script = document.querySelector('script[src*="api-maps.yandex.ru"]');
            if (!script) {
              console.warn('Скрипт Яндекс.Карт не найден в DOM');
            }

            if ((window as any).ymaps3) {
              console.log('ymaps3 найден сразу');
              resolve(true);
              return;
            }

            // Проверяем каждые 100ms в течение 15 секунд
            let attempts = 0;
            const maxAttempts = 150;
            const interval = setInterval(() => {
              attempts++;
              if ((window as any).ymaps3) {
                console.log(`ymaps3 загружен после ${attempts * 100}ms`);
                clearInterval(interval);
                resolve(true);
              } else if (attempts >= maxAttempts) {
                console.error(`ymaps3 не загружен после ${maxAttempts * 100}ms. Проверьте API ключ и консоль браузера на ошибки.`);
                clearInterval(interval);
                resolve(false);
              }
            }, 100);
          });
        };

        const isLoaded = await checkYmaps();

        if (!isLoaded) {
          const apiKey = process.env.NEXT_PUBLIC_YANDEX_MAPS_API_KEY;
          throw new Error(
            `Не удалось загрузить Яндекс.Карты. ${apiKey ? `API ключ: ${apiKey.substring(0, 8)}...` : 'API ключ не найден. Проверьте переменную окружения NEXT_PUBLIC_YANDEX_MAPS_API_KEY.'}`
          );
        }

        if (!mounted) return;

        const ymaps3 = (window as any).ymaps3;

        // Ждем, пока ymaps3 будет готов
        await ymaps3.ready;

        // For each object in the JS API, there is a React counterpart
        // To use the React version of the API, include the module @yandex/ymaps3-reactify
        const ymaps3React = await ymaps3.import('@yandex/ymaps3-reactify');

        const ReactDOM = await import('react-dom');

        const reactify = ymaps3React.reactify.bindTo(React, ReactDOM.default);
        const { YMap, YMapDefaultSchemeLayer, YMapDefaultFeaturesLayer, YMapMarker } = reactify.module(ymaps3);

        if (!mounted) return;

        setMapComponent(() => {
          return function MapInner() {
            const LOCATION: YMapLocationRequest = {
              center: mapCenter,
              zoom: 15,
            };

            return (
              <YMap location={LOCATION} showScaleInCopyrights={true}>
                <YMapDefaultSchemeLayer />
                <YMapDefaultFeaturesLayer />
                <YMapMarker coordinates={MAP_MARKER_CENTER}>
                  <img src="/_static/map-bullet.svg" alt="Marker" width={85} height={128} />
                </YMapMarker>
              </YMap>
            );
          };
        });

        setIsLoading(false);
      } catch (err) {
        if (!mounted) return;
        console.error('Ошибка загрузки карты:', err);
        setError(err instanceof Error ? err.message : 'Ошибка загрузки карты');
        setIsLoading(false);
      }
    }

    loadMap();

    return () => {
      mounted = false;
    };
  }, [mapCenter]);

  if (error) {
    return (
      <div className={clsx(styles.map)}>
        <div style={{ padding: '20px', textAlign: 'center', color: 'red' }}>{error}</div>
        {children}
      </div>
    );
  }

  if (isLoading || !MapComponent) {
    return (
      <div className={clsx(styles.map)}>
        <div style={{ padding: '20px', textAlign: 'center' }}>Загрузка карты...</div>
        {children}
      </div>
    );
  }

  return (
    <div className={clsx(styles.map)}>
      <MapComponent />
      {children}
    </div>
  );
}
