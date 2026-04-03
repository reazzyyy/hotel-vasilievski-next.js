import NewsDetailPage from '@pages/news-detail';
import { getSeoMetadata } from '@shared/api/bitrix/seo';
import type { Metadata } from 'next';

type Props = {
  params: Promise<{ slug: string; }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return getSeoMetadata(`/news/${slug}`);
}

export default NewsDetailPage;
