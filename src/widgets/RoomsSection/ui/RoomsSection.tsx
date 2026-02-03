'use client';

import { Tabs } from '@features/Tabs';
import { RoomCard } from '@entities/room/ui/RoomCard';
import styles from './RoomsSection.module.scss';
import Button from '@shared/ui/button';
import type { Room, RoomList } from '@shared/api/bitrix/rooms';
import { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { ROOM_TABS } from '../model';
import { useIsMobile } from '@shared/lib';

export function RoomsSection({ rooms, isTouchDevice }: { rooms: RoomList; isTouchDevice?: boolean; }) {
  const [activeTab, setActiveTab] = useState<string>('popular');
  const isMobile = useIsMobile(991);

  const onTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  const TABS_DATA_RU = [...new Set(rooms.map((room) => room.alias_ru).flat())].reverse();
  const TABS_DATA_EN = [...new Set(rooms.map((room) => room.alias).flat())].reverse();
  const TABS_DATA = TABS_DATA_RU.map((alias, index) => ({ title: TABS_DATA_EN[index], description: alias }));


  const filteredCards = rooms.filter((card) => card.alias.includes(activeTab));

  return (
    <section>
      <div className={'container'}>
        <h2 className={'title'}>Номера</h2>
        <Tabs tabs={TABS_DATA} activeTab={activeTab} onTabChange={onTabChange} />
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
            {filteredCards.map((roomCard) => (
              <RoomCard key={roomCard.id} {...roomCard} isTouchDevice={isTouchDevice} />
            ))}
          </div>
        )}

        <Button variant="primary" link="/booking" className={styles['rooms-button']}>
          Смотреть все номера
        </Button>
      </div>
    </section>
  );
}
