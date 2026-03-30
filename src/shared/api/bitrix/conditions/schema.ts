import { z } from 'zod';

export const ConditionsSchema = z.object({
  important: z.object({
    title: z.string(),
    points: z.array(z.object({
      img: z.string().optional(),
      text: z.string(),
    })),
  }),
  conditions: z.array(z.string()),
});

export const ConditionsResponseSchema = z.object({
  result: ConditionsSchema,
});

export type Conditions = z.infer<typeof ConditionsSchema>;
export type ConditionsResponse = z.infer<typeof ConditionsResponseSchema>;
