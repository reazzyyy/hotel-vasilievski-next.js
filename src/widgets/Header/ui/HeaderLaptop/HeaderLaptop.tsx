'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import clsx from 'clsx';

import type { MenuItem } from '@/shared/api/bitrix/menu/schema';
import { NavItem } from '@/shared/ui/navItem';
import Button from '@/shared/ui/button';

import vasilievskyLogo from '/public/_static/logo.svg';
import ArrowIcon from '/public/_static/chevron-down.svg';

import stylesHeaderDesktop from '../HeaderDesktop/HeaderDesktop.module.scss';
import style from './HeaderLaptop.module.scss';

type HeaderLaptopProps = {
  menu: MenuItem[] | null;
};

export function HeaderLaptop({ menu }: HeaderLaptopProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const activeItem = menu?.find((item) => item.text === activeDropdown && item.children.length > 0);

  if (!menu) return null;

  return (
    <header className={clsx(stylesHeaderDesktop.header, style['header-laptop'])}>
      <div className={clsx('container', stylesHeaderDesktop['header__container'])}>
        <div className={stylesHeaderDesktop['header__wrapper']}>
          <nav className={stylesHeaderDesktop['header__nav']}>
            <Button variant='secondary' onClick={() => setMenuOpen((prev) => !prev)}>
              <Image
                src={menuOpen ? '/_static/close.svg' : '/_static/burger.svg'}
                alt={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
                width={18}
                height={18}
              />
              Меню
            </Button>

            <Link href="/" className={stylesHeaderDesktop['header__logo']}>
              <Image
                src={vasilievskyLogo}
                alt="Васильевский парк отель"
                width={172}
                height={83}
              />
            </Link>
            <div className={stylesHeaderDesktop['header__nav-right']}>
              <div className={clsx(stylesHeaderDesktop['header__right-item'])}>
                <a className={stylesHeaderDesktop['header__phone']} href="tel:+78469226737">
                  +7 (846) 922-67-37
                </a>
                <span>Бронирование круглосуточно</span>
              </div>

              <div className={stylesHeaderDesktop['header__right-item']}>
                <Button link="/booking">Забронировать</Button>
              </div>
              <div className={stylesHeaderDesktop['header__right-item']}>
                <Button variant="icon-secondary" link='#fos2'>
                  <Image className={stylesHeaderDesktop['header__icon-send']} src="/_static/send.svg" alt="send" width={24} height={24} />
                </Button>
              </div>
            </div>
          </nav>
        </div>

        {menuOpen && (
          <div
            className={clsx(style['header-laptop__menu-wrapper'], style['is-menu-open'])}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <ul className={clsx(stylesHeaderDesktop['header__menu'], style['header-laptop__menu'])}>
              {menu.map((item) => {
                const hasChildren = item.children.length > 0;
                const isOpen = activeDropdown === item.text;

                const handleDropdownClick = () => {
                  if (!hasChildren) return;
                  setActiveDropdown((prev) => (prev === item.text ? null : item.text));
                };

                return (
                  <li key={item.link} className={stylesHeaderDesktop['header__menu-item']}>
                    {hasChildren ? (
                      <Link href={item.link} className={stylesHeaderDesktop['header__dropdown-trigger']} onClick={() => setMenuOpen(false)} onMouseEnter={handleDropdownClick}>
                        {item.text}
                        <div className={clsx(stylesHeaderDesktop['header__icon'], isOpen && stylesHeaderDesktop['is-icon-open'])}>
                          <Image src={ArrowIcon} alt="Стрелка" width={24} height={24} />
                        </div>
                      </Link>
                    ) : (
                      <NavItem label={item.text} href={item.link} onClick={() => setMenuOpen(false)} />
                    )}
                  </li>
                );
              })}
            </ul>

            <div
              className={clsx(
                stylesHeaderDesktop['header__dropdown'],
                style['header-laptop__dropdown'],
                activeDropdown && stylesHeaderDesktop['is-dropdown-open'],
              )}
            >
              <div className={stylesHeaderDesktop['header__dropdown-content']}>
                {activeItem?.children.map((child) => (
                  <NavItem key={child.link} label={child.text} href={child.link} onClick={() => setMenuOpen(false)} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
