import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/posts/")) {
    const slug = pathname.slice("/posts/".length);
    return NextResponse.redirect(new URL(`/blog/${slug}`, request.url));
  }

  if (pathname === "/suerte") {
    const vip = request.cookies.get("vip");
    if (!vip) {
      return NextResponse.redirect(new URL("/blog", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/blog/:path*", "/posts/:path*"],
};
