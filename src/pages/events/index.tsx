import { InfoCardSection, EVENTS_DATA, INFO_DATA } from '@widgets/InfoCardSection';


export default async function EventsPage({ searchParams }: { searchParams?: Promise<{ page?: string }> }) {
  const params = await searchParams;
  return <InfoCardSection path="/events" searchParams={params} cards={EVENTS_DATA} title={INFO_DATA.title} />;
}
