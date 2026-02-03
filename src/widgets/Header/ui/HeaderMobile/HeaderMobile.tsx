'use client';

import { useState, useRef, useLayoutEffect, useCallback } from 'react';
import Image from 'next/image';
import clsx from 'clsx';

import styles from './HeaderMobile.module.scss';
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
      <header ref={headerRef} className={clsx(styles.header, menuOpen && styles['header-open'])}>
        <div className="container">
          <div className={styles.bar}>
            <Button variant="icon-secondary" className={styles.burger} onClick={toggleMenu}>
              <Image
                src={menuOpen ? CloseIcon : BurgerIcon}
                alt={menuOpen ? 'Закрыть меню' : 'Меню'}
                width={24}
                height={24}
              />
            </Button>
            <Link href="/" className={menuOpen ? styles.logoOpen : styles.logo}>
              <Image src={menuOpen ? LogoWhite : Logo} alt="Логотип" width={172} height={83} />
            </Link>
            <Button variant="icon" className={styles['phone-button']}>
              <Image src={PhoneIcon} alt="Позвонить" width={24} height={24} />
            </Button>
          </div>
        </div>
      </header>

      <aside className={clsx(styles.panel, menuOpen && styles.open)} style={{ paddingTop: (headerHeight || 60) + 45 }}>
        <div className="container">
          {/* <Input placeholder="поиск" /> */}
          <nav className={styles.menu}>
            <ul>
              {menu.map((item) => {
                const hasChildren = item.children.length > 0;
                const isOpen = activeDropdown === item.text;

                return (
                  <li key={item.link} className={clsx(styles['menu-item'], isOpen && styles.open)}>
                    {hasChildren ? (
                      <>
                        <div className={styles['item-header']} onClick={() => toggleDropdown(item.text)}>
                          <span>{item.text}</span>
                          <Image
                            src={ArrowIcon}
                            alt=""
                            width={24}
                            height={24}
                            className={clsx(isOpen && styles.rotated)}
                          />
                        </div>
                        <ul className={clsx(styles.dropdown, isOpen && styles.open)}>
                          {item.children.map((child) => (
                            <li key={child.link}>
                              <NavItem label={child.text} href={child.link} onClick={closeMenu} />
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <NavItem label={item.text} href={item.link} className={styles['item-header']} onClick={closeMenu} />
                    )}
                  </li>
                );
              })}
            </ul>

            <div className={styles.footer}>
              <div className={styles['footer-phone']}>
                <a href="tel:+78469226737" className={styles.phone}>
                  +7 (846) 922-67-37
                </a>
                <span>Бронирование круглосуточно</span>
              </div>

              <Button link="/booking" variant="tertiary" className={styles['footer-button']}>
                Забронировать
              </Button>
            </div>
          </nav>
        </div>
      </aside>
    </>
  );
}
