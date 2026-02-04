import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';

export type ButtonAsButton = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'icon' | 'icon-secondary' | 'icon-white' | 'transparent';
  icon?: string;
  link?: never;
  target?: never;
  fullWidth?: boolean;
};

export type ButtonAsLink = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'target'> & {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'icon' | 'icon-secondary' | 'icon-white' | 'transparent';
  icon?: string;
  link: string;
  target?: boolean | string;
  fullWidth?: boolean; 
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;
