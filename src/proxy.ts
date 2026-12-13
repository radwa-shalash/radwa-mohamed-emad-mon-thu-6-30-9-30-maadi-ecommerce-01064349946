import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

const protectedRoutes = ["/cart", "/whislist", "/checkout"];
const authRoutes = ["/signin", "signup"];

export async function proxy(request: NextRequest) {
  const myPath = request.nextUrl.pathname;

  const myToken = await getToken({
    req: request,
    secret: process.env.AUTH_SECRET,
    secureCookie: process.env.NODE_ENV === "production",
  });

  const token = myToken?.routeToken;
  if (
    !token &&
    protectedRoutes.some((path) => {
      return myPath.startsWith(path);
    })
  ) {
    return NextResponse.redirect(new URL("/signin", request.url));
  }

  if (
    token &&
    authRoutes.some((path) => {
      return myPath.startsWith(path);
    })
  ) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}
export const config = {
  matcher: [
    "/cart/:path*",
    "/whislist/:path*",
    "/signin/:path*",
    "/signup/:path*",
    "/checkout/:path*",
  ],
};
