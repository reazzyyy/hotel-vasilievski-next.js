import styles from './page.module.scss';
import Image from 'next/image';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { getNewsItemById } from '@shared/api/bitrix/news';

const breadcrumbs = [...BREADCRUMBS_ITEMS, {
  label: 'Новости',
  href: '/news',
}];

export default async function NewsDetailPage({ params }: { params: Promise<{ id: string; }>; }) {
  const { id } = await params;
  const news = await getNewsItemById(id);
  breadcrumbs.push({
    label: news?.title || '',
    href: `/news/${id}`,
  });
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <section className={styles.news}>
        <h1>{news?.title}</h1>
        <div className="container">
          <div className="content">

            <h2>{news?.subtitle}</h2>

            {news?.description.map((item) => (
              <p key={item}>{item}</p>
            ))}

          </div>


          <Image src={news?.image || ''} alt={news?.title || ''} width={415} height={300} />

        </div>
      </section>
    </>
  );
}
