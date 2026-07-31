import { NextRequest, NextResponse } from "next/server";
import { AUTH_COOKIE_NAME } from "@/lib/auth/authService";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const cookie = req.cookies.get(AUTH_COOKIE_NAME);

  let user: { role?: string; email?: string } | null = null;
  if (cookie && cookie.value) {
    try {
      user = JSON.parse(cookie.value);
    } catch {
      user = null;
    }
  }

  // Admin routes protection
  if (pathname.startsWith("/admin")) {
    // Exclude public admin login page
    if (pathname === "/admin/login") {
      // If already logged in as admin, redirect to admin dashboard
      if (user && user.role === "admin") {
        return NextResponse.redirect(new URL("/admin/dashboard", req.url));
      }
      return NextResponse.next();
    }

    // Protect all other admin pages: user must be authenticated with 'admin' role
    if (!user || user.role !== "admin") {
      const loginUrl = new URL("/admin/login", req.url);
      loginUrl.searchParams.set("redirectTo", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Customer portal routes protection
  if (pathname.startsWith("/portal")) {
    // Exclude public portal login & registration pages
    if (pathname === "/portal/login" || pathname === "/portal/register") {
      // If already logged in as customer, redirect to portal dashboard
      if (user && user.role === "customer") {
        return NextResponse.redirect(new URL("/portal/dashboard", req.url));
      }
      return NextResponse.next();
    }

    // Protect all other portal pages: user must be authenticated with 'customer' role
    if (!user || user.role !== "customer") {
      const loginUrl = new URL("/portal/login", req.url);
      loginUrl.searchParams.set("redirectTo", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/portal/:path*",
  ],
};
