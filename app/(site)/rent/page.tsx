import { getSeoMetadata } from '@shared/api/bitrix/seo';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata('/rent');
}

export default async function RentPage() {
  return (
    <>asd
      <h2 className={'title'}>Аренда коттеджей в Самарской области</h2>

    </>
  );
}
