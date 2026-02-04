'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { useRef } from 'react';

import styles from '../cardsSlider.module.scss';
import { ServiceCard, type ServiceCardsList } from '@shared/ui/serviceCard';
import type { SliderProps } from '../model';


export function ServiceCardsSlider( {cards, href}: SliderProps<ServiceCardsList>)  {
  const swiperRef = useRef<SwiperType | null>(null);


  const slidePrev = () => {
    swiperRef.current?.slidePrev();
  };

  const slideNext = () => {
    swiperRef.current?.slideNext();
  };

  return (
    <div className={styles['news-slider']}>
      <div className={styles.controls}>
        <button onClick={slidePrev} aria-label="Предыдущий слайд">
          {'<'}
        </button>
        <button onClick={slideNext} aria-label="Следующий слайд">
          {'>'}
        </button>
      </div>

      <Swiper
        slidesPerView={1.2}
        spaceBetween={8}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        breakpoints={{
          1720: {
            slidesPerView: 4,
            spaceBetween: 20,
          },
          1400: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 8,
          },
        }}
      >
        {cards.map((card) => (
          <SwiperSlide className={styles['news-slide']} key={card.id}>
            <ServiceCard {...card} variant="slider-card" href={`${href}/${card.slug}`} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>

  );
}
