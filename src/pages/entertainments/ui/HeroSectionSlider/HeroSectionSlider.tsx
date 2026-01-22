'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import { Button } from '@shared/ui';
import styles from './HeroSectionSlider.module.scss';
import Image from 'next/image';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { HeroSectionSliderProps } from '@pages/entertainments/model/types';

export function HeroSectionSlider({images} : HeroSectionSliderProps) {
  return (
    <div className={styles.slider}>
              <Swiper slidesPerView={1} modules={[Pagination, Navigation]} navigation={true} pagination={{ clickable: true }}>
                {images.map((image) => (
                  <SwiperSlide key={image.id}>
                    <Image alt={image.alt ? image.alt : ''} key={image.id} src={image.src} width={850} height={500}></Image>
                  </SwiperSlide>
                ))}
              </Swiper>
              <Button variant='primary' href='#' className={styles.slider__button} >Забронировать мероприятие</Button>
        </div>
  );
}
