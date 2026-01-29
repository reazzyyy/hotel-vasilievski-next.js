import { InfoCardSection, EVENTS_DATA, INFO_DATA } from '@widgets/InfoCardSection';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import styles from './page.module.scss';

export default async function EventsPage({ searchParams }: { searchParams?: Promise<{ page?: string; }>; }) {
  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Об отеле',
    href: '/about',
  }, {
    label: 'События',
    href: '/events',
  }];
  const params = await searchParams;
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <InfoCardSection path="/events" searchParams={params} cards={EVENTS_DATA} title={INFO_DATA.title} className={styles.events} />
    </>
  );
}
