'use client';

import { Tabs } from '@features/Tabs/ui/Tabs/Tabs';
import { RoomCard } from '@entities/room/ui/RoomCard/RoomCard';
import styles from './RoomsSection.module.scss';
import Button from '@shared/ui/button/Button';
import type { RoomCardData } from '@entities/room/model';
import { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useIsMobile } from '@shared/lib';
import { ROOM_TABS } from '../model';

export type RoomsSectionProps = {
  rooms: RoomCardData[];
};

export function RoomsSection({ rooms = [] }: RoomsSectionProps) {
  const [activeTab, setActiveTab] = useState<string>('all');
  const isMobile = useIsMobile(991);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const checkTouchDevice = window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
    setIsTouchDevice(checkTouchDevice);
  }, []);

  const onTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  const filteredCards = activeTab === 'all' ? rooms : rooms.filter((card) => card.category === activeTab);

  // Don't render until we know the actual mobile state
  if (isMobile === null) {
    return null;
  }

  return (
    <section>
      <div className={'container'}>
        <h2 className={'title'}>Номера</h2>
        <Tabs tabs={ROOM_TABS} activeTab={activeTab} onTabChange={onTabChange} />
        {isMobile ? (
          <div className={styles['rooms-slider']}>
            <Swiper
              slidesPerView={1.2}
              spaceBetween={8}
              breakpoints={{
                320: {
                  slidesPerView: 1.2,
                  spaceBetween: 8,
                },
                576: {
                  slidesPerView: 1.6,
                  spaceBetween: 8,
                },
                768: {
                  slidesPerView: 2.1,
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
            {filteredCards.map(
              (roomCard) => (
                console.log('roomCard', roomCard),
                (<RoomCard key={roomCard.id} {...roomCard} isTouchDevice={isTouchDevice} />)
              ),
            )}
          </div>
        )}

        <Button variant="primary" link="/rent" className={styles['rooms-button']}>
          Смотреть все номера
        </Button>
      </div>
    </section>
  );
}
