import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  return NextResponse.next({
    request
  });
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/patients/:path*",
    "/appointments/:path*",
    "/treatment-plans/:path*",
    "/billing/:path*",
    "/insurance/:path*",
    "/clinical-notes/:path*",
    "/inventory/:path*",
    "/staff/:path*",
    "/reports/:path*",
    "/patient-portal/:path*",
    "/settings/:path*"
  ]
};
