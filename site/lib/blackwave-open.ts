import nodemailer from 'nodemailer'
import {
  claimFirstOpen,
  cleanVisitField,
  recordVisit,
  visitPatterns,
  visitStoreConfigured,
} from '@/lib/blackwave-visits'

export type OpenPlace = {
  country: string
  city: string
  device: string
}

type HeaderSource = { get(name: string): string | null }

/** This browser, or an address listed in BLACKWAVE_IGNORE_IPS. The address is not stored. */
export function visitIsOwn(requestHeaders: HeaderSource, selfCookie: string | undefined): boolean {
  if (selfCookie === '1') return true
  const ignored = (process.env.BLACKWAVE_IGNORE_IPS ?? '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
  if (ignored.length === 0) return false
  const forwarded =
    requestHeaders.get('x-vercel-forwarded-for') ??
    requestHeaders.get('x-forwarded-for') ??
    requestHeaders.get('x-real-ip') ??
    ''
  const ip = forwarded.split(',')[0]?.trim() ?? ''
  return ip !== '' && ignored.includes(ip)
}

/** Country, city, and phone / tablet / desktop. The IP address is not kept. */
export function openPlaceFromHeaders(requestHeaders: HeaderSource): OpenPlace {
  const country = (requestHeaders.get('x-vercel-ip-country') ?? '').trim().toUpperCase()
  let city = (requestHeaders.get('x-vercel-ip-city') ?? '').trim()
  try {
    city = decodeURIComponent(city)
  } catch {
    city = ''
  }
  return {
    country: cleanVisitField(country, visitPatterns.COUNTRY_RE, 2),
    city: cleanVisitField(city, visitPatterns.CITY_RE, 80),
    device: deviceClass(requestHeaders.get('user-agent') ?? ''),
  }
}

function deviceClass(userAgent: string): OpenPlace['device'] {
  if (/iPad|Tablet|Android(?!.*Mobile)/i.test(userAgent)) return 'tablet'
  if (/Mobile|iPhone|Android/i.test(userAgent)) return 'phone'
  if (userAgent) return 'desktop'
  return ''
}

/** Store one page open and email MAIL_TO the first time this session does it. */
export async function recordPageOpen(sid: string, ref: string, place: OpenPlace): Promise<void> {
  if (!visitStoreConfigured()) return
  const cleanSid = cleanVisitField(sid, visitPatterns.SID_RE, 40)
  const cleanRef = cleanVisitField(ref, visitPatterns.REF_RE, 40)
  if (!cleanSid) return
  await recordVisit({
    sid: cleanSid,
    kind: 'open',
    id: 'page',
    ref: cleanRef,
    at: new Date().toISOString(),
    country: place.country,
    city: place.city,
    device: cleanVisitField(place.device, visitPatterns.DEVICE_RE, 8),
  })
  const first = await claimFirstOpen(cleanSid)
  if (first) await notifyOpen(cleanRef, place)
}

export async function notifyOpen(ref: string, place?: OpenPlace): Promise<void> {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_TO } = process.env
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !MAIL_FROM || !MAIL_TO) return

  const who = ref || 'Unmarked link'
  const where = [place?.city, place?.country].filter(Boolean).join(', ')
  const device = place?.device ? place.device : ''
  const detail = [where, device].filter(Boolean).join(' · ')
  const port = Number(SMTP_PORT)
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  })

  await transporter.sendMail({
    from: `Martin Drexler Site <${MAIL_FROM}>`,
    to: MAIL_TO,
    subject: `Blackwave page opened — ${who}`,
    text: [
      `${who} opened https://martindrexler.com/blackwave`,
      detail ? detail : '',
      '',
      'The visit list is at https://martindrexler.com/blackwave/visits',
      '',
      'One note is sent per browser session, when the page is opened.',
    ].join('\n'),
  })
}
