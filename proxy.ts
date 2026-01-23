import { NextRequest, NextResponse } from 'next/server';

// Вспомогательные функции (не экспортируются)
function isMobileDevice(userAgent: string): boolean {
  return /mobile|android|iphone|ipad/i.test(userAgent);
}

// Основная функция proxy (обязательно экспортируется, должна быть async)
export async function proxy(request: NextRequest) {
  const userAgent = request.headers.get('user-agent') || '';

  const isMobile = isMobileDevice(userAgent);

  const newValue = isMobile ? 'true' : 'false';

  const currentValue = request.cookies.get('isMobile')?.value;
  

  const response = NextResponse.next();
  

  if (currentValue !== newValue) {
    response.cookies.set('isMobile', newValue, {
      httpOnly: false,
      path: '/',
      // maxAge: 60 * 60 * 24 * 365, // 1 год
    });
  }

  return response;
}


export const config = {
  matcher: [
    '/((?!api|_next|favicon.ico|\\.well-known|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)',
  ],
};
