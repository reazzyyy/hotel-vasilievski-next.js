import { WeddingsPage } from '@/pages/weddings';
import { getSeoMetadata } from '@shared/api/bitrix/seo';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata('/restaurant/wedding');
}

export default WeddingsPage;
