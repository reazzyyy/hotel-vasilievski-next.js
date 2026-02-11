import clsx from 'clsx';
import { useId } from 'react';

import type { InputProps } from './model';

import styles from './Input.module.scss';

export default function Input({ className, label = null, error, id, ...rest }: InputProps) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const hasError = error && error.length > 0;

  return (
    <div className={clsx(styles['input__wrapper'], className)}>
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
