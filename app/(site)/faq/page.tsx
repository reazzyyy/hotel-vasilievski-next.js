import FaqPage from '@/pages/faq';
import { getSeoMetadata } from '@shared/api/bitrix/seo';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata('/faq');
}

export default FaqPage;
