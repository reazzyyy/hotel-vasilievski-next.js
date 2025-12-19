import styles from './Header.module.scss';
import Link from 'next/link';
export function Header() {
  return (
    <div className={styles.header}>
      Header
      <ul>
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/about">About</Link>
        </li>
      </ul>
    </div>
  );
}
