import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import type { NextRequest } from "next/server";

/**
 * Public routes — sign-in, sign-up, and any sub-paths they resolve to.
 * The public paths are derived from the same Clerk env vars that
 * ClerkProvider / SignIn / SignUp components use, so the proxy stays
 * in sync with whatever those components are configured to render at.
 *
 * `createRouteMatcher` accepts a single matcher argument (a string, RegExp,
 * or `(req) => boolean`) or an array of those. When using a function we
 * pass it directly so the array-element type narrowing in
 * `RouteMatcherParam` does not drop the function variant.
 */
const isPublicRoute = createRouteMatcher((req: NextRequest) => {
  const signIn = process.env.NEXT_PUBLIC_CLERK_SIGN_IN_URL || "/sign-in";
  const signUp = process.env.NEXT_PUBLIC_CLERK_SIGN_UP_URL || "/sign-up";
  const { pathname } = req.nextUrl;
  return (
    pathname === signIn ||
    pathname.startsWith(`${signIn}/`) ||
    pathname === signUp ||
    pathname.startsWith(`${signUp}/`)
  );
});

export default clerkMiddleware(async (auth, request) => {
  if (!isPublicRoute(request)) {
    await auth.protect();
  }
});

export const config = {
  // Run on all routes except static assets and Next.js internals.
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
