'use client';

import { useState, useRef, useEffect } from 'react';
import styles from './RoomTabs.module.scss';
import clsx from 'clsx';
import { ROOM_TABS } from '../../model';

export function RoomTabs({ activeTab, onTabChange }: { activeTab: string; onTabChange: (tab: string) => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const activeTabData = ROOM_TABS.find((tab) => tab.title === activeTab) || ROOM_TABS[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (tab: string) => {
    onTabChange(tab);
    setIsOpen(false);
  };

  return (
    <>
      {/* Desktop tabs */}
      <ul className={styles['rooms-tabs']}>
        {ROOM_TABS.map((tab) => (
          <li
            key={tab.id}
            className={clsx(styles['rooms__tab'], activeTab === tab.title && styles['rooms__tab_active'])}
            onClick={() => onTabChange(tab.title)}
          >
            {tab.description}
          </li>
        ))}
      </ul>

      {/* Mobile dropdown */}
      <div className={styles['rooms-dropdown']} ref={dropdownRef}>
        <button
          className={clsx(styles['rooms-dropdown__trigger'], isOpen && styles['rooms-dropdown__trigger_open'])}
          onClick={() => setIsOpen(!isOpen)}
          type="button"
        >
          <span>{activeTabData.description}</span>
          <svg
            className={clsx(styles['rooms-dropdown__icon'], isOpen && styles['rooms-dropdown__icon_open'])}
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
          >
            <path
              d="M4 6L8 10L12 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {isOpen && (
          <ul className={styles['rooms-dropdown__list']}>
            {ROOM_TABS.map((tab) => (
              <li
                key={tab.id}
                className={clsx(
                  styles['rooms-dropdown__item'],
                  activeTab === tab.title && styles['rooms-dropdown__item_active'],
                )}
                onClick={() => handleSelect(tab.title)}
              >
                {tab.description}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
