'use client';

import { useState } from 'react';
import Image from 'next/image';
import { NavItem } from '../navItem/NavItem';
import styles from './Header.module.scss';
import vasilievskyLogo from '/public/logo.svg';
import ArrowIcon from '/public/chevron-down.svg';

type MenuItem =
  | { type: 'link'; label: string; href: string }
  | { type: 'dropdown'; label: string; items: { label: string; href: string }[] };

const Menu: MenuItem[] = [
  {
    type: 'dropdown',
    label: 'Отель',
    items: [
      { label: 'Об отеле', href: '#1' },
      { label: 'События', href: '#2' },
      { label: 'Фотогалерея', href: '#3' },
    ],
  },
  {
    type: 'dropdown',
    label: 'Номера',
    items: [
      { label: 'Стандарт', href: '#5' },
      { label: 'Люкс', href: '6#' },
    ],
  },
  { type: 'link', label: 'Акции', href: '#6' },
  { type: 'link', label: 'Контакты', href: '#r' },
];

export function Header() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const activeDropdownItems =
    activeDropdown &&
    Menu.find((item) => item.type === 'dropdown' && item.label === activeDropdown);

  return (
    <div className="container">
      <div
        className={styles['header-wrapper']}
        onMouseLeave={() => setActiveDropdown(null)}
      >
        <header className={styles.header}>
          <nav className={styles.nav}>
            <ul className={styles.menu}>
              {Menu.map((item) => {
                const isOpen = activeDropdown === item.label;

                return (
                  <li
                    key={item.label}
                    onMouseEnter={() =>
                      item.type === 'dropdown' && setActiveDropdown(item.label)
                    }
                  >
                    {item.type === 'link' ? (
                      <NavItem label={item.label} href={item.href} />
                    ) : (
                      <div className={styles['dropdown-trigger']}>
                        {item.label}
                        <div
                          className={`${styles['icon-wrapper']} ${
                            isOpen ? styles['icon-open'] : ''
                          }`}
                        >
                          <Image src={ArrowIcon} alt="Стрелка" width={16} height={16} />
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            <Image
              src={vasilievskyLogo}
              alt="Васильевский парк отель"
              priority
            />

            {/* Статичный правый блок */}
            <div className={styles.right}>
              <div className={styles['right-item']}>
                <input type="search" placeholder="Поиск" />
              </div>
              <div className={styles['right-item']}>
                <a href="tel:+78469226737">+7 (846) 922-67-37</a>
              </div>
              <div className={styles['right-item']}>
                <a href="/booking" className={styles.button}>
                  Забронировать
                </a>
              </div>
            </div>
          </nav>

          {/* Dropdown Panel */}
          <div
            className={`${styles['dropdown-panel']} ${
              activeDropdownItems ? styles['panel-open'] : ''
            }`}
          >
            <div className={styles['dropdown-content']}>
              {activeDropdownItems?.items.map((item) => (
                <NavItem key={item.href} label={item.label} href={item.href} />
              ))}
            </div>
          </div>
        </header>
      </div>
    </div>
  );
}
