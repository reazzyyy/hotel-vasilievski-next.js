import clsx from 'clsx';
import type { ButtonHTMLAttributes } from 'react';
import styles from './Button.module.css';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'white';
};

export function Button({ className, variant = 'primary', ...rest }: ButtonProps) {
  return <button className={clsx(styles.button, styles[variant], className)} {...rest} />;
}
