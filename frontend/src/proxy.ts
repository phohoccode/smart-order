import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";
import { roleHomePath } from "@/lib/routes";
import type { UserRole } from "@/types/auth";

type RoutePolicy = {
  prefix: string;
  roles?: UserRole[];
};

const routePolicies: RoutePolicy[] = [
  { prefix: "/admin", roles: ["ADMIN"] },
  { prefix: "/staff", roles: ["STAFF"] },
  { prefix: "/cart", roles: ["CUSTOMER"] },
  { prefix: "/checkout", roles: ["CUSTOMER"] },
  { prefix: "/favorites", roles: ["CUSTOMER"] },
  { prefix: "/notifications", roles: ["CUSTOMER"] },
  { prefix: "/orders", roles: ["CUSTOMER"] },
  { prefix: "/profile", roles: ["CUSTOMER"] },
  { prefix: "/ai" },
];

export default withAuth(
  function middleware(request) {
    const { pathname } = request.nextUrl;
    const role = request.nextauth.token?.role as UserRole | undefined;
    const authError = request.nextauth.token?.authError;
    const matchedRoute = routePolicies.find((route) =>
      pathname.startsWith(route.prefix),
    );

    if (authError) {
      const redirectUrl = new URL("/login", request.url);
      redirectUrl.searchParams.set(
        "callbackUrl",
        `${request.nextUrl.pathname}${request.nextUrl.search}`,
      );
      return NextResponse.redirect(redirectUrl);
    }

    if (matchedRoute?.roles && (!role || !matchedRoute.roles.includes(role))) {
      const redirectUrl = new URL(
        role ? roleHomePath[role] : "/login",
        request.url,
      );
      return NextResponse.redirect(redirectUrl);
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => Boolean(token && !token.authError),
    },
    pages: {
      signIn: "/login",
    },
  },
);

export const config = {
  matcher: [
    "/admin/:path*",
    "/staff/:path*",
    "/cart/:path*",
    "/checkout/:path*",
    "/favorites/:path*",
    "/notifications/:path*",
    "/orders/:path*",
    "/profile/:path*",
    "/ai/:path*",
  ],
};
