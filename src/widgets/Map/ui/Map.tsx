'use client';

import React, { useEffect, useState } from 'react';
import type { YMapLocationRequest } from '@yandex/ymaps3-types';

import type { MapCenterType } from '../model';

import { ContactInfo } from './ContactInfo';
import styles from './Map.module.scss';

export function Map() {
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
            if ((window as any).ymaps3) {
              resolve(true);
              return;
            }

            // Проверяем каждые 100ms в течение 10 секунд
            let attempts = 0;
            const maxAttempts = 100;
            const interval = setInterval(() => {
              attempts++;
              if ((window as any).ymaps3) {
                clearInterval(interval);
                resolve(true);
              } else if (attempts >= maxAttempts) {
                clearInterval(interval);
                resolve(false);
              }
            }, 100);
          });
        };

        const isLoaded = await checkYmaps();
        
        if (!isLoaded) {
          throw new Error('Не удалось загрузить Яндекс.Карты. Проверьте API ключ.');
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
                  <img src="/map-bullet.svg" alt="Marker" width={85} height={128} />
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
      <div className={styles.map}>
        <div style={{ padding: '20px', textAlign: 'center', color: 'red' }}>
          {error}
        </div>
        <ContactInfo />
      </div>
    );
  }

  if (isLoading || !MapComponent) {
    return (
      <div className={styles.map}>
        <div style={{ padding: '20px', textAlign: 'center' }}>Загрузка карты...</div>
        <ContactInfo />
      </div>
    );
  }

  return (
    <div className={styles.map}>
      <MapComponent />
      <ContactInfo />
    </div>
  );
}
