import { SpaPage } from '@/pages/spa/page';
import { getSeoMetadata } from '@shared/api/bitrix/seo';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata('/spa');
}

export default SpaPage;
