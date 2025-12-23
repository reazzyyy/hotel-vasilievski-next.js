'use client';
import { useState } from 'react';
import styles from './Checkbox.module.scss';

type CheckboxProps = {
  id: string;
  label: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
};

export default function Checkbox({ id, label, checked, defaultChecked = false, onChange }: CheckboxProps) {
  const isControlled = checked !== undefined;
  const [internalChecked, setInternalChecked] = useState(defaultChecked);

  const isChecked = isControlled ? checked : internalChecked;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) {
      setInternalChecked(e.target.checked);
    }
    onChange?.(e.target.checked);
  };

  return (
    <label className={styles.checkbox} htmlFor={id}>
      <input id={id} type="checkbox" className={styles.input} checked={isChecked} onChange={handleChange} />
      <span className={styles.checkmark}>
        <img src="/checked.svg" alt="" className={styles.icon} />
      </span>
      <span className={styles.label}>{label}</span>
    </label>
  );
}
