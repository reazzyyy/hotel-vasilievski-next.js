import Link from 'next/link';
import style from './NavItem.module.scss';
import clsx from 'clsx';

type NavigationItemProps = {
  label: string;
  href: string;
  className?: string;
};

export function NavItem({ label, href, className }: NavigationItemProps) {
  return (
    <Link className={clsx(style.link, className)} href={href}>
      {label}
    </Link>
  );
}
