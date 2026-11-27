import Link from 'next/link'
export default function NotFound() {
  return (
    <section className="section"><div className="wrap">
      <span className="mono">404</span>
      <h1 style={{ fontWeight: 900, fontSize: 'clamp(44px,8vw,96px)', textTransform: 'uppercase', letterSpacing: '-.045em', lineHeight: .9, margin: '16px 0 28px' }}>Page not found<span className="dot">.</span></h1>
      <Link className="btn" href="/">Back to Enclaves</Link>
    </div></section>
  )
}
