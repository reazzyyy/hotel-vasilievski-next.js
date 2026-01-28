
import { SpaCardsSection } from './ui/SpaCards';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';

export function SpaPage() {
  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Спа-центр',
    href: '/spa',
  }];
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <SpaCardsSection/>
    </>
  );
}
