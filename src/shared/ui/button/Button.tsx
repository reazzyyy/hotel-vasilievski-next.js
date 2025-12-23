import clsx from 'clsx';
import type { ButtonHTMLAttributes, AnchorHTMLAttributes } from 'react';
import styles from './Button.module.css';
import Link from 'next/link';

type ButtonAsButton = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'icon';
  icon?: string;
  link?: never;
};

type ButtonAsLink = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'icon';
  icon?: string;
  link: string;
};

type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button({ children, className, variant = 'primary', icon = '', link, ...rest }: ButtonProps) {
  return link ? (
    <Link
      className={clsx(styles.button, styles[variant], className)}
      {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
      href={link}
    >
      {children}
    </Link>
  ) : (
    <button
      className={clsx(styles.button, styles[variant], className)}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
