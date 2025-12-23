import { NavItem } from '../navItem/NavItem';
import { Dropdown } from '../dropdown/Dropdown';
import styles from './Header.module.scss';

// простые пункты меню (без дропдауна)
const navItems = [
  { label: 'Отель', href: '/' },
  { label: 'Ресторан', href: '/restaurant' },
  { label: 'Контакты', href: '/contacts' },
];

export function Header() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <ul>
          {navItems.map((item) => (
            <li key={item.label}>
              <NavItem label={item.label} href={item.href} />
            </li>
          ))}

          <li>
            <Dropdown
              label="Номера"
              items={[
                { label: 'Стандарт', href: '/rooms/standard' },
                { label: 'Люкс', href: '/rooms/lux' },
              ]}
            />
          </li>
        </ul>
      </nav>
    </header>
  );
}