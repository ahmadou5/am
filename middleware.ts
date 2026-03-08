// middleware.ts
import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const session = await auth();
  const { pathname } = request.nextUrl;

  const isWholesalePath = pathname.startsWith("/wholesale");
  const isAdminPath = pathname.startsWith("/admin");

  // Not logged in — redirect to login
  if ((isWholesalePath || isAdminPath) && !session?.user) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Logged in but wrong role for admin
  if (isAdminPath && session?.user?.role !== "ADMIN") {
    return NextResponse.redirect(new URL("/unauthorized", request.url));
  }

  // Logged in but wrong role for wholesale
  if (
    isWholesalePath &&
    session?.user?.role !== "WHOLESALER" &&
    session?.user?.role !== "ADMIN"
  ) {
    return NextResponse.redirect(new URL("/unauthorized", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/wholesale/:path*", "/admin/:path*"],
};
