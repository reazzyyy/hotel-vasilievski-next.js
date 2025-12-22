'use client';
import styles from './RoomSlider.module.scss';
import Image from 'next/image';
import { useRef, useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { v4 as uuidv4 } from 'uuid';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

// import required modules
import { Pagination } from 'swiper/modules';

export function RoomSlider({ images }: { images: string[] }) {
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const checkTouchDevice = window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
    setIsTouchDevice(checkTouchDevice);
  }, []);

  const swiperRef = useRef<SwiperType | null>(null);

  const onHover = (index: number) => {
    swiperRef.current?.slideTo(index);
  };

  const sectorWidth = 100 / images.length;

  return (
    <div className={styles.imageContainer}>
      {!isTouchDevice &&
        images.map((image, index) => (
          <div
            key={index}
            onMouseEnter={() => {
              onHover(index);
            }}
            className={styles.slideSector}
            style={{ width: `${sectorWidth}%`, left: `${sectorWidth * index}%` }}
          ></div>
        ))}

      <div className={styles.swiperContainer}>
        <Swiper
          slidesPerView={1}
          modules={[Pagination]}
          pagination={{ clickable: true }}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          allowTouchMove={!isTouchDevice}
        >
          {images.map((image) => (
            <SwiperSlide key={uuidv4()}>
              <Image src={image} alt={image} width={415} height={280} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
