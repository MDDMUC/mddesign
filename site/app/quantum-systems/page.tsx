import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Quantum Systems — Martin Drexler',
  description: 'A one-scroll interface study for the UX/UI Designer role.',
  robots: { index: false, follow: false },
}

export default function QuantumSystemsPage() {
  return (
    <iframe
      src="/quantum-systems-static/index.html"
      title="Quantum Systems application"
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
