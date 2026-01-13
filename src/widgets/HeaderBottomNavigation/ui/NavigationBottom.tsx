'use client';

import styles from './NavigationBottom.module.scss';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function NavigationBottom() {
  const pathname = usePathname()


  return (

      <nav className={styles.NavigationBottom}>

      <Link href="/"
        className={`${styles.NavigationBottom__link} ${
          pathname === '/' ? styles.NavigationBottom__link_active : ''
        }`}>
        {/* Главная иконка */}
        <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className={pathname === '/' ? 'active' : ''}>
          <defs>
            <mask id="home-fill-mask">
              <rect className="fill-rect" x="0" y="0" width="0" height="24" />
            </mask>
          </defs>
          {/* Контур */}
         
      <path d="M15 21V13C15 12.7348 14.8946 12.4804 14.7071 12.2929C14.5196 12.1054 14.2652 12 14 12H10C9.73478 12 9.48043 12.1054 9.29289 12.2929C9.10536 12.4804 9 12.7348 9 13V21" fill="#fff" stroke="#813038"/>
      <path d="M3 10C2.99993 9.70907 3.06333 9.42163 3.18579 9.15772C3.30824 8.89382 3.4868 8.6598 3.709 8.47201L10.709 2.47201C11.07 2.16692 11.5274 1.99953 12 1.99953C12.4726 1.99953 12.93 2.16692 13.291 2.47201L20.291 8.47201C20.5132 8.6598 20.6918 8.89382 20.8142 9.15772C20.9367 9.42163 21.0001 9.70907 21 10V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V10Z" fill="#fff" stroke='#fff'/>
      <path d="M15 21V13C15 12.7348 14.8946 12.4804 14.7071 12.2929C14.5196 12.1054 14.2652 12 14 12H10C9.73478 12 9.48043 12.1054 9.29289 12.2929C9.10536 12.4804 9 12.7348 9 13V21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="#fff" stroke="#813038"/>



        </svg>
        Главная
      </Link>

      <Link  href="/rent"
        className={`${styles.NavigationBottom__link} ${
          pathname === '/rent'
            ? styles.NavigationBottom__link_active
            : ''
        }`}>
        {/* Номера иконка */}
        <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className={pathname === '/rooms' ? 'active' : ''}>
        <path d="M11 20H2M19 20L12.242 21.689C12.0946 21.7258 11.9408 21.7285 11.7922 21.6969C11.6436 21.6653 11.5042 21.6003 11.3845 21.5068C11.2648 21.4133 11.1679 21.2938 11.1013 21.1573C11.0347 21.0208 11 20.8709 11 20.719V4.562C11.0002 4.25818 11.0696 3.9574 11.203 3.68441C11.3363 3.41143 11.5301 3.17241 11.7697 2.98551C12.0092 2.79861 12.2882 2.66874 12.5854 2.60575C12.8826 2.54277 13.1902 2.54832 13.485 2.622L17.485 3.622C17.9177 3.73015 18.3018 3.97982 18.5763 4.33133C18.8508 4.68284 18.9999 5.11601 19 5.562V20ZM19 20H22M11 4H8C7.46957 4 6.96086 4.21071 6.58579 4.58579C6.21071 4.96086 6 5.46957 6 6V20M14 12H14.01" stroke="#838A8D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="#fff"/>

        </svg>
        Номера
      </Link>

      <Link href="/about"
        className={`${styles.NavigationBottom__link} ${
          pathname === '/about'
            ? styles.NavigationBottom__link_active
            : ''
        }`}>
         <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className={pathname === '/contacts' ? 'active' : ''}>
          <path d="M13.832 16.568C14.0385 16.6628 14.2712 16.6845 14.4917 16.6294C14.7122 16.5744 14.9073 16.4458 15.045 16.265L15.4 15.8C15.5863 15.5516 15.8279 15.35 16.1056 15.2111C16.3833 15.0723 16.6895 15 17 15H20C20.5304 15 21.0391 15.2107 21.4142 15.5858C21.7893 15.9609 22 16.4696 22 17V20C22 20.5304 21.7893 21.0391 21.4142 21.4142C21.0391 21.7893 20.5304 22 20 22C15.2261 22 10.6477 20.1036 7.27208 16.7279C3.89642 13.3523 2 8.7739 2 4C2 3.46957 2.21071 2.96086 2.58579 2.58579C2.96086 2.21071 3.46957 2 4 2H7C7.53043 2 8.03914 2.21071 8.41421 2.58579C8.78929 2.96086 9 3.46957 9 4V7C9 7.31049 8.92771 7.61672 8.78885 7.89443C8.65 8.17214 8.44839 8.41371 8.2 8.6L7.732 8.951C7.54842 9.09118 7.41902 9.29059 7.36579 9.51535C7.31256 9.74012 7.33878 9.97638 7.44 10.184C8.80668 12.9599 11.0544 15.2048 13.832 16.568Z" stroke="#838A8D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="#fff"/>

        </svg>
        Контакты
      </Link>

    </nav>
    )
  }
