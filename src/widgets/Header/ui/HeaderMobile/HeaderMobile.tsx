'use client';

import { useState, useRef, useLayoutEffect, useCallback } from 'react';
import Image from 'next/image';
import clsx from 'clsx';

import styles from './HeaderMobile.module.scss';
import stylesHeaderDesktop from '../HeaderDesktop/HeaderDesktop.module.scss';

import { NavItem } from '@/shared/ui/navItem';
import Button from '@/shared/ui/button';
// import { Input } from '@/shared/ui/input';

import Logo from '/public/_static/logo.svg';
import LogoWhite from '/public/_static/logo-white.svg';
import BurgerIcon from '/public/_static/burger.svg';
import CloseIcon from '/public/_static/close-white.svg';
import ArrowIcon from '/public/_static/chevron-down-white.svg';
import PhoneIcon from '/public/_static/phone-icon.svg';
import type { MenuItem } from '@/shared/api/bitrix/menu/schema';
import Link from 'next/link';

type HeaderMobileProps = {
  menu: MenuItem[] | null;
};

export function HeaderMobile({ menu }: HeaderMobileProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [headerHeight, setHeaderHeight] = useState(0);

  const headerRef = useRef<HTMLElement>(null);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    setActiveDropdown(null);
  }, []);


  useLayoutEffect(() => {
    if (!headerRef.current) return;
    const updateHeight = () => setHeaderHeight(headerRef.current!.offsetHeight);
    updateHeight();
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, []);

  const toggleDropdown = (text: string) => {
    setActiveDropdown((prev) => (prev === text ? null : text));
  };

  const toggleMenu = () => {
    setMenuOpen((prev) => {
      const newValue = !prev;
      if (!newValue) {
        setActiveDropdown(null);
      }
      return newValue;
    });
  };

  if (!menu) return null;

  return (
    <>
      <header ref={headerRef} className={clsx(styles['header-mobile'], menuOpen && styles['header-mobile_open'])}>
        <div className="container">
          <div className={styles['header-mobile__bar']}>
            <Button variant="icon-secondary" className={styles['header-mobile__burger']} onClick={toggleMenu}>
              <Image
                src={menuOpen ? CloseIcon : BurgerIcon}
                alt={menuOpen ? 'Закрыть меню' : 'Меню'}
                width={24}
                height={24}
              />
            </Button>
            <Link href="/" className={menuOpen ? styles['header-mobile__logo_open'] : styles['header-mobile__logo']}>
              <Image src={menuOpen ? LogoWhite : Logo} alt="Логотип" width={172} height={83} />
            </Link>
            <Button onClick={() => setMenuOpen(false)} variant="icon" link='#fos2' className={styles['header-mobile__phone-button']}>
              <Image src="/_static/send-white.svg" alt="send" width={24} height={24} />
            </Button>
          </div>
        </div>
      </header>

      <aside className={clsx(styles['aside-panel'], menuOpen && styles['aside-panel_open'])} style={{ paddingTop: (headerHeight || 60) + 45 }}>
        <div className="container">
          <nav>
            <ul className={styles['aside-panel__menu']}>
              {menu.map((item) => {
                const hasChildren = item.children.length > 0;
                const isOpen = activeDropdown === item.text;

                return (
                  <li key={item.link} className={clsx(styles['aside-panel__menu-item'], isOpen && styles.open)}>
                    {hasChildren ? (
                      <>
                        <div className={styles['aside-panel__item-header']} onClick={() => toggleDropdown(item.text)}>
                          <span>{item.text}</span>
                          <Image
                            src={ArrowIcon}
                            alt=""
                            width={24}
                            height={24}
                            className={clsx(isOpen && styles['aside-panel__arrow_rotated'])}
                          />
                        </div>
                        <ul className={clsx(styles['aside-panel__dropdown'], isOpen && styles['aside-panel__dropdown_open'])}>
                          {item.children.map((child) => (
                            <li key={child.link}>
                              <NavItem label={child.text} href={child.link} onClick={closeMenu} />
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <NavItem label={item.text} href={item.link} className={styles['aside-panel__item-header']} onClick={closeMenu} />
                    )}
                  </li>
                );
              })}
            </ul>

            <div className={styles['aside-panel__footer']}>
              <div className={styles['aside-panel__footer-phone']}>
                <a href="tel:+78469226737" className={styles['aside-panel__phone']}>
                  +7 (846) 922-67-37
                </a>
                <span>Бронирование круглосуточно</span>
              </div>

              <Button
                link="/booking"
                variant="tertiary"
                className={styles['aside-panel__footer-button']}
                fullWidth
              >
                Забронировать
              </Button>
            </div>
          </nav>
        </div>
      </aside>
    </>
  );
}
