'use client';
import styles from './AboutHotelSlider.module.scss';
import { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { AboutHotelProps } from '../AboutHotelCard/type';
import { AboutHotelCard } from '../AboutHotelCard/AboutHotelCard';
import { Pagination, Navigation } from 'swiper/modules';
import Image from 'next/image';

interface AboutHotelSliderProps {
  cards: AboutHotelProps[];
}

export const AboutHotelSlider = ({ cards }: AboutHotelSliderProps) => {
  return (
    <div className={styles.aboutHotel__swiper}>
      <Swiper slidesPerView={1} modules={[Pagination, Navigation]} navigation={true} pagination={{ clickable: true }}>
        {cards.map((card) => (
          <SwiperSlide key={card.id}>
            <Image alt="" key={card.id} src={card.images} width={850} height={560}></Image>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
