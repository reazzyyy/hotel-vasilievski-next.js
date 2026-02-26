import { BanquetPage } from '@/pages/banquet';
import { getSeoMetadata } from '@shared/api/bitrix/seo';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata('/restaurant/bankety');
}

export default BanquetPage;
