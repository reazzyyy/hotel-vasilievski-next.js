import Link from 'next/link';

type NavigationItemProps = {
  label: string;
  href: string;
};


export function NavItem({ label, href }: NavigationItemProps) {
  return <Link href={href}>{label}</Link>;
};