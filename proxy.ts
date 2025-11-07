// src/proxy.ts (or proxy.js)
import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

export function proxy(request: NextRequest) {
  const sessionCookie = getSessionCookie(request);

  if (!sessionCookie && request.nextUrl.pathname.startsWith("/publish")) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // Example: Proxy API requests to a backend
  // This can be set up in next.config.js using rewrites as well
  // if (request.nextUrl.pathname.startsWith("/api")) {
  //   return NextResponse.rewrite(new URL(process.env.NEXT_PUBLIC_API_URL + request.nextUrl.pathname, request.url));
  // }

  return NextResponse.next();
}

export const config = {
  matcher: ["/publish/:path*", "/api/:path*"], // Apply middleware to specific routes
};
