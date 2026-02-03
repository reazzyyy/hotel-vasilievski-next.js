'use client';

import { useState } from 'react';
import Image from 'next/image';
import { NavItem } from '@/shared/ui/navItem';
import styles from './HeaderDesktop.module.scss';
import vasilievskyLogo from '/public/_static/logo.svg';
import ArrowIcon from '/public/_static/chevron-down.svg';
import clsx from 'clsx';
// import { Input } from '@/shared/ui/input';
import Button from '@/shared/ui/button';
import type { MenuItem } from '@/shared/api/bitrix/menu/schema';
import Link from 'next/link';

type HeaderDesktopProps = {
  menu: MenuItem[] | null;
};

function MenuItems({
  items,
  activeDropdown,
  setActiveDropdown,
}: {
  items: MenuItem[];
  activeDropdown: string | null;
  setActiveDropdown: (text: string) => void;
}) {
  return items.map((item) => {
    const hasChildren = item.children.length > 0;
    const isOpen = activeDropdown === item.text;

    return (
      <li key={item.link} onMouseEnter={() => hasChildren && setActiveDropdown(item.text)}>
        {hasChildren ? (
          <div className={styles['dropdown-trigger']}>
            {item.text}
            <div className={`${styles['icon-wrapper']} ${isOpen ? styles['icon-open'] : ''}`}>
              <Image src={ArrowIcon} alt="Стрелка" width={24} height={24} />
            </div>
          </div>
        ) : (
          <NavItem label={item.text} href={item.link} />
        )}
      </li>
    );
  });
}

export function HeaderDesktop({ menu }: HeaderDesktopProps) {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const activeItem = menu?.find((item) => item.text === activeDropdown && item.children.length > 0);

  if (!menu) return null;

  return (
    <header className={styles['header']} onMouseLeave={() => setActiveDropdown(null)}>
      <div className={clsx('container', styles['header-container'])}>
        <div className={styles['header-wrapper']}>
          <nav className={styles.nav}>
            <div className={styles['nav-left']}>
              <ul className={styles.menu}>
                <MenuItems
                  items={menu.slice(0, -1)}
                  activeDropdown={activeDropdown}
                  setActiveDropdown={setActiveDropdown}
                />
              </ul>
            </div>

            <div className={styles['nav-center']}>
              <Link href="/" className={styles['logo-wrapper']}>
                <Image
                  src={vasilievskyLogo}
                  className={styles.logo}
                  alt="Васильевский парк отель"
                  width={172}
                  height={83}
                />
              </Link>
            </div>

            <div className={styles['nav-right']}>
              <ul className={styles.menu}>
                <MenuItems
                  items={menu.slice(-1)}
                  activeDropdown={activeDropdown}
                  setActiveDropdown={setActiveDropdown}
                />
              </ul>
              <div className={styles.right}>
                {/* <div className={styles['right-item']}>
                  <Input placeholder="Поиск" className={styles['header-input']} />
                </div> */}
                <div className={styles['right-item']}>
                  <a className={styles.phone} href="tel:+78469226737">
                    +7 (846) 922-67-37
                  </a>
                  <span>Бронирование круглосуточно</span>
                </div>
                <div className={styles['right-item']}>
                  <Button link="/booking">Забронировать</Button>
                </div>
                <div className={styles['right-item']}>
                  <Button variant="icon-secondary" link='#fos2'>
                    <Image src="/_static/pen-line.svg" alt="pen-line" width={24} height={24} />
                  </Button>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </div>

      <div className={clsx(styles['dropdown-panel'], activeItem ? styles['panel-open'] : '')}>
        <div className="container">
          <div className={styles['dropdown-content']}>
            {activeItem?.children.map((child) => (
              <NavItem key={child.link} label={child.text} href={child.link} />
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
