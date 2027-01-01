import { NextResponse, type NextRequest } from "next/server";

/**
 * Portal is unconditionally closed (no environment variable can bypass this).
 * Every API route returns 503 JSON and every page route rewrites to /maintenance
 * with zero auth or database calls.
 *
 * To reopen the portal later, revert this commit in git and redeploy.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.startsWith("/api/")) {
    return NextResponse.json(
      { error: "MAPP portal is closed." },
      { status: 503, headers: { "Retry-After": "3600", "Cache-Control": "no-store" } },
    );
  }
  const url = request.nextUrl.clone();
  url.pathname = "/maintenance";
  url.search = "";
  return NextResponse.rewrite(url, { status: 503, headers: { "Retry-After": "3600", "Cache-Control": "no-store" } });
}

export const config = {
  // Catch every route except static assets and institutional logos.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|apple-icon.png|brand/).*)"],
};
