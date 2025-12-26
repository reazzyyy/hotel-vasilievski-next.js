import type { ReactNode } from 'react';

export interface HeroProps {
  title?: string | ReactNode;
  subtitle?: string | ReactNode;
  background?: {
    video?: string;
    image?: string;
  };
  overlay?: boolean;
  className?: string;
  children?: ReactNode;
}

