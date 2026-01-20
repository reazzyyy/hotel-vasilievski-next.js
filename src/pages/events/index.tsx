import { InfoCardSection, EVENTS_DATA, INFO_DATA } from '@widgets/InfoCardSection';


export default function EventsPage({ searchParams }: { searchParams?: { page?: string } }) {
  return <InfoCardSection searchParams={searchParams} cards={EVENTS_DATA} title={INFO_DATA.title} />;
}
