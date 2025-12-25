'use client';
import styles from './RoomSlider.module.scss';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
// Import Swiper styles

// import required modules
import { Pagination } from 'swiper/modules';

export function RoomSlider({
  images,
  id,
  isTouchDevice = false,
}: {
  images: string[];
  id: string;
  isTouchDevice?: boolean;
}) {
  const swiperRef = useRef<SwiperType | null>(null);

  const onHover = (index: number) => {
    swiperRef.current?.slideTo(index);
  };

  const sectorWidth = 100 / images.length;

  return (
    <Link href={`/rent/${id}`}>
      <div className={styles.roomSlider}>
        {!isTouchDevice &&
          images.map((image, index) => (
            <div
              key={index}
              onMouseEnter={() => {
                onHover(index);
              }}
              className={styles.roomSlider__sector}
              style={{ width: `${sectorWidth}%`, left: `${sectorWidth * index}%` }}
            ></div>
          ))}
        {!isTouchDevice && (
          <div className={styles.roomSlider__swiper}>
            <Swiper
              slidesPerView={1}
              modules={[Pagination]}
              pagination={{ clickable: true }}
              onSwiper={(swiper) => (swiperRef.current = swiper)}
              allowTouchMove={!isTouchDevice}
            >
              {images.map((image, index) => (
                <SwiperSlide key={index}>
                  <Image src={image} alt={image} width={415} height={280} priority={index === 0} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}
        {isTouchDevice && <Image src={images[0]} alt={images[0]} fill priority={true} />}
      </div>
    </Link>
  );
}
