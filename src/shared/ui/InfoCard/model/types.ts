export type CardProps = {
  id: string;
  images: string;
  title?: string;
  date?: string;
  className?: string;
  href?: string
  onClick?: (id: string) => void;
};
