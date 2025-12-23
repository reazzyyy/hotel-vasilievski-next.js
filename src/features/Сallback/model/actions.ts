'use server';

import { callbackSchema } from '@shared/lib/validation/callbackSchema';
import { submitCallbackToApi } from '@shared/api/bitrix/callback/api';

export type FormState = {
  success?: boolean;
  errors?: {
    name?: string[];
    phone?: string[];
    message?: string[];
    privacyPolicy?: string[];
  };
  error?: string;
};

export async function submitCallback(prevState: FormState, formData: FormData): Promise<FormState> {
  const rawData = {
    name: formData.get('name') as string,
    phone: formData.get('phone') as string,
    message: formData.get('message') as string | undefined,
    privacyPolicy: formData.get('privacyPolicy') === 'on',
  };

  const parsedData = callbackSchema.safeParse(rawData);

  if (!parsedData.success) {
    return {
      errors: parsedData.error.flatten().fieldErrors,
    };
  }

  const result = await submitCallbackToApi(parsedData.data);

  if (!result.success) {
    return {
      error: result.error || 'Ошибка при отправке формы',
    };
  }

  return { success: true };
}
