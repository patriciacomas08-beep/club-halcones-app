import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getRoleFromRequest, isPathAllowed } from "@/lib/auth";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!pathname.startsWith("/dashboard")) {
    return NextResponse.next();
  }

  const role = getRoleFromRequest(request);

  if (pathname === "/dashboard") {
    return NextResponse.next();
  }

  if (!isPathAllowed(pathname, role)) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
