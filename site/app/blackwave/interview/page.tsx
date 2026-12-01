import type { Metadata } from 'next'
import { InterviewSheet } from './sheet'

export const metadata: Metadata = {
  title: 'Blackwave call',
  robots: { index: false, follow: false },
}

export default async function InterviewPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>
}) {
  const params = await searchParams
  const lang = params.lang === 'de' ? 'de' : 'en'
  return <InterviewSheet lang={lang} />
}
