import { LeisurePage } from '@pages/leisure/page';
import { getSeoMetadata } from '@shared/api/bitrix/seo';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata('/leisure');
}

export default LeisurePage;
