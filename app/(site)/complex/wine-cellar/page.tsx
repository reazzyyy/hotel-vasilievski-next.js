import { WineCellarPage } from '@pages/wine-cellar';
import { getSeoMetadata } from '@shared/api/bitrix/seo';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata('/complex/wine-cellar');
}

export default WineCellarPage;
