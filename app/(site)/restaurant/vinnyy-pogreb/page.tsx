import { WineCellarPage } from '@pages/wine-cellar';
import { getSeoMetadata } from '@shared/api/bitrix/seo';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata('/restaurant/vinnyy-pogreb');
}

export default WineCellarPage;
