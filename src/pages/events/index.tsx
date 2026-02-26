import { InfoCardSection, EVENTS_DATA, INFO_DATA } from '@widgets/InfoCardSection';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import styles from './page.module.scss';
import { getEventsPerPage } from '@shared/api/bitrix/events';
import { cookies } from 'next/headers';
import { InfoCard } from '@shared/ui/InfoCard/InfoCard';
import { Pagination } from '@features/Pagination';

export default async function EventsPage({ searchParams }: { searchParams?: Promise<{ page?: string; }>; }) {
  const params = await searchParams;

  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Об отеле',
    href: '/company',
  }, {
    label: 'События',
    href: '/events',
  }];


  const page = Number(params?.page ?? 1);
  const isMobile = (await cookies()).get('isMobile')?.value === 'true';
  const limit = isMobile ? 2 : 16;
  const { items: EVENTS_CARDS, totalPages } = await getEventsPerPage(page, limit);

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />

      <section className={styles['events']}>
        <div className="container">
          <h1 className="title">События</h1>
          <div className={styles['events__cards']}>
            {EVENTS_CARDS.map((card) => (
              <InfoCard key={card.id} {...card} path="/events" />
            ))}
          </div>
        </div>
      </section>

      <Pagination page={page} total={totalPages} path="/events" />
    </>
  );
}
