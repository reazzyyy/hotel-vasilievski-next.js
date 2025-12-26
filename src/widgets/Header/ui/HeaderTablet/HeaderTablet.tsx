'use client';

import { useState} from 'react';
import Image from 'next/image';
import { NavItem } from '../../../../shared/ui/navItem/NavItem';
import styles from '../HeaderDesktop/HeaderDesktop.module.scss';
import style from './HeaderTablet.module.scss';
import vasilievskyLogo from '/public/logo.svg';
import ArrowIcon from '/public/chevron-down.svg';
import { Button } from '../../../../shared/ui/button/Button'
import { Input } from '../../../../shared/ui/input/Input'
import clsx from 'clsx';
import { MENU, type MenuItem } from '../../../../shared/data/menu';

export function HeaderTablet() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <header className={clsx('header-tablet', styles.header)}>
      <div className={clsx('container', styles['header-container'])}>
        <div className={styles['header-wrapper']}>
          <nav className={styles.nav}>
          <Button variant="icon-secondary"
           className={style['button-menu']}
           onClick={() => setMenuOpen(prev => !prev)}
           >
            <Image
                src={menuOpen ? "/close.svg" : "/burger.svg"} 
                alt={menuOpen ? "Закрыть меню" : "Открыть меню"}
                width={16}
                height={16}
              /></Button>
             <Input placeholder="Поиск" className={styles['header-input']} />

             <div className={clsx(styles['logo-wrapper'], style['logo-wrapper-tablet'])}>
            <Image
              src={vasilievskyLogo}
              className={styles.logo}
              alt="Васильевский парк отель"
              width={172}
              height={83}
            />
            </div>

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
          <div className={clsx(styles['menu-wrapper'], styles['menu-open'], style['menu-wrapper-tablet'])}>
            <ul className={clsx(styles.menu, style['menu-tablet'])}>
              {MENU.map(item => {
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
                        <div className={clsx(styles['icon-wrapper'], isOpen && styles['icon-open'])}>
                          <Image src={ArrowIcon} alt="Стрелка" width={24} height={24} />
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className={clsx(styles['dropdown-panel'], activeDropdown && styles['panel-open'], style['dropdown-panel-tablet'])}>
              <div className={styles['dropdown-content']}>
                {MENU.find(i => i.label === activeDropdown)?.items.map(i => (
                  <NavItem key={i.href} label={i.label} href={i.href} />
                ))}
              </div>
            </div>
            <div className={clsx(styles['right-item'], style['right-item-tablet'])}>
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
