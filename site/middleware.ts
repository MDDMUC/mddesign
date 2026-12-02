import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const SID_RE = /^[a-zA-Z0-9_-]{8,40}$/

function newSid(): string {
  const alphabet = 'abcdefghijklmnopqrstuvwxyz0123456789'
  const bytes = new Uint8Array(20)
  crypto.getRandomValues(bytes)
  let sid = ''
  for (const byte of bytes) sid += alphabet[byte % alphabet.length]
  return sid
}

export function middleware(request: NextRequest) {
  const existing = request.cookies.get('bw_sid')?.value ?? ''
  const sid = SID_RE.test(existing) ? existing : newSid()
  const headers = new Headers(request.headers)
  headers.set('x-bw-sid', sid)
  const markSelf =
    request.cookies.get('bw_self')?.value === '1' ||
    request.nextUrl.searchParams.get('self') === '1'
  if (markSelf) headers.set('x-bw-self', '1')
  const response = NextResponse.next({ request: { headers } })
  if (request.nextUrl.searchParams.get('self') === '1') {
    response.cookies.set('bw_self', '1', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 400,
    })
  }
  if (sid !== existing) {
    response.cookies.set('bw_sid', sid, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/blackwave',
    })
  }
  return response
}

export const config = {
  matcher: ['/blackwave'],
}
