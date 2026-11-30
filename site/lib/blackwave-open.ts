import nodemailer from 'nodemailer'
import {
  claimFirstOpen,
  cleanVisitField,
  recordVisit,
  visitPatterns,
  visitStoreConfigured,
} from '@/lib/blackwave-visits'

/** Store one page open and email MAIL_TO the first time this session does it. */
export async function recordPageOpen(sid: string, ref: string): Promise<void> {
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
  })
  const first = await claimFirstOpen(cleanSid)
  if (first) await notifyOpen(cleanRef)
}

export async function notifyOpen(ref: string): Promise<void> {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_TO } = process.env
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !MAIL_FROM || !MAIL_TO) return

  const who = ref || 'Unmarked link'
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
      '',
      'The visit list is at https://martindrexler.com/blackwave/visits',
      '',
      'One note is sent per browser session, when the page is opened.',
    ].join('\n'),
  })
}
