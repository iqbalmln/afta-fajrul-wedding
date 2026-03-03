import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Biarkan halaman login admin bisa diakses
  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  // Proteksi semua route /admin/*
  if (pathname.startsWith("/admin")) {
    const adminToken = request.cookies.get("admin_token");

    if (!adminToken || adminToken.value !== process.env.ADMIN_PASSWORD) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
