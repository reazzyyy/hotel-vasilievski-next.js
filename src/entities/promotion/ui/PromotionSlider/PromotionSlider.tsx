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
        slidesPerView={1.2}
        spaceBetween={12}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        breakpoints={{
          768: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          1368: {
            slidesPerView: 3,
          },
          1700: {
            slidesPerView: 4,
          },
        }}
      >
        {cards.map((card) => (
          <SwiperSlide key={card.id}>
            <ServiceCard {...card} variant="slider-card" href={`/promotion/${card.slug}`} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
