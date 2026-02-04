
import { RestSection } from './ui/RestSection';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';

export function LeisurePage() {
  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Досуг',
    href: '/leisure',
  }];

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <RestSection/>
    </>
  );
}
