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
          <li><Link href="/about">Об отеле</Link></li>
          <li><Link href="/booking">Booking</Link></li>
          <li><Link href="/complex">Ресторанный комплекс</Link></li>
          <li><Link href="/entertainments">Мероприятия</Link></li>
          <li><Link href="/events">События</Link></li>
          <li><Link href="/gallery">Фотогалерея</Link></li>
          <li><Link href="/news">Новости</Link></li>
          <li><Link href="/restaurant">Ресторан</Link></li>
          <li><Link href="/discounts">Акции</Link></li>
        </ul>
      </div>
    </section>
  );
}
