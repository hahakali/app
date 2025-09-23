import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith('/admin')) {
    if (!ADMIN_PASSWORD) {
      // If password is not set, allow access but show a warning
      // In a real production app, you might want to deny access completely.
      console.warn("ADMIN_PASSWORD is not set. Admin routes are not protected.");
      return NextResponse.next();
    }
    
    const authCookie = request.cookies.get('swipestream_auth');
    if (authCookie?.value === ADMIN_PASSWORD) {
      return NextResponse.next();
    }

    // If not authenticated, redirect to login page,
    // but avoid redirect loop if already on login page.
    if (!request.nextUrl.pathname.startsWith('/login')) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('next', request.nextUrl.pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/admin/:path*',
};
