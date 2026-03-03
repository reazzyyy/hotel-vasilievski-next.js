'use client';

import { useState } from 'react';
import { RoomCard } from '@entities/room/ui/RoomCard';
import styles from './RentSection.module.scss';
import type { Rooms } from '@shared/api/bitrix/rooms';

export function RentSection({ items, tabs }: Rooms) {
  const [activeToggles, setActiveToggles] = useState<string[]>([]);

  const handleToggle = (title: string) => {
    setActiveToggles(prev =>
      prev.includes(title)
        ? prev.filter(t => t !== title) 
        : [...prev, title] 
    );
  };

  const filteredRooms =
    activeToggles.length === 0
      ? items
      : items.filter(room =>
          activeToggles.some(toggle =>
            room.alias.includes(toggle)
          )
        );

  return (
    <section className={styles.rent}>
      <div className="container">
        <h2 className="title">Номера</h2>

        <div className={styles.switchers}>
          {tabs.map(tab => {
            const isActive = activeToggles.includes(tab.title);

            return (
              <button
                key={tab.title}
                onClick={() => handleToggle(tab.title)}
                className={isActive ? styles.active : ''}
              >
                {tab.description}
              </button>
            );
          })}
        </div>

        {activeToggles.length > 0 && (
          <div className={styles.selected}>
            {activeToggles.join(', ')}
          </div>
        )}

        {filteredRooms.length ? (
          <div className={styles.grid}>
            {filteredRooms.map(room => (
              <RoomCard key={room.id} {...room} />
            ))}
          </div>
        ) : (
          <p style={{ textAlign: 'center', marginTop: 20 }}>
            Номера не найдены
          </p>
        )}
      </div>
    </section>
  );
}
