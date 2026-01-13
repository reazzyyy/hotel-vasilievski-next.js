import styles from './Textarea.module.scss';
import clsx from 'clsx';
import type { TextareaHTMLAttributes } from 'react';

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  error?: string[];
};

export default function Textarea({ className, error, ...props }: TextareaProps) {
  const hasError = error && error.length > 0;

  return (
    <div className={styles['textarea__wrapper']}>
      <textarea
        className={clsx(styles.textarea, hasError && styles.error, className)}
        aria-invalid={hasError}
        {...props}
      />
      {hasError && <span className={styles['error-message']}>{error[0]}</span>}
    </div>
  );
}
