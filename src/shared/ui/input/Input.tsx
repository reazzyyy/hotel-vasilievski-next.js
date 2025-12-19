import clsx from 'clsx';
import { useId } from 'react';
import type { InputHTMLAttributes } from 'react';
import styles from './Input.module.scss';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string | null;
  variant?: 'default' | 'error';
};

export function Input({ className, variant = 'default', label = null, id, ...rest }: InputProps) {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className={styles.wrapper}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}
      <input id={inputId} className={clsx(styles.input, variant === 'error' && styles.error, className)} {...rest} />
    </div>
  );
}
