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

  useEffect(() => {
    async function loadMap() {
      // Проверяем, загружен ли ymaps3
      if (typeof window === 'undefined' || !(window as any).ymaps3) {
        console.error('Yandex Maps 3.0 script is not loaded');
        return;
      }

      const ymaps3 = (window as any).ymaps3;

      // Ждем, пока ymaps3 будет готов
      await ymaps3.ready;

      // For each object in the JS API, there is a React counterpart
      // To use the React version of the API, include the module @yandex/ymaps3-reactify
      const ymaps3React = await ymaps3.import('@yandex/ymaps3-reactify');

      const ReactDOM = await import('react-dom');

      const reactify = ymaps3React.reactify.bindTo(React, ReactDOM.default);
      const { YMap, YMapDefaultSchemeLayer, YMapDefaultFeaturesLayer, YMapMarker } = reactify.module(ymaps3);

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
    }

    loadMap();
  }, [mapCenter]);

  if (!MapComponent) {
    return <div className={styles.map}>Загрузка карты...</div>;
  }

  return (
    <div className={styles.map}>
      <MapComponent />
      <ContactInfo />
    </div>
  );
}
