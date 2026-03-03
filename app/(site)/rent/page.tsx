import { getSeoMetadata } from '@shared/api/bitrix/seo';
import type { Metadata } from 'next';
import { RentSectionServer } from '@widgets/RentSection/ui/RentSectionServer';

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata('/rent');
}

export default async function RentPage() {

  return (
    <>
      <h2 className={'title'}>Аренда коттеджей в Самарской области</h2>

      <RentSectionServer />
    </>
  );
}
