import { getSeoMetadata } from '@shared/api/bitrix/seo';
import type { Metadata } from 'next';
import RentPage from '@pages/rent/index'

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata('/rent');
}

export default  RentPage;
