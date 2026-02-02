export interface ServiceCardBadge {
  icon: string;
  text: string;
}

export interface ServiceCardProps {
  id: string;
  title: string;
  images: string;
  href?: string;
  serviseText?: string;
  className?: string;
  topLeftBadge?: ServiceCardBadge;
  topRightBadge?: ServiceCardBadge;

  isMobile?: boolean;      
  variant?: 'slider-card';
}

