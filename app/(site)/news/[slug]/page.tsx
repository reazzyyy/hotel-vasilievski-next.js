import Image from 'next/image';
import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { getNewsItemById, getNewsItemBySlug } from '@shared/api/bitrix/news';

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string; }>; }) {
  const { slug } = await params;
  const news = await getNewsItemBySlug(slug);


  const breadcrumbs = [...BREADCRUMBS_ITEMS, {
    label: 'Новости',
    href: '/news',
  }, {
    label: news?.title || '',
    href: `/news/${slug}`,
  }];
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <section className="news-detail">
        <div className="container">
          <h1>{news?.title}</h1>
          <div className="news-detail__wrapper">
            <div className="news-detail__content">

              <h2>{news?.subtitle}</h2>

              {news?.description?.map((item) => (
                <p key={item}>{item}</p>
              ))}

            </div>
          </div>


          <Image src={'https://main.hotel-vasilevsky.ru' + news?.image || ''} alt={news?.title || ''} width={415} height={300} />

        </div>
      </section>
    </>
  );
}
