'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';

import styles from './PriceSlider.module.scss';
import { Props } from './model';

export const PriceSlider = ({ prices }: Props) => {
  return (
    <div className={styles.slider}>
      <Swiper
        modules={[Pagination, Autoplay]}
        slidesPerView={1}
        loop
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          renderBullet: (index, className) => {
            return `<span class="${className} custom-dot"></span>`;
          },
        }}
      >
        {prices.map((price) => (
          <SwiperSlide key={price.id}>
            <div className={styles.slide}>
              <span className={styles.amount}>{price.price}</span>
              <span className={styles.title}>{price.title}</span>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
