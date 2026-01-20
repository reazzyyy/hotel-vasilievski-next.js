import InfoCardSection from '@widgets/InfoCardSection/ui/InfoCardSection';
import { EVENTS_DATA, INFO_DATA } from '@widgets/InfoCardSection/model/types';

export default function EventsPage({ searchParams }: { searchParams?: { page?: string } }) {
  return <InfoCardSection searchParams={searchParams} cards={EVENTS_DATA} title={INFO_DATA.title} />;
}
