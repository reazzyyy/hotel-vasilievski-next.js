'use client';

import { useState, useRef, useEffect } from 'react';
import styles from './Tabs.module.scss';
import clsx from 'clsx';
import type { TabList } from '../../model';

type TabsProps = TabList & {
  activeTab: string;
  onTabChange: (tab: string) => void;
  variant?: 'white' | null;
};

export function Tabs({ tabs, activeTab, onTabChange, variant }: TabsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const activeTabData = tabs.find((tab) => tab.title === activeTab) || tabs[0];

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
      <ul className={clsx(styles['tabs'], variant && styles[`tabs--${variant}`])}>
        {tabs.map((tab) => (
          <li
            key={tab.title}
            className={clsx(styles['tabs__tab'], activeTab === tab.title && styles['tabs__tab_active'])}
            onClick={() => onTabChange(tab.title)}
          >
            {tab.description}
          </li>
        ))}
      </ul>

      {/* Mobile dropdown */}
      <div className={clsx(styles['tabs-dropdown'], variant && styles[`tabs-dropdown--${variant}`])} ref={dropdownRef}>
        <button
          className={clsx(styles['tabs-dropdown__trigger'], isOpen && styles['tabs-dropdown__trigger_open'])}
          onClick={() => setIsOpen(!isOpen)}
          type="button"
        >
          <span>{activeTabData.description}</span>
          <svg
            className={clsx(styles['tabs-dropdown__icon'], isOpen && styles['tabs-dropdown__icon_open'])}
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M6 9L12 15L18 9" stroke="#222222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {isOpen && (
          <ul className={styles['tabs-dropdown__list']}>
            {tabs.map((tab) => (
              <li
                key={tab.title}
                className={clsx(
                  styles['tabs-dropdown__item'],
                  activeTab === tab.title && styles['tabs-dropdown__item_active'],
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
