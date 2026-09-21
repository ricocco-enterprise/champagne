import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const BELLHOP_PREVIEW_PATH = "/preview/bellhop-study";

export function middleware(request: NextRequest) {
  if (
    request.nextUrl.pathname === BELLHOP_PREVIEW_PATH &&
    process.env.VERCEL_ENV === "production"
  ) {
    return NextResponse.json({ message: "Not Found" }, { status: 404 });
  }

  if (
    request.nextUrl.pathname.startsWith("/champagne/") &&
    process.env.NODE_ENV === "production" &&
    process.env.ALLOW_CHAMPAGNE_ROUTES !== "true"
  ) {
    return NextResponse.json({ message: "Not Found" }, { status: 404 });
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-champagne-pathname", request.nextUrl.pathname);

  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/champagne/:path*", "/preview/bellhop-study"],
};
