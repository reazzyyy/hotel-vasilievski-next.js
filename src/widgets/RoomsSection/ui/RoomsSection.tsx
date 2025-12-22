'use client';

import { RoomTabs } from '@features/RoomFilters/ui/RoomTabs/RoomTabs';
import { RoomCard } from '@entities/room/ui/RoomCard/RoomCard';
import styles from './RoomsSection.module.scss';
import { Button } from '@shared/ui/button/Button';
import { ROOM_CARDS_SM } from '@entities/room/ui/RoomCard/type';
import { useState } from 'react';

export function RoomsSection() {
  const [activeTab, setActiveTab] = useState<string>('all');

  const onTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  const filteredCards =
    activeTab === 'all' ? ROOM_CARDS_SM : ROOM_CARDS_SM.filter((card) => card.category === activeTab);

  return (
    <section>
      <div className={'container'}>
        <h2 className={'title'}>Номера</h2>
        <RoomTabs activeTab={activeTab} onTabChange={onTabChange} />
        <div className={styles['rooms-container']}>
          {filteredCards.map((roomCard) => (
            <RoomCard key={roomCard.id} {...roomCard} />
          ))}
        </div>
        <Button variant="primary" link="/rent" className={styles['rooms-button']}>
          Смотреть все номера
        </Button>
      </div>
    </section>
  );
}
