import { GalleryPage } from '@pages/gallery';
import { getSeoMetadata } from '@shared/api/bitrix/seo';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata('/gallery');
}

export default GalleryPage;
