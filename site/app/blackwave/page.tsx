import type { Metadata } from 'next'
import { cookies, headers } from 'next/headers'
import { openPlaceFromHeaders, recordPageOpen, visitIsOwn } from '@/lib/blackwave-open'

export const metadata: Metadata = {
  title: 'Blackwave — Martin Drexler',
  description: 'A one-scroll application for Senior Brand Designer, Space Hardware.',
  robots: { index: false, follow: false },
}

type Search = Record<string, string | string[] | undefined>

export default async function BlackwavePage({
  searchParams,
}: {
  searchParams: Promise<Search>
}) {
  const query = await searchParams
  const raw = typeof query.ref === 'string' ? query.ref : ''
  const ref = raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40)
  const requestHeaders = await headers()
  const jar = await cookies()
  const sid = requestHeaders.get('x-bw-sid') ?? ''
  const markedSelf =
    jar.get('bw_self')?.value === '1' || requestHeaders.get('x-bw-self') === '1'
  const own = visitIsOwn(requestHeaders, markedSelf ? '1' : undefined)
  const prefetch =
    requestHeaders.get('next-router-prefetch') === '1' ||
    requestHeaders.get('purpose') === 'prefetch'
  const documentRequest = requestHeaders.get('sec-fetch-dest') === 'document'
  if (!own && sid && documentRequest && !prefetch) {
    try {
      await recordPageOpen(sid, ref, openPlaceFromHeaders(requestHeaders))
    } catch (err) {
      console.error('Blackwave open was not stored', err)
    }
  }
  const params = new URLSearchParams()
  if (ref) params.set('ref', ref)
  if (own) params.set('track', '0')
  else if (/^[a-zA-Z0-9_-]{8,40}$/.test(sid)) params.set('sid', sid)
  const queryString = params.toString()
  const src = queryString
    ? `/blackwave-static/index.html?${queryString}`
    : '/blackwave-static/index.html'

  return (
    <iframe
      src={src}
      title="Blackwave application"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        border: 0,
        zIndex: 80,
        background: '#010101',
      }}
    />
  )
}
