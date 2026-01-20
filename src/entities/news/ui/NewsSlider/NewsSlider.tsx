'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { useRef, useState } from 'react';

import styles from './NewsSlider.module.scss';
import { NewsSliderProps } from '@entities/news/model/types';
import { CardInfo } from '@shared/ui/cardInfo/CardInfo';

export function NewsSlider({ cards }: NewsSliderProps) {
  const swiperRef = useRef<SwiperType | null>(null);

  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  return (
    <div className={styles.newsSlider}>
      <div className={styles.controls}>
        <button onClick={() => swiperRef.current?.slidePrev()} aria-label="Предыдущий слайд" disabled={isBeginning}>
          {'<'}
        </button>
        <button onClick={() => swiperRef.current?.slideNext()} aria-label="Следующий слайд" disabled={isEnd}>
          {'>'}
        </button>
      </div>
      <div className={styles.newsSlider__swiper}>
        <Swiper
          slidesPerView={1.2}
          spaceBetween={8}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);
          }}
          onSlideChange={(swiper) => {
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);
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
              spaceBetween: 20,
            },
          }}
        >
          {cards.map((card) => (
            <SwiperSlide key={card.id}>
              <CardInfo
                id={card.id}
                images={card.images}
                title={card.title}
                date={card.date}
                href={card.href}
                newTab={true} 
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
