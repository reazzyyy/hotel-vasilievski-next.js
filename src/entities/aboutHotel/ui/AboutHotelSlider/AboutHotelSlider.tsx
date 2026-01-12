'use client';
import styles from './AboutHotelSlider.module.scss';
import { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { AboutHotelProps } from '../AboutHotelCard/type';
import { AboutHotelCard } from '../AboutHotelCard/AboutHotelCard';
import { Pagination } from 'swiper/modules';

export type AboutHotelSliderRef = {
  slideNext: () => void;
  slidePrev: () => void;
};

interface AboutHotelSliderProps {
  cards: AboutHotelProps[];
  onSlideEdgeChange?: (isBeginning: boolean, isEnd: boolean) => void;
}

export const AboutHotelSlider = ({ cards, onSlideEdgeChange }: AboutHotelSliderProps) => {
  const swiperRef = useRef<SwiperType | null>(null);

  // (можно оставить локальные состояния, если хочешь использовать их внутри слайдера)
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const handlePrev = () => {
    swiperRef.current?.slidePrev();
  };

  const handleNext = () => {
    swiperRef.current?.slideNext();
  };

  return (
    <div className={styles.aboutHotel__swiper}>
      <div className={styles.controls}>
        <button onClick={handlePrev} disabled={isBeginning} className={styles.button} aria-label="Предыдущий слайд">
          ❮
        </button>
        <button onClick={handleNext} disabled={isEnd} className={styles.button} aria-label="Следующий слайд">
          ❯
        </button>
      </div>
      <Swiper
        slidesPerView={1}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          setIsBeginning(swiper.isBeginning);
          setIsEnd(swiper.isEnd);
          onSlideEdgeChange?.(swiper.isBeginning, swiper.isEnd); // <- ВАЖНО: сообщаем наружу
        }}
        onSlideChange={(swiper) => {
          setIsBeginning(swiper.isBeginning);
          setIsEnd(swiper.isEnd);
          onSlideEdgeChange?.(swiper.isBeginning, swiper.isEnd); // <- И ЗДЕСЬ тоже
        }}
        modules={[Pagination]}
        pagination={{ clickable: true }}
      >
        {cards.map((card) => (
          <SwiperSlide key={card.id}>
            <AboutHotelCard {...card} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
