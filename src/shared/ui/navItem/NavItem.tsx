import Link from 'next/link';
import style from './NavItem.module.scss'

type NavigationItemProps = {
  label: string;
  href: string;
};


export function NavItem({ label, href }: NavigationItemProps) {
  return <Link className={style.link} href={href}>{label}</Link>;
};