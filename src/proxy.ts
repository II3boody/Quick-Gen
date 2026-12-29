import { NextResponse, type NextRequest } from 'next/server';

// Arabic is served without a prefix, English under /en.
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (/^\/en(\/|$)/.test(pathname)) return NextResponse.next();
  const url = req.nextUrl.clone();
  if (/^\/ar(\/|$)/.test(pathname)) {
    url.pathname = pathname.slice(3) || '/';
    return NextResponse.redirect(url);
  }
  url.pathname = `/ar${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = { matcher: ['/((?!_next|.*\\..*).*)'] };
