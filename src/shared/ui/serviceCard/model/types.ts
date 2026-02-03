import { z } from 'zod';

export type ServiceCardBadge = { icon: string; text: string };

// export interface ServiceCardProps {
//   id: string;
//   title: string;
//   images: string;
//   href?: string;

//   serviseText?: string;

//   className?: string;

//   topLeftBadge?: ServiceCardBadge;
//   topRightBadge?: ServiceCardBadge;
// }

export const ServiceCardSchema = z.object({
  id: z.string(),
  slug: z.string().optional(),
  title: z.string(),
  images: z.string(),
  href: z.string().optional(),
  description: z.string().optional(),
  className: z.string().optional(),
  topLeftBadge: z.object({
    icon: z.string(),
    text: z.string(),
  }).optional(),
  topRightBadge: z.object({
    icon: z.string(),
    text: z.string(),
  }).optional(),
});

export const ServiceCardsListSchema = z.array(ServiceCardSchema);

export type ServiceCard = z.infer<typeof ServiceCardSchema>;
export type ServiceCardsList = z.infer<typeof ServiceCardsListSchema>;


export type ServiceCardProps = ServiceCard;
