'use client';

import { Tabs, type Tab } from '@features/Tabs';
import { RoomCard } from '@entities/room/ui/RoomCard';
import styles from './RoomsSection.module.scss';
import Button from '@shared/ui/button';
import type { Rooms } from '@shared/api/bitrix/rooms';
import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useIsMobile } from '@shared/lib';

export function RoomsSection({ items, tabs, isTouchDevice }: Rooms & { isTouchDevice?: boolean; }) {
  const [activeTab, setActiveTab] = useState<Tab | null>(tabs[0] ? tabs[0] : null);
  const isMobile = useIsMobile(991);

  const onTabChange = (tab: Tab) => {
    setActiveTab(tab);
  };

  const filteredCards = items.filter((card) => card.alias.includes(activeTab?.title || ''));

  return (
    <section>
      <div className={'container'}>
        <h2 className={'title'}>Номера</h2>
        {activeTab && <Tabs tabs={tabs} activeTab={activeTab} onTabChange={onTabChange} />}
        {!filteredCards.length && <p style={{ textAlign: 'center', marginTop: '20px' }}>Возникла ошибка при загрузке номеров</p>}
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

        {filteredCards.length > 0 && <Button variant="primary" link="/booking" className={styles['rooms-button']}>
          Смотреть все номера
        </Button>}
      </div>
    </section>
  );
}
