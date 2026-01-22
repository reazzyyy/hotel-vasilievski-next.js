'use client';
import styles from './Slider.module.scss';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import Image from 'next/image';
import { SliderProps } from './model';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export function Slider({ images }: SliderProps) {
  return (
    <div className={styles.slider}>
      <Swiper
        slidesPerView={1}
        modules={[Pagination, Navigation]}
        navigation={true}
        pagination={{ clickable: true }}
      >
        {images.map((image) => (
          <SwiperSlide key={image.id}>
            <Image
              alt={image.alt ?? ''}
              src={image.src}
              width={850}
              height={560}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
