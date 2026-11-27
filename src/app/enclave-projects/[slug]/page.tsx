import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { APPLY_URL, DEADLINE, colors, domainOf, projectBySlug, projects } from '@/lib/content'
import { BrochureButton } from '@/components/Brochure'
import { Cta } from '@/components/Sections'
import { Arrow } from '@/components/Icons'

export const dynamicParams = false
export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })) }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = projectBySlug((await params).slug)
  if (!p) return {}
  return { title: `${p.name} · CreatED Enclaves 2027`, description: `${p.caption} ${p.summary}` }
}

const DAY_COLORS = [colors.green, colors.blue, colors.yellow, colors.paper2]

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = projectBySlug((await params).slug)
  if (!p) notFound()
  const d = domainOf(p.domain)
  const next = projectBySlug(p.next)!
  return (
    <>
      <section className="pd-top">
        <div className="wrap">
          <Link className="back mono" href="/#projects"><Arrow />All Enclaves</Link>
          <div className="pd-hero">
            <div data-reveal>
              <span className="pd-domain mono" style={{ '--c': d.color, '--fg': d.fg } as React.CSSProperties}><span className="num-badge">{d.n}</span>{d.name}</span>
              <h1>{p.name}</h1>
              <p className="pd-cap">{p.caption}</p>
              {p.python && <span className="prereq">Python prerequisite</span>}
              <div className="pd-actions">
                <a className="btn" href={APPLY_URL} target="_blank" rel="noopener noreferrer">Apply for this Enclave <Arrow /></a>
                <BrochureButton>Get brochure</BrochureButton>
              </div>
            </div>
            <div className="pd-art" data-reveal style={{ '--d': '120ms' } as React.CSSProperties}>
              <Image src={p.img} alt={p.alt} width={1000} height={1000} priority sizes="(max-width: 860px) 100vw, 45vw" />
            </div>
          </div>
          <dl className="facts" data-reveal>
            <div><dt className="mono">Format</dt><dd>Online · 5 days</dd></div>
            <div><dt className="mono">Level</dt><dd>{p.level}</dd></div>
            <div><dt className="mono">Fees</dt><dd>{p.fee}</dd></div>
            <div><dt className="mono">Cohorts</dt><dd>June–July 2027</dd></div>
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap pd-challenge">
          <div data-reveal>
            <div className="shead__kicker"><span className="num-badge">01</span><span className="mono">The challenge</span></div>
            <h2>Build with a<br />reason<span className="dot">.</span></h2>
          </div>
          <div data-reveal style={{ '--d': '120ms' } as React.CSSProperties}>
            <p className="lead">{p.challenge}</p>
            <div className="outcome">
              <span className="mono">Your outcome</span>
              <p>{p.outcome}</p>
            </div>
            {p.python && <p style={{ marginTop: 16 }}><span className="prereq">Python prerequisite</span></p>}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <div className="shead__kicker" data-reveal><span className="num-badge">02</span><span className="mono">You’ll explore</span></div>
          <ul className="explore" data-reveal>
            {p.explore.map((e, i) => <li key={e}><b>{String(i + 1).padStart(2, '0')}</b><span>{e}</span></li>)}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <header className="shead" data-reveal>
            <div>
              <div className="shead__kicker"><span className="num-badge">03</span><span className="mono">Your five-day journey</span></div>
              <h2><span style={{ display: 'block' }}>From first question</span><span style={{ display: 'block' }}>to final showcase<span className="dot">.</span></span></h2>
            </div>
          </header>
          <ol className="journey" data-reveal style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {p.journey.map((j, i) => (
              <li key={j.day} className={`jday${i === 4 ? ' jday--fri' : ''}`} style={{ '--c': DAY_COLORS[i], '--i': i } as React.CSSProperties}>
                <div className="jday__head"><span>{j.day}</span><span>{String(i + 1).padStart(2, '0')}</span></div>
                <div className="jday__body"><h3>{j.title}</h3><p>{j.body}</p></div>
              </li>
            ))}
          </ol>
          <div className="next" data-reveal>
            <span className="mono">Or explore</span>
            <Link href={`/enclave-projects/${next.slug}`}>{next.name}<Arrow /></Link>
          </div>
        </div>
      </section>

      <Cta kicker="Ready when you are" title={['Make your', 'summer count.']} applyLabel={`Apply for ${p.name}`} brochureLabel="Get brochure"
        note={<p className="mono" style={{ margin: '18px 0 0' }}>Applications close {DEADLINE}.</p>} />
    </>
  )
}
