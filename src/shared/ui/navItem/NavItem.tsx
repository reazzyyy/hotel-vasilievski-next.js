  import Link from 'next/link';
  import style from './NavItem.module.scss';
  import clsx from 'clsx';

  type NavigationItemProps = {
    label: string;
    href: string;
    className?: string;
    onClick?: () => void;
  };

  export function NavItem({ label, href, className, onClick }: NavigationItemProps) {
    return (
      <Link className={clsx(style.link, className)} href={href} onClick={onClick}>
        {label}
      </Link>
    );
  }
