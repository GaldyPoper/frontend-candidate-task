import Link from 'next/link'

export default function Home() {
  return (
    <div style={{ padding: 24 }}>
      <h1>Outplayed Demo</h1>
      <p>Prototype highlights hub.</p>
      <Link href="/highlights">Go to Highlights</Link>
    </div>
  )
}
