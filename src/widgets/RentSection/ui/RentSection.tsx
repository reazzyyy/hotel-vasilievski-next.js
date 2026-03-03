'use client';

import { useState } from 'react';
import { RoomCard } from '@entities/room/ui/RoomCard';
import styles from './RentSection.module.scss';
import type { Rooms } from '@shared/api/bitrix/rooms';

import clsx from 'clsx';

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
          room.alias.some(a => activeToggles.includes(a))
        );

  return (
    <section className={styles.rent}>
      <div className="container">
        {/* Тоглы */}
        <div className={clsx(styles['rent__switchers'], 'switchers')}>
          <p className={styles['switchers__title-mobile']}>Категории номеров</p>
          {tabs.map(tab => {
            const isActive = activeToggles.includes(tab.title);

            return (
              <label
                key={tab.title}
                className={`${styles['switchers__switch']} ${isActive ? styles.active : ''}`}
              >
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={() => handleToggle(tab.title)}
                />
                <span className={styles.slider}></span>
                <span className={styles.description}>{tab.description}</span>
              </label>
            );
          })}
        </div>

        {/* Выбранные категории */}
        {activeToggles.length > 0 && (
        <div className={styles['rent__selected-wrapper']}>
          {activeToggles.map(title => {
            const tab = tabs.find(t => t.title === title);
            return (
              <span
                key={title} 
                className={styles['rent__selected']}
              >
                {tab?.description ?? title}
              </span>
            );
          })}
        </div>
      )}

        {/* Карточки */}
        {filteredRooms.length ? (
          <div className={styles['rent__cards']}>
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
