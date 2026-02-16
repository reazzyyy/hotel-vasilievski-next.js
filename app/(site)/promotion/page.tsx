import PromotionPage from '@pages/promotion';
import { getSeoMetadata } from '@shared/api/bitrix/seo';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata('/promotion');
}

export default PromotionPage;
