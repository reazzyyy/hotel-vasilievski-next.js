import { getSeoMetadata } from '@shared/api/bitrix/seo';
import type { Metadata } from 'next';
import { RentSection } from '@widgets/RentSection';

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata('/rent');
}

export default async function RentPage() {

  return (
    <>
      <h2 className={'title'}>Аренда коттеджей в Самарской области</h2>

      <RentSection />
    </>
  );
}
