import { MiddlewareConfig, NextRequest, NextResponse } from "next/server";
import { isAccessRoute } from "@/shared/lib/utils";
import { ROUTE_PERMISSIONS } from "./middleware/route-permissions";
import { middlewareAuth } from "./middleware/middleware-auth";

const protectedRoutes = [
  "/companies",
  "/chat",
  "/notifications",
  "/profile",
  "/users",
  "/",
];

export async function middleware(request: NextRequest) {
  const url = request.url;
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/auth")) {
    const user = await middlewareAuth();
    if (user) return NextResponse.redirect(new URL("/", url));
  }

  const extractRoute = `/${pathname.split("/")[1]}`;

  if (protectedRoutes.includes(extractRoute)) {
    const user = await middlewareAuth();

    if (!user) return NextResponse.redirect(new URL("/auth/login", url));

    const isAccessed = isAccessRoute(
      ROUTE_PERMISSIONS,
      extractRoute,
      user.roles
    );

    if (!isAccessed)
      return NextResponse.redirect(new URL("/unauthorized", url));
  }

  return NextResponse.next();
}

export const config: MiddlewareConfig = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
