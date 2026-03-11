'use client';

import { RoomCard } from '@entities/room/ui/RoomCard';
import type { Room } from '@shared/api/bitrix/rooms';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { useRef } from 'react';
import styles from './RoomSimilarSlider.module.scss';

export function RoomSimilarSlider({ items, isTouchDevice }: { items: Room[]; isTouchDevice?: boolean }) {
  const swiperRef = useRef<SwiperType | null>(null);

  const slidePrev = () => {
    swiperRef.current?.slidePrev();
  };

  const slideNext = () => {
    swiperRef.current?.slideNext();
  };

  return (
    <div className={styles['rooms-slider']}>
      <div className={styles.controls} data-count={items.length}>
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
        className={styles['rooms-swiper']}
      >
        {items.map((roomCard) => (
          <SwiperSlide key={roomCard.id}>
            <RoomCard {...roomCard} isTouchDevice={isTouchDevice} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
