'use client';
import styles from './AboutHotelSlider.module.scss';
import { Swiper, SwiperSlide } from 'swiper/react';
import { AboutHotelProps } from '../AboutHotelCard/type';
import { Pagination, Navigation } from 'swiper/modules';
import Image from 'next/image';

interface AboutHotelSliderProps {
  cards: AboutHotelProps[];
}

export const AboutHotelSlider = ({ cards }: AboutHotelSliderProps) => {
  return (
    <div className={styles.about__swiper}>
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
