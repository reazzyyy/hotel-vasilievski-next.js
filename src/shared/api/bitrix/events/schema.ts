import { z } from 'zod';

import { InfoCardSchema } from '@shared/ui/InfoCard/model/types';


export const EventDetailPageSchema = z.object({
  title: z.string(),
  images: z.array(z.string()),
});

export const EventDetailPageResponseSchema = z.looseObject({
  result: EventDetailPageSchema,
});

export const EventListSchema = z.array(InfoCardSchema);

export const EventResponseSchema = z.looseObject({
  result: EventListSchema
});

export const EventPerPageSchema = z.object({
  items: EventListSchema,
  totalPages: z.number(),
});

export const EventResponsePerPageSchema = z.looseObject({
  result: EventPerPageSchema,
});

export type Event = z.infer<typeof InfoCardSchema>;
export type EventList = z.infer<typeof EventListSchema>;
export type EventResponse = z.infer<typeof EventResponseSchema>;
export type EventDetailPage = z.infer<typeof EventDetailPageSchema>;
export type EventResponsePerPage = z.infer<typeof EventResponsePerPageSchema>;
export type EventPerPage = z.infer<typeof EventPerPageSchema>;
