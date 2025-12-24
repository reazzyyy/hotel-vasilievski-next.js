'use client';

import { useState, useRef, useLayoutEffect, useEffect } from 'react';
import Image from 'next/image';
import clsx from 'clsx';

import styles from './HeaderMobile.module.scss';
import { NavItem } from '../../shared/ui/navItem/NavItem';
import { Button } from '../../shared/ui/button/Button';

import Logo from '/public/logo.svg';
import BurgerIcon from '/public/burger.svg';
import CloseIcon from '/public/close.svg';
import ArrowIcon from '/public/chevron-down.svg';
import PhoneIcon from '/public/phone.svg';

type MenuItem =
    | { type: 'link'; label: string; href: string }
    | { type: 'dropdown'; label: string; items: { label: string; href: string }[] };

const MENU: MenuItem[] = [
    {
        type: 'dropdown',
        label: 'Отель',
        items: [
            { label: 'Об отеле', href: '#1' },
            { label: 'События', href: '#2' },
            { label: 'Фотогалерея', href: '#3' },
        ],
    },
    {
        type: 'dropdown',
        label: 'Номера',
        items: [
            { label: 'Стандарт', href: '#5' },
            { label: 'Люкс', href: '#6' },
        ],
    },
    { type: 'link', label: 'Акции', href: '#promo' },
    {
        type: 'dropdown',
        label: 'Ресторан',
        items: [
            { label: 'Меню', href: '#menu' },
            { label: 'Бронирование столика', href: '#booking' },
        ],
    },
    {
        type: 'dropdown',
        label: 'Досуг',
        items: [
            { label: 'Афиша', href: '#events' },
            { label: 'Экскурсии', href: '#tours' },
        ],
    },
    {
        type: 'dropdown',
        label: 'Спа',
        items: [
            { label: 'SPA-программы', href: '#spa' },
            { label: 'Массаж', href: '#massage' },
        ],
    },
    { type: 'link', label: 'Корпоративы', href: '#corp' },
];

export function HeaderMobile() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const [headerHeight, setHeaderHeight] = useState(0);

    const headerRef = useRef<HTMLElement>(null);

    useLayoutEffect(() => {
        if (!headerRef.current) return;
        const updateHeight = () => setHeaderHeight(headerRef.current!.offsetHeight);
        updateHeight();
        window.addEventListener('resize', updateHeight);
        return () => window.removeEventListener('resize', updateHeight);
    }, []);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : '';
    }, [menuOpen]);


    const toggleDropdown = (label: string) => {
        setActiveDropdown(prev => (prev === label ? null : label));
    };

    const closeMenu = () => {
        setMenuOpen(false);
        setActiveDropdown(null);
    };

    return (
        <>
            <header ref={headerRef} className={clsx(styles.header, menuOpen && styles.headerOpen)}>
                <div className={styles.bar}>
                    <Button variant="icon" className={styles.burger} onClick={() => setMenuOpen(prev => !prev)}>
                        <Image
                            src={menuOpen ? CloseIcon : BurgerIcon}
                            alt={menuOpen ? "Закрыть меню" : "Меню"}
                            width={24}
                            height={24}
                        />
                    </Button>


                    <Image src={Logo} alt="Логотип" width={172} height={83} />

                    <Button variant="icon">
                        <Image src={PhoneIcon} alt="Позвонить" width={20} height={20} />
                    </Button>
                </div>
            </header>
            {menuOpen && <div className={clsx(styles.backdrop)} onClick={() => setMenuOpen(false)} />}
            <aside
                className={clsx(styles.panel, menuOpen && styles.open)}
                style={{ paddingTop: headerHeight || 60 }}
            >
                <nav className={styles.menu}  >
                    <ul className={styles.menuList}>
                        {MENU.map(item => {
                            const isOpen = activeDropdown === item.label;

                            if (item.type === 'link') {
                                return (
                                    <li key={item.label} onClick={closeMenu}>
                                        <NavItem label={item.label} href={item.href} />
                                    </li>
                                );
                            }

                            return (
                                <li key={item.label}>
                                    <button
                                        className={styles.dropdownTrigger}
                                        onClick={() => toggleDropdown(item.label)}
                                    >
                                        {item.label}
                                        <Image
                                            src={ArrowIcon}
                                            alt=""
                                            width={20}
                                            height={20}
                                            className={clsx(isOpen && styles.rotated)}
                                        />
                                    </button>

                                    {isOpen && (
                                        <div className={styles.dropdown}>
                                            {item.items.map(sub => (
                                                <NavItem
                                                    key={sub.href}
                                                    label={sub.label}
                                                    href={sub.href}
                                                    onClick={closeMenu}
                                                />
                                            ))}
                                        </div>
                                    )}
                                </li>
                            );
                        })}
                    </ul>

                    <div className={styles.footer}>
                        <a href="tel:+78469226737" className={styles.phone}>
                            +7 (846) 922-67-37
                        </a>
                        <span>Бронирование круглосуточно</span>
                    </div>
                </nav>
            </aside>
        </>
    );
}
