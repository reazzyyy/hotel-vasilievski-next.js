import ComplexPage from '@/pages/complex/page';
import { getSeoMetadata } from '@shared/api/bitrix/seo';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata('/restaurant');
}

export default ComplexPage;
