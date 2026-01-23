'use client';
import { useRef, useEffect } from 'react';
import clsx from 'clsx';
import styles from './Checkbox.module.scss';

type CheckboxProps = {
  id: string;
  name?: string;
  label: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChangeAction?: (checked: boolean) => void;
  error?: string[];
};

export default function Checkbox({
  id,
  name,
  label,
  checked,
  defaultChecked = false,
  onChangeAction,
  error,
}: CheckboxProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const isControlled = checked !== undefined;
  const hasError = error && error.length > 0;

  // Синхронизация для неконтролируемого режима (Server Actions)
  useEffect(() => {
    if (!isControlled && inputRef.current) {
      inputRef.current.checked = defaultChecked;
    }
  }, [defaultChecked, isControlled]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChangeAction?.(e.target.checked);
  };

  // Контролируемый режим
  if (isControlled) {
    return (
      <div className={styles['checkbox-wrapper']}>
        <label className={clsx(styles.checkbox, hasError && styles.error)} htmlFor={id}>
          <input
            id={id}
            name={name || id}
            type="checkbox"
            className={styles.input}
            checked={checked}
            onChange={handleChange}
            aria-invalid={hasError}
          />
          <span className={styles.checkmark}>
            <img src="/_static/checked.svg" alt="" className={styles.icon} />
          </span>
          <span className={styles.label}>{label}</span>
        </label>
        {hasError && <span className={styles['error-message']}>{error[0]}</span>}
      </div>
    );
  }

  // Неконтролируемый режим (для Server Actions)
  return (
    <div className={styles['checkbox-wrapper']}>
      <label className={clsx(styles.checkbox, hasError && styles.error)} htmlFor={id}>
        <input
          ref={inputRef}
          id={id}
          name={name || id}
          type="checkbox"
          className={styles.input}
          defaultChecked={defaultChecked}
          onChange={handleChange}
          aria-invalid={hasError}
        />
        <span className={styles.checkmark}>
          <img src="/_static/checked.svg" alt="" className={styles.icon} />
        </span>
        <span className={styles.label}>{label}</span>
      </label>
      {hasError && <span className={styles['error-message']}>{error[0]}</span>}
    </div>
  );
}
