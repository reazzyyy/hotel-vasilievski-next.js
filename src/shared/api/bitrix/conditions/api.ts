import { bitrixRequest } from '@/shared/api';
import { Conditions, ConditionsResponseSchema } from './schema';

export async function getConditions(): Promise<Conditions> {
  const data = await bitrixRequest<unknown>({
    path: 'ozt1q2s403qu8s1w/mymenu.conditions',
  });
  const parsed = ConditionsResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('[getConditions] Failed to parse response:', parsed.error);
    return {} as Conditions;
  }
  return parsed.data.result;
}
