import { z } from 'zod';

export const EventSchema = z.object({
  id: z.string(),
  title: z.string(),
  images: z.string(),
  allInclusive: z
    .object({
      icon: z.string(),
      text: z.string(),
    })
    .optional(),
  dateNumber: z.object({
    icon: z.string(),
    text: z.string(),
  }),
});

export const EventDetailPageSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
  description: z.array(z.string()),
  highlight: z.string().optional(),
  image: z.string(),
});

export const EventListSchema = z.array(EventSchema);

export const EventResponseSchema = z.looseObject({
  result: z.object({
    items: EventListSchema,
  }),
});

export const EventPerPageSchema = z.object({
  items: EventListSchema,
  total: z.number(),
});

export const EventResponsePerPageSchema = z.looseObject({
  result: EventPerPageSchema,
});

export type Event = z.infer<typeof EventSchema>;
export type EventList = z.infer<typeof EventListSchema>;
export type EventResponse = z.infer<typeof EventResponseSchema>;
export type EventDetailPage = z.infer<typeof EventDetailPageSchema>;
export type EventResponsePerPage = z.infer<typeof EventResponsePerPageSchema>;
export type EventPerPage = z.infer<typeof EventPerPageSchema>;
