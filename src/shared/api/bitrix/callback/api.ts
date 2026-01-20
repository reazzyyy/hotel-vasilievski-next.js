import { bitrixRequest } from '@/shared/api';
import type { CallbackFormData } from '@shared/lib/validation/callbackSchema';


type SubmitResult = {
  success: boolean;
  error?: string;
};

export async function submitCallbackToApi(data: CallbackFormData): Promise<SubmitResult> {
  try {
    const response = await bitrixRequest({
      method: 'POST',
      path: '/callback',
      body: {
        name: data.name,
        phone: data.phone,
        message: data.message,
      },
    });

    if (response === null) {
      return { success: false, error: 'Сервер недоступен' };
    }

    return { success: true };
  } catch {
    return { success: false, error: 'Ошибка сети' };
  }
}
