import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';
import { roleHomePath } from '@/lib/routes';
import type { UserRole } from '@/types/auth';

const protectedPrefixes: Array<{ prefix: string; role?: UserRole }> = [
  { prefix: '/admin', role: 'ADMIN' },
  { prefix: '/staff', role: 'STAFF' },
  { prefix: '/products' },
  { prefix: '/cart' },
  { prefix: '/orders' },
  { prefix: '/history' },
  { prefix: '/profile' },
  { prefix: '/ai' },
];

export default withAuth(
  function middleware(request) {
    const { pathname } = request.nextUrl;
    const role = request.nextauth.token?.role as UserRole | undefined;
    const matchedRoute = protectedPrefixes.find((route) =>
      pathname.startsWith(route.prefix),
    );

    if (matchedRoute?.role && role !== matchedRoute.role) {
      const redirectUrl = new URL(role ? roleHomePath[role] : '/login', request.url);
      return NextResponse.redirect(redirectUrl);
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => Boolean(token),
    },
    pages: {
      signIn: '/login',
    },
  },
);

export const config = {
  matcher: [
    '/admin/:path*',
    '/staff/:path*',
    '/products/:path*',
    '/cart/:path*',
    '/orders/:path*',
    '/history/:path*',
    '/profile/:path*',
    '/ai/:path*',
  ],
};