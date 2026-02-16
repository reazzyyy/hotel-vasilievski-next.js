import { BanquetPage } from '@/pages/banquet';
import { getSeoMetadata } from '@shared/api/bitrix/seo';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata('/complex/banquet');
}

export default BanquetPage;
