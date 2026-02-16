import { RestaurantPage } from '@pages/restaurant';
import { getSeoMetadata } from '@shared/api/bitrix/seo';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata('/complex/restaurant');
}

export default RestaurantPage;
