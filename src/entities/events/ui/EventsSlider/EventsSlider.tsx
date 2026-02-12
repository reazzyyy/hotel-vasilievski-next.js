'use client';
import styles from './EventsSlider.module.scss';

import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import type { EventList } from '@shared/api/bitrix/events';
import { InfoCard } from '@shared/ui/InfoCard';


export const EventsSlider = ({ cards, path }: { cards: EventList, path: string; }) => {

  const swiperRef = useRef<SwiperType | null>(null);
  const slidePrev = () => {
    swiperRef.current?.slidePrev();
  };

  const slideNext = () => {
    swiperRef.current?.slideNext();
  };

  return (
    <div className={styles['events-sliders']}>
      <div className={styles.controls}>
        <button onClick={slidePrev} className={styles.button} aria-label="Предыдущий слайд">
          {'<'}
        </button>
        <button onClick={slideNext} className={styles.button} aria-label="Следующий слайд">
          {'>'}
        </button>
      </div>
      <Swiper
        slidesPerView={1.2} // <- показываем 1.5 слайда на малых экранах (<768)
        spaceBetween={12}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        breakpoints={{
          768: {
            slidesPerView: 2, // от 768px и выше — 2 слайда
            spaceBetween: 20,
          },
          1368: {
            slidesPerView: 3, // от 1024px и выше — 3 слайда
          },
          1700: {
            slidesPerView: 4, // и т.д.
          },
        }}
      >
        {cards.map((card) => (
          <SwiperSlide key={card.id}>
            <InfoCard path={path} {...card} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
