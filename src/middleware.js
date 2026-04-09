import { NextResponse } from 'next/server';
import { auth } from '@/auth';

export default auth((req) => {
  const protectedPaths = ['/editor', '/design', '/viewer', '/dashboard'];
  const isProtected = protectedPaths.some((path) => req.nextUrl.pathname.startsWith(path));

  // If trying to access a protected route without being authenticated
  if (isProtected && !req.auth) {
    return NextResponse.redirect(new URL('/', req.nextUrl));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
