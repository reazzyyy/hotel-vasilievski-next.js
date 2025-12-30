'use client';

import { useState, useRef, useLayoutEffect, useEffect } from 'react';
import Image from 'next/image';
import clsx from 'clsx';

import styles from './HeaderMobile.module.scss';
import { NavItem } from '@/shared/ui/navItem/NavItem';
import { Button } from '@/shared/ui/button/Button';
import { Input } from '@/shared/ui/input/Input';

import Logo from '/public/logo.svg';
import LogoWhite from '/public/logo-white.svg';
import BurgerIcon from '/public/burger.svg';
import CloseIcon from '/public/close-white.svg';
import ArrowIcon from '/public/chevron-down-white.svg';
import PhoneIcon from '/public/phone-icon.svg';
import type { MenuItem } from '@/shared/api/bitrix/menu/schema';
import Link from 'next/link';

type HeaderMobileProps = {
  menu: MenuItem[] | null;
};

export function HeaderMobile({ menu }: HeaderMobileProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [hideHeader, setHideHeader] = useState(false);

  const headerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!headerRef.current) return;
    const updateHeight = () => setHeaderHeight(headerRef.current!.offsetHeight);
    updateHeight();
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      setActiveDropdown(null);
    }
  }, [menuOpen]);

  useEffect(() => {
    let lastScroll = window.scrollY;

    const onScroll = () => {
      if (menuOpen) return;

      const current = window.scrollY;

      if (current > lastScroll && current > 80) {
        setHideHeader(true);
      } else {
        setHideHeader(false);
      }

      lastScroll = current;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  const toggleDropdown = (text: string) => {
    setActiveDropdown((prev) => (prev === text ? null : text));
  };

  if (!menu) return null;

  return (
    <>
      <header
        ref={headerRef}
        className={clsx(styles.header, menuOpen && styles['header-open'], hideHeader && styles.hidden)}
      >
        <div className="container">
          <div className={styles.bar}>
            <Button variant="icon-secondary" className={styles.burger} onClick={() => setMenuOpen((prev) => !prev)}>
              <Image
                src={menuOpen ? CloseIcon : BurgerIcon}
                alt={menuOpen ? 'Закрыть меню' : 'Меню'}
                width={24}
                height={24}
              />
            </Button>
            <div className={menuOpen ? styles.logoOpen : styles.logo}>
              <Link href="/">
                <Image src={menuOpen ? LogoWhite : Logo} alt="Логотип" width={172} height={83} />
              </Link>
            </div>
            <Button variant="icon" className={styles['phone-button']}>
              <Image src={PhoneIcon} alt="Позвонить" width={24} height={24} />
            </Button>
          </div>
        </div>
      </header>

      <aside className={clsx(styles.panel, menuOpen && styles.open)} style={{ paddingTop: (headerHeight || 60) + 45 }}>
        <div className="container">
          <Input placeholder="поиск" />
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
                              <NavItem label={child.text} href={child.link} />
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <NavItem label={item.text} href={item.link} className={styles['item-header']} />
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

              <Button variant="tertiary" className={styles['footer-button']}>
                Забронировать
              </Button>
            </div>
          </nav>
        </div>
      </aside>
    </>
  );
}
