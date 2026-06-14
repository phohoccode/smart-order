import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';
import { roleHomePath } from '@/lib/routes';
import type { UserRole } from '@/types/auth';

type RoutePolicy = {
  prefix: string;
  roles?: UserRole[];
};

const routePolicies: RoutePolicy[] = [
  { prefix: '/admin', roles: ['ADMIN'] },
  { prefix: '/staff', roles: ['STAFF', 'ADMIN'] },
  { prefix: '/cart', roles: ['CUSTOMER'] },
  { prefix: '/checkout', roles: ['CUSTOMER'] },
  { prefix: '/orders', roles: ['CUSTOMER'] },
  { prefix: '/history', roles: ['CUSTOMER'] },
  { prefix: '/profile', roles: ['CUSTOMER'] },
  { prefix: '/ai' },
];

export default withAuth(
  function middleware(request) {
    const { pathname } = request.nextUrl;
    const role = request.nextauth.token?.role as UserRole | undefined;
    const matchedRoute = routePolicies.find((route) =>
      pathname.startsWith(route.prefix),
    );

    if (matchedRoute?.roles && (!role || !matchedRoute.roles.includes(role))) {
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
    '/cart/:path*',
    '/checkout/:path*',
    '/orders/:path*',
    '/history/:path*',
    '/profile/:path*',
    '/ai/:path*',
  ],
};
