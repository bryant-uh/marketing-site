import { NextResponse, type NextRequest } from 'next/server'

const PRODUCTION_HOSTS = new Set(['unihop.app', 'www.unihop.app'])

export function middleware(request: NextRequest) {
  const response = NextResponse.next()
  const host = request.nextUrl.hostname.toLowerCase()

  if (!PRODUCTION_HOSTS.has(host)) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive')
  }

  return response
}

