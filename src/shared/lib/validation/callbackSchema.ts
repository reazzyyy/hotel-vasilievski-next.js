import { z } from 'zod';

export const callbackSchema = z.object({
  name: z.string().min(2, 'Минимум 2 символа'),
  phone: z.string().regex(/^\+?[0-9]{10,15}$/, 'Неверный формат телефона'),
  message: z.string().nullable().optional(),
  privacyPolicy: z.literal(true, {
    message: 'Необходимо согласие с политикой конфиденциальности',
  }),
});

export type CallbackFormData = z.infer<typeof callbackSchema>;
