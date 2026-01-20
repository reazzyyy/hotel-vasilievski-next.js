import InfoCardSection from '@widgets/InfoCardSection/ui/InfoCardSection';
import { INFO_DATA } from '@widgets/InfoCardSection/model/types';

export default function EventsPage({ searchParams }: { searchParams?: { page?: string } }) {
  return (
      <InfoCardSection searchParams={searchParams} {...INFO_DATA} />
  );
}
