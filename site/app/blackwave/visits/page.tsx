import type { Metadata } from 'next'
import { listVisits, visitStoreConfigured, type Visit } from '@/lib/blackwave-visits'
import styles from './page.module.css'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Blackwave visits',
  robots: { index: false, follow: false },
}

function when(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Berlin',
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

function placeLine(visit: Visit): string {
  const country = countryName(visit.country)
  const where = [visit.city, country].filter(Boolean).join(', ')
  const device = visit.device ? visit.device.charAt(0).toUpperCase() + visit.device.slice(1) : ''
  return [where, device].filter(Boolean).join(' · ')
}

function countryName(code: string): string {
  if (!code) return ''
  try {
    return new Intl.DisplayNames(['en'], { type: 'region' }).of(code) ?? code
  } catch {
    return code
  }
}

function VisitList({ visits }: { visits: Visit[] }) {
  if (visits.length === 0) {
    return <p className={styles.empty}>No one has opened the page yet.</p>
  }
  return (
    <ol className={styles.list}>
      {visits.map((visit) => (
        <li key={visit.sid} className={styles.row}>
          <div className={styles.who}>
            <span className={styles.ref}>{visit.ref || 'Unmarked link'}</span>
            <span className={styles.time}>
              {when(visit.opened)}
              {visit.last !== visit.opened ? ` – ${when(visit.last)}` : ''}
            </span>
          </div>
          <p className={styles.meta}>
            {placeLine(visit)}
            {placeLine(visit) ? <span aria-hidden="true"> · </span> : null}
            {visit.reachedEnd ? 'Reached the end' : `${visit.sections.length} chapters`}
            <span aria-hidden="true"> · </span>
            {visit.sid.slice(-6)}
          </p>
          <p className={styles.path}>
            {visit.sections.length > 0 ? visit.sections.join(' · ') : 'Opened, no chapter yet'}
          </p>
          {visit.clicks.length > 0 ? (
            <p className={styles.clicks}>Clicked {visit.clicks.join(' · ')}</p>
          ) : null}
        </li>
      ))}
    </ol>
  )
}

export default async function BlackwaveVisitsPage() {
  let visits: Visit[] = []
  let readError = ''
  if (visitStoreConfigured()) {
    try {
      visits = await listVisits()
    } catch {
      readError = 'The visit list could not be read.'
    }
  }

  return (
    <main className={styles.main}>
      <p className={styles.kicker}>Blackwave</p>
      <h1 className={styles.title}>Visits</h1>
      <p className={styles.lede}>
        Each row is one browser session on the application. Send a marked link
        such as /blackwave?ref=name to tell one recipient from another.
      </p>

      {!visitStoreConfigured() ? (
        <p className={styles.note}>
          The visit store is not connected yet. The Redis URL and token need to
          be set, then the site redeployed.
        </p>
      ) : null}

      {readError ? <p className={styles.note}>{readError}</p> : null}
      {!readError && visitStoreConfigured() ? <VisitList visits={visits} /> : null}
    </main>
  )
}
