'use client';
import { useState } from 'react';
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
  const isControlled = checked !== undefined;
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const hasError = error && error.length > 0;

  const isChecked = isControlled ? checked : internalChecked;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) {
      setInternalChecked(e.target.checked);
    }
    onChangeAction?.(e.target.checked);
  };

  return (
    <div className={styles['checkbox-wrapper']}>
      <label className={clsx(styles.checkbox, hasError && styles.error)} htmlFor={id}>
        <input
          id={id}
          name={name || id}
          type="checkbox"
          className={styles.input}
          checked={isChecked}
          onChange={handleChange}
          aria-invalid={hasError}
        />
        <span className={styles.checkmark}>
          <img src="/checked.svg" alt="" className={styles.icon} />
        </span>
        <span className={styles.label}>{label}</span>
      </label>
      {hasError && <span className={styles['error-message']}>{error[0]}</span>}
    </div>
  );
}
