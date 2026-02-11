import { z } from 'zod';

export const GalleryItemSchema = z.object({
  id: z.string(),
  image: z.string(),
  alt: z.string().optional(),
  category: z.string().nullable().optional(),
});

export const GalleryTabsSchema = z.object({
  title: z.string(),
  description: z.string(),
});

export const GallerySchema = z.object({
  items: z.array(GalleryItemSchema),
  tabs: z.array(GalleryTabsSchema).optional(),
});

export const GalleryResponseSchema = z.object({
  result: GallerySchema,
});

export const GalleryItemsListSchema = z.array(GalleryItemSchema);

export type GalleryItemsList = z.infer<typeof GalleryItemsListSchema>;
export type GalleryItem = z.infer<typeof GalleryItemSchema>;
export type GalleryTabs = z.infer<typeof GalleryTabsSchema>;
export type Gallery = z.infer<typeof GallerySchema>;
export type GalleryResponse = z.infer<typeof GalleryResponseSchema>;
