import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const protectedRoutes = ['/dashboard', '/leads', '/documents', '/profile', '/settings', '/admin', '/analytics', '/chat', '/notifications', '/incentives'];

export function middleware(req: NextRequest) {
  const token = req.cookies.get('sb-access-token') || req.cookies.get('sb-refresh-token');
  const isAuth = Boolean(token);
  const pathname = req.nextUrl.pathname;

  if (protectedRoutes.some((route) => pathname.startsWith(route))) {
    if (!isAuth) {
      const loginUrl = new URL('/login', req.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  if (pathname === '/login' && isAuth) {
    return NextResponse.redirect(new URL('/dashboard', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/leads/:path*', '/documents', '/documents/:path*', '/profile', '/settings', '/admin/:path*', '/analytics', '/analytics/:path*', '/chat', '/chat/:path*', '/notifications', '/notifications/:path*', '/incentives', '/incentives/:path*', '/login']
};
