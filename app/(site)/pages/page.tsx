import Link from 'next/link';
import { getSeoMetadata } from '@shared/api/bitrix/seo';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata('/pages');
}

export default function Pages() {
  return (
    <section>
      <div className="container">
        <h1>Pages</h1>
        <ul>
          <li><Link href="/company">Об отеле</Link></li>
          <li><Link href="/booking">Booking</Link></li>
          <li><Link href="/restaurant">Ресторанный комплекс</Link></li>
          <li><Link href="/events">События</Link></li>
          <li><Link href="/gallery">Фотогалерея</Link></li>
          <li><Link href="/news">Новости</Link></li>
          <li><Link href="/restaurant/restoran">Ресторан</Link></li>
          <li><Link href="/discounts">Акции</Link></li>
        </ul>
      </div>
    </section>
  );
}
