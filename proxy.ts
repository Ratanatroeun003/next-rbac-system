// proxy.ts
import { auth } from '@/lib/auth';
import { NextResponse } from 'next/server';
import { ROUTES } from '@/lib/routes';
function matchesRoute(pathname: string, routes: readonly string[]) {
  return routes.some((r) => pathname === r || pathname.startsWith(`${r}/`));
}
export default auth((req) => {

  const isLoggedIn = !!req.auth;
  const userRole = req.auth?.user?.role;
  const path = req.nextUrl.pathname;

  if (matchesRoute(path, ROUTES.public)) {
    if (path === '/sign-in' && isLoggedIn) {
      return NextResponse.redirect(new URL('/dashboard', req.url));
    }
    return NextResponse.next()
  }
  if (matchesRoute(path, ROUTES.protected)) {
    if (!isLoggedIn) return NextResponse.redirect(new URL('/sign-in', req.url));
    return NextResponse.next()
  }
  if (matchesRoute(path, ROUTES.admin)) {
    if (!isLoggedIn) return NextResponse.redirect(new URL('/sign-in', req.url))
    if (userRole !== 'ADMIN' && userRole !== 'SUPER_ADMIN') {
      return NextResponse.redirect(new URL('/unauthorized', req.url))
    }
    return NextResponse.next()
  }
  if (matchesRoute(path, ROUTES.superAdmin)) {
    if (!isLoggedIn) return NextResponse.redirect(new URL('/sign-in', req.url));
    if (userRole !== 'SUPER_ADMIN') {

      return NextResponse.redirect(new URL('/unauthorized', req.url));
    }
    return NextResponse.next()
  }
  return NextResponse.next()

});
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
