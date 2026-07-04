import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  // Check if the request is for dashboard routes
  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    // Skip login and register pages
    if (request.nextUrl.pathname === '/dashboard/login' ||
        request.nextUrl.pathname === '/dashboard/register') {
      return NextResponse.next();
    }

    // Check for admin session cookie
    const adminSession = request.cookies.get('admin-session');

    if (!adminSession || !adminSession.value) {
      // Redirect to login
      return NextResponse.redirect(new URL('/dashboard/login', request.url));
    }

    // Cookie exists and was validated during login, so allow access
    // Database verification happens in the login API, not middleware
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/dashboard/:path*',
};