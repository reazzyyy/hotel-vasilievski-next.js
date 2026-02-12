'use client';

import { useState } from 'react';
import Image from 'next/image';
import { NavItem } from '@/shared/ui/navItem';
import stylesHeaderDesktop from '../HeaderDesktop/HeaderDesktop.module.scss';

import style from './HeaderTablet.module.scss';
import vasilievskyLogo from '/public/_static/logo.svg';
import ArrowIcon from '/public/_static/chevron-down.svg';
import Button from '@/shared/ui/button';
// import { Input } from '@/shared/ui/input';
import clsx from 'clsx';
import type { MenuItem } from '@/shared/api/bitrix/menu/schema';
import Link from 'next/link';

type HeaderTabletProps = {
  menu: MenuItem[] | null;
};

export function HeaderTablet({ menu }: HeaderTabletProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const activeItem = menu?.find((item) => item.text === activeDropdown && item.children.length > 0);

  if (!menu) return null;

  return (
    <header className={clsx('header-tablet', stylesHeaderDesktop.header)}>
      <div className={clsx('container', stylesHeaderDesktop['header__container'])}>
        <div className={stylesHeaderDesktop['header__wrapper']}>
          <nav className={stylesHeaderDesktop['header__nav']}>
            <Button
              variant="icon-secondary"
              onClick={() => {
                setMenuOpen((prev) => !prev);
                if (menuOpen) setActiveDropdown(null);
              }}
            >
              <Image
                src={menuOpen ? '/_static/close.svg' : '/_static/burger.svg'}
                alt={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
                width={16}
                height={16}
              />
            </Button>

            <Link href="/" className={stylesHeaderDesktop['header__logo']}>
              <Image
                src={vasilievskyLogo}
                className={stylesHeaderDesktop.logo}
                alt="Васильевский парк отель"
                width={172}
                height={83}
              />
            </Link>

            <div className={stylesHeaderDesktop.right}>
              <div className={stylesHeaderDesktop['header__right']}>
                <Button link="/booking">Забронировать</Button>
                <div className={stylesHeaderDesktop['header__right-item']}>
                  <Button variant="icon" link='#fos2'>
                    <Image src="/_static/pen-line-white.svg" alt="pen-line" width={24} height={24} />
                  </Button>
                </div>
              </div>
            </div>
          </nav>
        </div>

        {menuOpen && (
          <div className={clsx(stylesHeaderDesktop['is-dropdown-open'], stylesHeaderDesktop['header__dropdown'])}>
            <ul className={clsx(stylesHeaderDesktop['header__menu'], style['header-tablet__menu'])}>
              {menu.map((item) => {
                const hasChildren = item.children.length > 0;
                const isOpen = activeDropdown === item.text;
                return (
                  <li key={item.link} className={stylesHeaderDesktop['header__menu-item']}>
                    {hasChildren ? (
                      <div
                        className={stylesHeaderDesktop['header__dropdown-trigger']}
                        onClick={() => setActiveDropdown((prev) => (prev === item.text ? null : item.text))}
                      >
                        {item.text}
                        <div className={clsx(stylesHeaderDesktop['header__icon'], isOpen && stylesHeaderDesktop['is-icon-open'])}>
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

            <div className={clsx(style['header-tablet__phone-wrapper'])}>
              <a className={style['header-tablet__phone']} href="tel:+78469226737">
                +7 (846) 922-67-37
              </a>
              <span>Бронирование круглосуточно</span>
            </div>

            <div
              className={clsx(
                stylesHeaderDesktop['header__dropdown-panel'],
                activeDropdown && stylesHeaderDesktop['panel-open'],
              )}
            >
              <div className={style['header-tablet__dropdow-content']}>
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
