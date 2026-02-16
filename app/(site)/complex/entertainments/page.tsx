import { EntertainmentsPage } from '@/pages/entertainments/page';
import { getSeoMetadata } from '@shared/api/bitrix/seo';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata('/complex/entertainments');
}

export default EntertainmentsPage;
