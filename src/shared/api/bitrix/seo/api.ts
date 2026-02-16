import { bitrixRequest } from '@/shared/api';
import { decode } from 'html-entities';
import type { Metadata } from 'next';

type SeoApiResponse = {
  result?: {
    ok?: boolean;
    data?: {
      title?: string;
      description?: string;
      keywords?: string;
      image?: string;
      alternates?: {
        canonical?: string;
      };
    };
  };
};

function mapSeoToMetadata(response: SeoApiResponse | null): Metadata | null {
  const data = response?.result?.data;
  if (!response?.result?.ok || !data?.title) {
    return null;
  }

  const metadata: Metadata = {
    title: decode(data.title),
    description: data.description ? decode(data.description) : undefined,
    keywords: data.keywords ? decode(data.keywords) : undefined,
    openGraph: data.title
      ? {
          title: decode(data.title),
          description: data.description ? decode(data.description) : undefined,
          images: data.image ? [data.image] : undefined,
        }
      : undefined,
  };

  if (data.alternates?.canonical) {
    metadata.alternates = {
      canonical: data.alternates.canonical,
    };
  }

  return metadata;
}

export async function getSeo(url: string): Promise<Metadata | null> {
  const data = await bitrixRequest<SeoApiResponse>({
    path: `t7cb2t5zkmm04yzc/mymenu.seo?url=${encodeURIComponent(url)}`,
    revalidate: 30,
  });
  return mapSeoToMetadata(data);
}

/** Возвращает метаданные для generateMetadata (пустой объект при отсутствии данных) */
export async function getSeoMetadata(path: string): Promise<Metadata> {
  const seo = await getSeo(path);
  return seo ?? {};
}
