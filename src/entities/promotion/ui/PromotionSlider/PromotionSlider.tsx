'use client';

import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { ServiceCard } from '@shared/ui/serviceCard';
import type { PromotionSliderProps } from '../../model';

import styles from './PromotionSlider.module.scss';

export const PromotionSlider = ({ cards }: PromotionSliderProps) => {
  const swiperRef = useRef<SwiperType | null>(null);

  const slidePrev = () => {
    swiperRef.current?.slidePrev();
  };

  const slideNext = () => {
    swiperRef.current?.slideNext();
  };

  return (
    <div className={styles['promotion-sliders']}>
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
            <ServiceCard
              id={card.id}
              title={card.title}
              images={card.images}
              href={`/promotion/${card.id}`}
              topLeftBadge={card.allInclusive}
              topRightBadge={card.dateNumber}
              variant="slider-card"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
