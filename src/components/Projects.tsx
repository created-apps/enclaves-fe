'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { domains, gradeLabels, projects, type GradeBand, type Project, colors } from '@/lib/content'
import { Arrow } from './Icons'

type Grade = 'all' | GradeBand

export default function Projects() {
  const [grade, setGrade] = useState<Grade>('all')
  const [domain, setDomain] = useState<string>('all')
  const match = (p: Project) => (grade === 'all' || p.band === grade || p.slug === 'mindmusic') && (domain === 'all' || p.domain === domain)
  const visible = domains.filter((d) => projects.some((p) => p.domain === d.id && match(p)))

  return (
    <>
      <div className="filters" data-reveal>
        <div className="seg" role="group" aria-label="Filter by grade">
          {(['all', 'junior', 'senior'] as Grade[]).map((g) => (
            <button key={g} type="button" aria-pressed={grade === g} onClick={() => setGrade(g)}>{g === 'all' ? 'All Projects' : gradeLabels[g]}</button>
          ))}
        </div>
        <div className="dfilter" role="group" aria-label="Filter by domain">
          {domains.map((d) => (
            <button key={d.id} type="button" aria-pressed={domain === d.id} className={d.fg === colors.paper ? 'is-dark' : ''}
              style={{ '--c': d.color } as React.CSSProperties} onClick={() => setDomain(domain === d.id ? 'all' : d.id)}>
              <i />{d.short}
            </button>
          ))}
        </div>
      </div>
      <div className={`domains${visible.length === 1 ? ' domains--single' : ''}`} id="project-grid" aria-live="polite">
        {domains.map((d, di) => {
          const list = projects.filter((p) => p.domain === d.id)
          const show = visible.includes(d)
          return (
            <article key={d.id} className="domain" hidden={!show} data-reveal style={{ '--c': d.color, '--fg': d.fg, '--d': `${(di % 2) * 120}ms` } as React.CSSProperties}>
              <div className="domain__head"><span className="num-badge">{d.n}</span><h3>{d.name}</h3></div>
              <div className="domain__list">
                {list.map((p) => (
                  <div key={p.slug} className="project" hidden={!match(p)}>
                    <div className="project__img"><Image src={p.img} alt={p.alt} width={400} height={400} sizes="132px" /></div>
                    <div>
                      <div className="project__top">
                        <h4><Link className="project__link" href={`/enclave-projects/${p.slug}`}>{p.name}</Link></h4>
                        <span className="project__n">{String(projects.indexOf(p) + 1).padStart(2, '0')}</span>
                      </div>
                      <div className="project__meta">
                        <span className={`chip${p.advanced ? ' chip--adv' : p.band === 'senior' ? ' chip--senior' : ''}`}>{p.level}</span>
                        {p.python && <span className="prereq">Python prerequisite</span>}
                      </div>
                      <p className="project__cap">{p.caption}</p>
                      <p className="project__sum">{p.summary}</p>
                      <span className="more" aria-hidden="true">Learn more <Arrow /></span>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          )
        })}
        {visible.length === 0 && <p className="empty">No projects match these filters.</p>}
      </div>
    </>
  )
}
