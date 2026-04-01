import RentDetailPage from '@pages/rent-detail';
import { getSeoMetadata } from '@shared/api/bitrix/seo';
import type { Metadata } from 'next';

type Props = { params: Promise<{ id: string; }>; };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return getSeoMetadata(`/rent/${id}`);
}

export default RentDetailPage;
