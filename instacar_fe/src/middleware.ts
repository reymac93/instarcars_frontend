import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Check if the request is for sitemap.xml
  if (request.nextUrl.pathname === '/sitemap.xml') {
    const host = request.headers.get('host') || '';
    
    // Only allow access on production domain
    if (host !== 'instacars.io') {
      return new NextResponse('Not Found', { status: 404 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/sitemap.xml'
} 