'use client';

import { useState } from 'react';
import Image from 'next/image';
import { NavItem } from '@/shared/ui/navItem';
import styles from '../HeaderDesktop/HeaderDesktop.module.scss';
import style from './HeaderLaptop.module.scss';
import vasilievskyLogo from '/public/_static/logo.svg';
import ArrowIcon from '/public/_static/chevron-down.svg';
import Button from '@/shared/ui/button';
// import { Input } from '@/shared/ui/input';
import clsx from 'clsx';
import type { MenuItem } from '@/shared/api/bitrix/menu/schema';
import Link from 'next/link';

type HeaderLaptopProps = {
  menu: MenuItem[] | null;
};

export function HeaderLaptop({ menu }: HeaderLaptopProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const activeItem = menu?.find((item) => item.text === activeDropdown && item.children.length > 0);

  if (!menu) return null;

  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles['header-wrapper']}>
          <nav className={styles.nav}>
            <Button variant="secondary" className={style['button-menu']} onClick={() => setMenuOpen((prev) => !prev)}>
              <Image
                src={menuOpen ? '/_static/close.svg' : '/_static/burger.svg'}
                alt={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
                width={18}
                height={18}
              />
              Меню
            </Button>

            {/* <Input className={style.input} /> */}
            <Link href="/" className={style['logo-wrapper']}>
              <Image
                src={vasilievskyLogo}
                className={style.logo}
                alt="Васильевский парк отель"
                width={172}
                height={83}
              />
            </Link>
            <div className={styles.right}>
              <div className={clsx(styles['right-item'], style['right-item-phone'])}>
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
          </nav>
        </div>

        {menuOpen && (
          <div
            className={clsx(style['menu-wrapper-laptop'], styles['menu-wrapper'], styles['menu-open'])}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <ul className={styles.menu}>
              {menu.map((item) => {
                const hasChildren = item.children.length > 0;
                const isOpen = activeDropdown === item.text;

                const handleDropdownClick = () => {
                  if (!hasChildren) return;
                  setActiveDropdown((prev) => (prev === item.text ? null : item.text));
                };

                return (
                  <li key={item.link}>
                    {hasChildren ? (
                      <div className={styles['dropdown-trigger']} onClick={handleDropdownClick}>
                        {item.text}
                        <div className={clsx(styles['icon-wrapper'], isOpen && styles['icon-open'])}>
                          <Image src={ArrowIcon} alt="Стрелка" width={24} height={24} />
                        </div>
                      </div>
                    ) : (
                      <NavItem label={item.text} href={item.link} />
                    )}
                  </li>
                );
              })}
            </ul>

            <div
              className={clsx(
                style['dropdown-panel-laptop'],
                styles['dropdown-panel'],
                activeDropdown && styles['panel-open'],
              )}
            >
              <div className={styles['dropdown-content']}>
                {activeItem?.children.map((child) => (
                  <NavItem key={child.link} label={child.text} href={child.link} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
