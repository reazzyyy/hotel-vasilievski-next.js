'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import { Button } from '@shared/ui';
import { HERO_IMAGES_DATA } from '../../model';
import styles from './HeroSectionSlider.module.scss';
import Image from 'next/image';

export function HeroSectionSlider() {
  const images = HERO_IMAGES_DATA;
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
