import UiKitPage from '@/pages/ui-kit/page';
import { getSeoMetadata } from '@shared/api/bitrix/seo';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata('/ui-kit');
}

export default UiKitPage;





