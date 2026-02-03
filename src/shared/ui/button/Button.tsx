import clsx from 'clsx';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import type { ButtonProps } from './model';

import styles from './Button.module.scss';

export default function Button({ children, className, variant = 'primary', icon = '', link, target, ...rest }: ButtonProps) {
  return link ? (
    <Link
      className={clsx(styles.button, styles[variant], className)}
      {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
      href={link}
      target={target ? '_blank' : undefined}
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
