import clsx from 'clsx';
import { useId } from 'react';
import type { InputHTMLAttributes } from 'react';
import styles from './Input.module.scss';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string | null;
  variant?: null | 'transparent';
  error?: string[];
};

export default function Input({ className, variant = null, label = null, error, id, ...rest }: InputProps) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const hasError = error && error.length > 0;

  return (
    <div className={styles['input__wrapper']}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={clsx(styles.input, styles.variant, hasError && styles.error, className)}
        aria-invalid={hasError}
        {...rest}
      />
      {hasError && <span className={styles['error-message']}>{error[0]}</span>}
    </div>
  );
}
