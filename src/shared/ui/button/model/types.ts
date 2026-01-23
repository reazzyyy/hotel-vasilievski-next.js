import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';

export type ButtonAsButton = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'icon' | 'icon-secondary' | 'icon-white' | 'transparent';
  icon?: string;
  link?: never;
};

export type ButtonAsLink = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'icon' | 'icon-secondary' | 'icon-white' | 'transparent';
  icon?: string;
  link: string;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;
