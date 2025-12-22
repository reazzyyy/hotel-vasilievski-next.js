export default async function RentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return <div>RentPageDetail {id}</div>;
}
