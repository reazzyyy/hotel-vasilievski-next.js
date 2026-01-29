import { NextRequest, NextResponse, userAgent } from 'next/server';

export async function proxy(request: NextRequest) {
  const { device } = userAgent(request);

  const isMobile = device.type === 'mobile';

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
