'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { useRef } from 'react';

import styles from '../cardsSlider.module.scss';
// import { NewsSliderProps } from '@entities/news/model/types';
import { InfoCard } from '@shared/ui/InfoCard/InfoCard';
import type { InfoCardsList } from '@shared/ui/InfoCard';
import type { SliderProps } from '../model';


export function InfoCardsSlider( {cards, href}: SliderProps<InfoCardsList>) {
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
            <InfoCard
              id={card.id}
              slug={card.slug}
              images={card.images}
              title={card.title}
              date={card.date}
              path={href || ''}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>

  );
}
