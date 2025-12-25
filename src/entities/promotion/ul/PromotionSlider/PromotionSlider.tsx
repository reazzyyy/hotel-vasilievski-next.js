'use client';

import { forwardRef, useImperativeHandle, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { PromotionCard } from '../PromotionCard/PromotionCard';
import type { PromotionCardProps, PromotionSliderRef, PromotionSliderProps } from '../../model';

import styles from './PromotionSlider.module.scss';

export const PromotionSlider = forwardRef<PromotionSliderRef, PromotionSliderProps>(({ cards }, ref) => {
  const swiperRef = useRef<SwiperType | null>(null);

  useImperativeHandle(ref, () => ({
    slideNext: () => swiperRef.current?.slideNext(),
    slidePrev: () => swiperRef.current?.slidePrev(),
  }));

  return (
    <div>
      <Swiper
        slidesPerView={1.2} // <- показываем 1.5 слайда на малых экранах (<768)
        spaceBetween={20}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        breakpoints={{
          768: {
            slidesPerView: 2, // от 768px и выше — 2 слайда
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
            <PromotionCard {...card} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
});
