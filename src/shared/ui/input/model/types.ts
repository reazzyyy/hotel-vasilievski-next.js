import type { InputHTMLAttributes } from 'react';

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string | null;
  variant?: 'default' | 'error' | null;
  error?: string[];
};
