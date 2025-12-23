import clsx from 'clsx';
import type { ButtonHTMLAttributes } from 'react';
import styles from './Button.module.css';
import Image from 'next/image';
import Link from 'next/link';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'icon';
  icon?: string;
  link?: string;
};

export default function Button({
  children,
  className,
  variant = 'primary',
  icon = '',
  link = '',
  ...rest
}: ButtonProps) {
  return (
    <button className={clsx(styles.button, styles[variant], className)} {...rest}>
      {link ? <Link href={link}>{children}</Link> : children}
    </button>
  );
}
