import styles from './Dropdown.module.scss'
import Link from 'next/link';

type DropdownItem = {
    label: string;
    href: string;
  }

  type DropdownProps = {
    label: string;
    items: DropdownItem[];
  }

export function Dropdown({label, items} : DropdownProps) {
    return (
         <div className={styles.container}>
            <div className={styles.trigger}>{label}</div>
            <div className={styles.menu}>
            {items.map((item) => (
                <Link
                    key={item.href}
                    href={item.href}
                    className={styles.item}
                >
                    {item.label}
                </Link>
))}
            </div>
         </div>
    )
}