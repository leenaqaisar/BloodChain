import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const isAuthenticated =
    request.cookies.get("admin_token")?.value === "secure_admin_session";

  // Secure Admin UI routes
  if (path.startsWith("/admin") && !isAuthenticated) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Secure all API routes (except the auth endpoint itself)
  if (
    path.startsWith("/api") &&
    !path.startsWith("/api/auth") &&
    !isAuthenticated
  ) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Redirect authenticated admins away from the login page
  if (path === "/login" && isAuthenticated) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/:path*", "/login"],
};
