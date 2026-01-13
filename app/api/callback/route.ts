import { NextResponse } from 'next/server';
import { callbackSchema } from '@shared/lib/validation/callbackSchema';
import { submitCallbackToApi } from '@shared/api/bitrix/callback/api';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    console.log('=== API /api/callback ===');
    console.log('Body:', body);

    const parsedData = callbackSchema.safeParse(body);
    console.log('Validation result:', parsedData.success ? 'OK' : parsedData.error.flatten());

    if (!parsedData.success) {
      return NextResponse.json(
        { errors: parsedData.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    console.log('Calling submitCallbackToApi with:', parsedData.data);
    const result = await submitCallbackToApi(parsedData.data);
    console.log('API result:', result);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error || 'Ошибка при отправке формы' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Ошибка обработки запроса' },
      { status: 500 }
    );
  }
}

