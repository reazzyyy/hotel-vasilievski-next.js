'use client';

import { RoomTabs } from '@features/RoomFilters/ui/RoomTabs/RoomTabs';
import { RoomCard } from '@entities/room/ui/RoomCard/RoomCard';
import styles from './RoomsSection.module.scss';
import { Button } from '@shared/ui/button/Button';
import { ROOM_CARDS_SM } from '@entities/room/ui/RoomCard/type';
import { useEffect, useLayoutEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useDebouncedCallback } from '@shared/lib';

export function RoomsSection() {
  const [activeTab, setActiveTab] = useState<string>('all');
  const isMobile = useIsMobile(991);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const debouncedCheckIsMobile = useDebouncedCallback(() => {
    setIsMobile(window.innerWidth <= 768);
  }, 150);

  useLayoutEffect(() => {
    // Initial check - runs synchronously before paint
    setIsMobile(window.innerWidth <= 768);

    window.addEventListener('resize', debouncedCheckIsMobile);

    return () => {
      window.removeEventListener('resize', debouncedCheckIsMobile);
    };
  }, [debouncedCheckIsMobile]);

  useEffect(() => {
    const checkTouchDevice = window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
    setIsTouchDevice(checkTouchDevice);
  }, []);

  const onTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  const filteredCards =
    activeTab === 'all' ? ROOM_CARDS_SM : ROOM_CARDS_SM.filter((card) => card.category === activeTab);

  // Don't render until we know the actual mobile state
  if (isMobile === null) {
    return null;
  }

  return (
    <section>
      <div className={'container'}>
        <h2 className={'title'}>Номера</h2>
        <RoomTabs activeTab={activeTab} onTabChange={onTabChange} />
        {isMobile ? (
          <div className={styles['rooms-slider']}>
            <Swiper
              slidesPerView={1.2}
              spaceBetween={8}
              breakpoints={{
                768: {
                  slidesPerView: 1.6,
                  spaceBetween: 8,
                },
              }}
              className={styles['rooms-swiper']}
            >
              {filteredCards.map((roomCard) => (
                <SwiperSlide key={roomCard.id}>
                  <RoomCard {...roomCard} isTouchDevice={isTouchDevice} isMobile={isMobile} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        ) : (
          <div className={styles['rooms-container']}>
            {filteredCards.map((roomCard) => (
              <RoomCard key={roomCard.id} {...roomCard} isTouchDevice={isTouchDevice} />
            ))}
          </div>
        )}

        <Button variant="primary" link="/rent" className={styles['rooms-button']}>
          Смотреть все номера
        </Button>
      </div>
    </section>
  );
}
