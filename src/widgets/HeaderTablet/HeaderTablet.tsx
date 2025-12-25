'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { NavItem } from '../../shared/ui/navItem/NavItem';
import styles from '../HeaderDesktop/HeaderDesktop.module.scss';
import vasilievskyLogo from '/public/logo.svg';
import ArrowIcon from '/public/chevron-down.svg';
import { Button } from '../../shared/ui/button/Button'
import { Input } from '../../shared/ui/input/Input'
import clsx from 'clsx';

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
  {
    type: 'dropdown',
    label: 'Ресторан',
    items: [
      { label: 'Меню', href: '#restaurant-menu' },
      { label: 'Бронирование столика', href: '#restaurant-booking' },
      { label: 'Банкеты', href: '#banquets' },
      { label: 'Фотогалерея ресторана', href: '#restaurant-gallery' },
    ],
  },
  {
    type: 'dropdown',
    label: 'Досуг',
    items: [
      { label: 'Афиша мероприятий', href: '#events' },
      { label: 'Экскурсии', href: '#tours' },
      { label: 'Для детей', href: '#kids' },
      { label: 'Игровая зона', href: '#play-zone' },
    ],
  },
  {
    type: 'dropdown',
    label: 'Спа',
    items: [
      { label: 'SPA-программы', href: '#spa-programs' },
      { label: 'Массаж', href: '#massage' },
      { label: 'Сауна', href: '#sauna' },
      { label: 'Косметология', href: '#cosmetology' },
      { label: 'Бассейн', href: '#pool' },
    ],
  },
  {
    type: 'dropdown',
    label: 'Корпоративы',
    items: [
      { label: 'Залы для мероприятий', href: '#conference-halls' },
      { label: 'Тимбилдинг', href: '#teambuilding' },
      { label: 'Кейтеринг', href: '#catering' },
      { label: 'Корпоративные предложения', href: '#corporate-deals' },
    ],
  },
  { type: 'link', label: 'Контакты', href: '#r' },
];

export function HeaderTablet() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const menuWrapperRef = useRef<HTMLDivElement>(null);




  const activeDropdownItems = Menu.find(
    (item): item is MenuItem & { type: 'dropdown' } =>
      item.type === 'dropdown' && item.label === activeDropdown,
  );

  return (
    <header className={clsx('header-tablet', styles.header)}>
      <div className={clsx('container', styles['header-container'])}>
        <div className={styles['header-wrapper']}>
          <nav className={styles.nav}>
            <Button variant="primary" className={styles.button}
              onClick={() => setMenuOpen(prev => !prev)}><Image src="/globe.svg" alt="arrow-right" width={16} height={16} /></Button>
             <Input placeholder="Поиск" className={styles['header-input']} />

            <Image
              src={vasilievskyLogo}
              className={styles.logo}
              alt="Васильевский парк отель"
              width={172}
              height={83}
            />

            <div className={styles.right}>

              <div className={styles['right-item']}>
                <Button>Забронировать</Button>
              </div>
              <div className={styles['right-item']}>
                <Button variant="icon"><Image src="/arrow-right.svg" alt="arrow-right" width={16} height={16} /></Button>
              </div>
            </div>
          </nav>
        </div>

        {menuOpen && (
          <div className={`${styles['menu-wrapper']} ${styles['menu-open']}`}>
            <ul className={styles.menu}>
              {Menu.map(item => {
                const isOpen = activeDropdown === item.label;
                return (
                  <li key={item.label}>
                    {item.type === 'link' ? (
                      <NavItem label={item.label} href={item.href} />
                    ) : (
                      <div
                        className={styles['dropdown-trigger']}
                        onClick={() => setActiveDropdown(prev => prev === item.label ? null : item.label)}
                      >
                        {item.label}
                        <div className={`${styles['icon-wrapper']} ${isOpen ? styles['icon-open'] : ''}`}>
                          <Image src={ArrowIcon} alt="Стрелка" width={24} height={24} />
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className={`${styles['dropdown-panel']} ${activeDropdown ? styles['panel-open'] : ''}`}>
              <div className={styles['dropdown-content']}>
                {Menu.find(i => i.label === activeDropdown)?.items.map(i => (
                  <NavItem key={i.href} label={i.label} href={i.href} />
                ))}
              </div>
            </div>
            <div className={styles['right-item']}>
              <a className={styles.phone} href="tel:+78469226737">
                +7 (846) 922-67-37
              </a>
              <span>Бронирование круглосуточно</span>
            </div>
          </div>
        )}
      </div>
    </header>

  );
}
