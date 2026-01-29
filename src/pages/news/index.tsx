import styles from './page.module.scss';
import { getNews } from '@shared/api/bitrix/news';
import { InfoCard } from '@shared/ui/InfoCard/InfoCard';
import clsx from 'clsx';
import { Pagination } from '@features/Pagination';
import { cookies } from 'next/headers';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';

export default async function NewsPage({ searchParams }: { searchParams: Promise<{ page?: string; }>; }) {
  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Новости',
    href: '/news',
  }];

  const { page: pageParam } = await searchParams;
  const isMobile = (await cookies()).get('isMobile')?.value === 'true';
  const NEWS_CARDS = await getNews();
  const limit = isMobile ? 2 : 16;
  const page = Number(pageParam ?? 1);
  const total = Math.ceil(NEWS_CARDS.length / limit);


  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <section className={styles.news}>
        <h1 className={styles['news__title']}>Новости</h1>
        <div className={clsx('container', styles['news__container'])}>
          {NEWS_CARDS.map((card) => (
            <InfoCard key={card.id} {...card} path='/news/' />
          ))}

        </div>
        <Pagination page={page} total={total} />
      </section>
    </>
  );
}
