'use client';
import styles from './RoomSlider.module.scss';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import clsx from 'clsx';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
// Import Swiper styles`

// import required modules
import { Pagination } from 'swiper/modules';

export function RoomSlider({
  images,
  id,
  isTouchDevice = false,
}: {
  images: string[] | string;
  id: number;
  isTouchDevice?: boolean;
}) {
  const swiperRef = useRef<SwiperType | null>(null);
  const limitedImages = Array.isArray(images) ? images.slice(0, 4) : [images];

  const onHover = (index: number) => {
    swiperRef.current?.slideTo(index);
  };

  const sectorWidth = 100 / limitedImages.length;

  return (
    <Link href={`/booking?roomTypeId=${id}`}>
      <div className={styles['room-slider']}>
        {!isTouchDevice &&
          limitedImages.map((image, index) => (
            <div
              key={index}
              onMouseEnter={() => {
                onHover(index);
              }}
              className={styles['room-slider__sector']}
              style={{ width: `${sectorWidth}%`, left: `${sectorWidth * index}%` }}
            ></div>
          ))}
        {!isTouchDevice && (
          <div className={styles['room-slider__swiper']}>
            <Swiper
              slidesPerView={1}
              modules={[Pagination]}
              pagination={{ clickable: true }}
              onSwiper={(swiper) => (swiperRef.current = swiper)}
              allowTouchMove={!isTouchDevice}
            >
              {limitedImages.map((image, index) => (
                <SwiperSlide key={index} className={clsx(styles['room-slider__slide'], 'room-slider__slide')}>
                  <Image
                    src={process.env.NEXT_PUBLIC_SITE_BASE_URL + image}
                    alt={image}
                    fill
                    sizes="(max-width: 968px) 100vw"
                    priority={index === 0}
                    className={styles['room-slider__image']}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}
        {isTouchDevice && (
          <Image src={process.env.NEXT_PUBLIC_SITE_BASE_URL + images[0]} alt={images[0]} fill priority={true} />
        )}
      </div>
    </Link>
  );
}
