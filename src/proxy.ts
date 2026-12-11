import { NextResponse, type NextRequest } from "next/server";

// Categories that were removed for good and have no close replacement.
// 410 Gone tells search engines to drop them faster than a 404.
const GONE = new Set(["/shop/accessories", "/shop/mobile-phones"]);

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname.replace(/\/$/, "");
  if (GONE.has(path)) {
    return new NextResponse("This category has been removed.", {
      status: 410,
      headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex" },
    });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/shop/accessories", "/shop/accessories/", "/shop/mobile-phones", "/shop/mobile-phones/"],
};
