import clsx from 'clsx';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import type { ButtonProps } from './model';

import styles from './Button.module.scss';

export default function Button({ children, className, variant = 'primary', icon = '', link, target,fullWidth = false, ...rest  }: ButtonProps) {
  const classes = clsx(styles.button, styles[variant], className, fullWidth && fullWidth && styles['full-width'] );

  return link ? (
    <Link
      className={classes}
      {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
      href={link}
      target={target ? '_blank' : undefined}
    >
      {children}
    </Link>
  ) : (
    <button
      className={classes}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
