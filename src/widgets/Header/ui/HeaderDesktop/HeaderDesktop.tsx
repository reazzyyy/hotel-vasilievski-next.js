'use client';

import { useState } from 'react';
import Image from 'next/image';
import clsx from 'clsx';
import Link from 'next/link';

import { NavItem } from '@/shared/ui/navItem';
import type { MenuItem } from '@/shared/api/bitrix/menu/schema';
import Button from '@/shared/ui/button';

import styles from './HeaderDesktop.module.scss';
import vasilievskyLogo from '/public/_static/logo.svg';
import ArrowIcon from '/public/_static/chevron-down.svg';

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
  setActiveDropdown: (text: string | null) => void;
}) {
  return items.map((item) => {
    const hasChildren = item.children.length > 0;
    const isOpen = activeDropdown === item.text;

    return (
      <li
        key={item.link}
        className={clsx(
          styles['header__menu-item'],
          hasChildren && styles['has-children']
        )}
        onMouseEnter={() => hasChildren && setActiveDropdown(item.text)}
      >
        {hasChildren ? (
          <Link href={item.link} className={styles['header__dropdown-trigger']} onClick={() => setActiveDropdown(null)}>
            {item.text}
            <span
              className={clsx(
                styles['header__icon'],
                isOpen && styles['is-icon-open']
              )}
            >
              <Image src={ArrowIcon} alt="Стрелка" width={24} height={24} />
            </span>
          </Link>
        ) : (
          <NavItem label={item.text} href={item.link} onClick={() => setActiveDropdown(null)} />
        )}
      </li>
    );
  });
}

export function HeaderDesktop({ menu }: HeaderDesktopProps) {

  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const activeItem = menu?.find(
    (item) => item.text === activeDropdown && item.children.length > 0
  );

  if (!menu) return null;

  return (
    <header className={styles.header} onMouseLeave={() => setActiveDropdown(null)}>
      <div className={clsx('container', styles['header__container'])}>
        <div className={styles['header__wrapper']}>
          <nav className={styles['header__nav']}>
            <div className={styles['header__nav-left']}>
              <ul className={styles['header__menu']}>
                <MenuItems
                  items={menu.slice(0, -2)}
                  activeDropdown={activeDropdown}
                  setActiveDropdown={setActiveDropdown}
                />
              </ul>
            </div>

            <div className={styles['header__nav-center']}>
              <Link href="/" className={styles['header__logo']}>
                <Image
                  src={vasilievskyLogo}
                  alt="Васильевский парк отель"
                  width={172}
                  height={83}
                />
              </Link>
            </div>

            <div className={styles['header__nav-right']}>
              <ul className={styles['header__menu']}>
                <MenuItems
                  items={menu.slice(-2)}
                  activeDropdown={activeDropdown}
                  setActiveDropdown={setActiveDropdown}
                />
              </ul>

              <div className={styles['header__right']}>
                <div className={styles['header__right-item']}>
                  <a className={styles['header__phone']} href="tel:+78469226737">
                    +7 (846) 922-67-37
                  </a>
                  <span>Бронирование круглосуточно</span>
                </div>

                <div className={styles['header__right-item']}>
                  <Button link="/booking">Забронировать</Button>
                </div>

                <div className={styles['header__right-item']}>
                  <Button variant="icon-secondary" link='#fos2'>
                    <Image className={styles['header__icon-send']} src="/_static/send.svg" alt="send" width={24} height={24} />
                  </Button>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </div>

      <div
        className={clsx(
          styles['header__dropdown'],
          activeItem && styles['is-dropdown-open']
        )}
      >
        <div className="container">
          <div className={styles['header__dropdown-content']}>
            {activeItem?.children.map((child) => (
              <NavItem key={child.link} label={child.text} href={child.link} onClick={() => setActiveDropdown(null)} />
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
