import { Button } from '@shared/ui/button/Button';
import Link from 'next/link';
import Image from 'next/image';
import Globe from '/public/globe.svg';
import { RoomsSection } from '@widgets/RoomsSection/ui/RoomsSection';

export default function RentPage() {
  return (
    <>
      <RoomsSection />
      <Link href="/rent/12312312312312">
        <Button variant="secondary" className={'asdadasd'} disabled={true}>
          <Image src={Globe} alt="Globe" />
          RentPage
        </Button>
      </Link>
    </>
  );
}
