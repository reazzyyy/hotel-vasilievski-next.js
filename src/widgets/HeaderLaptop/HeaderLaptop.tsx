'use client';

import { useState } from 'react';
import Image from 'next/image';
import { NavItem } from '../../shared/ui/navItem/NavItem';
import styles from '../HeaderDesktop/HeaderDesktop.module.scss';
import style from './HeaderLaptop.module.scss';
import vasilievskyLogo from '/public/logo.svg';
import ArrowIcon from '/public/chevron-down.svg';
import { Button } from '../../shared/ui/button/Button'
import {Input} from '../../shared/ui/input/Input'
import clsx from 'clsx';
import { MENU, type MenuItem } from '../../shared/data/menu';



export function HeaderLaptop() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

    const activeDropdownItems = MENU.find(
        (item): item is MenuItem & { type: 'dropdown' } =>
            item.type === 'dropdown' && item.label === activeDropdown,
    );

    return (
      <header className={styles.header}   >
        <div className="container">
          <div className={styles['header-wrapper']}>
            <nav className={styles.nav}>
            <Button
              variant="secondary"
              className={style['button-menu']}
              onClick={() => setMenuOpen(prev => !prev)}
              >
              <Image
                src={menuOpen ? "/close.svg" : "/burger.svg"} 
                alt={menuOpen ? "Закрыть меню" : "Открыть меню"}
                width={24}
                height={24}
              />
              Меню
            </Button>

        <Input className={style.input}/>

        <Image
          src={vasilievskyLogo}
          className={style.logo}
          alt="Васильевский парк отель"
          width={172}
          height={83}
        />

        <div className={styles.right}>
          <div className={clsx(styles['right-item'],style['right-item-phone'])}>
            <a className={styles.phone} href="tel:+78469226737">+7 (846) 922-67-37</a>
            <span>Бронирование круглосуточно</span>
          </div>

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
      <div
          className={clsx(style['menu-wrapper-laptop'], styles['menu-wrapper'], styles['menu-open'])}
          onMouseLeave={() => setActiveDropdown(null)}
        >
        <ul className={styles.menu}>
          {MENU.map(item => {
            const isOpen = activeDropdown === item.label;
            return (
              <li
                key={item.label}
                onMouseEnter={() => item.type === 'dropdown' && setActiveDropdown(item.label)}
              >
                {item.type === 'link' ? (
                  <NavItem label={item.label} href={item.href} />
                ) : (
                  <div className={styles['dropdown-trigger']}>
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

        <div
          className={clsx(
            style['dropdown-panel-laptop'],
            styles['dropdown-panel'],
            activeDropdown && styles['panel-open']
          )}
        >
          <div className={styles['dropdown-content']}>
            {MENU.find(i => i.label === activeDropdown)?.items.map(i => (
              <NavItem key={i.href} label={i.label} href={i.href} />
            ))}
          </div>
        </div>
      </div>
    )}
  </div>
</header>
    );
}
