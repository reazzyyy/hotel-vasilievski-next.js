import type { Promotion } from './schema';
import type { ServiceCardProps } from '@/shared/ui/serviceCard/model';

/** Добавляет href к карточке акции (API уже возвращает формат ServiceCard). */
export function mapPromotionToServiceCard(
  item: Promotion,
  basePath = '/promotion'
): ServiceCardProps {
  return {
    ...item,
    href: item.href ?? `${basePath}/${item.id}`,
  };
}
