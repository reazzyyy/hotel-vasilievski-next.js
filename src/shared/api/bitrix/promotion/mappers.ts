import type { Promotion } from './schema';
import type { ServiceCardProps } from '@/shared/ui/serviceCard/model';

/** Единый маппер: API акций → формат карточки (ServiceCard). Одна точка истины для сопоставления полей. */
export function mapPromotionToServiceCard(
  item: Promotion,
  basePath = '/promotion'
): ServiceCardProps {
  return {
    id: item.id,
    title: item.title,
    images: item.images,
    href: `${basePath}/${item.id}`,
    topLeftBadge: item.allInclusive,
    topRightBadge: item.dateNumber,
  };
}
