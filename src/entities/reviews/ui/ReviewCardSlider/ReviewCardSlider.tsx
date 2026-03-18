'use client';

import { useRef } from 'react';
import { ReviewCardProps } from '../../model';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { ReviewCard } from '../ReviewCard';
// import { REVIEWS_DATA } from '@entities/reviews/model';
import styles from './ReviewCardSlider.module.scss';

interface ReviewCardSliderProps {
  cards?: ReviewCardProps[];
}

export function ReviewCardSlider({ cards }: ReviewCardSliderProps) {
  const swiperRef = useRef<SwiperType | null>(null);

  const slidePrev = () => {
    swiperRef.current?.slidePrev();
  };

  const slideNext = () => {
    swiperRef.current?.slideNext();
  };

  return (
    <>
      <div className={styles.controls}>
        <button onClick={slidePrev} className={styles.button} aria-label="Предыдущий слайд">
          {'<'}
        </button>
        <button onClick={slideNext} className={styles.button} aria-label="Следующий слайд">
          {'>'}
        </button>
      </div>
      <Swiper
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        slidesPerView={1.13}
        spaceBetween={8}
        breakpoints={{
          1100: {
            slidesPerView: 3,
          },
          768: {
            slidesPerView: 2.2,
            spaceBetween: 20,
          },
        }}
      >
        {cards?.map((review: ReviewCardProps) => (
          <SwiperSlide className={styles['review-card-slide']} key={review.id}>
            <ReviewCard {...review} />
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}
