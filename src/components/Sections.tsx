import { APPLY_URL, DEADLINE, EMAIL, cohorts, cohortsIntro, colors, faq, projectsIntro, who } from '@/lib/content'
import SectionHead from './SectionHead'
import Projects from './Projects'
import { BrochureButton } from './Brochure'
import { Arrow, Flag } from './Icons'

export function ProjectsSection() {
  return (
    <section className="section section--tint" id="projects" aria-labelledby="projects-title">
      <div className="wrap">
        <SectionHead n="02" kicker={projectsIntro.kicker} title={projectsIntro.title} id="projects-title"><p>{projectsIntro.body}</p></SectionHead>
        <Projects />
      </div>
    </section>
  )
}

export function CohortsSection() {
  return (
    <section className="section" id="cohorts" aria-labelledby="cohorts-title">
      <div className="wrap">
        <SectionHead n="03" kicker={cohortsIntro.kicker} title={cohortsIntro.title} id="cohorts-title"><p>{cohortsIntro.body}</p></SectionHead>
        <div className="cohorts">
          {cohorts.map((c, i) => (
            <div key={c.n} className="cohort" data-reveal style={{ '--c': c.color, '--d': `${i * 90}ms` } as React.CSSProperties}>
              <div className={`cohort__head mono${c.color === colors.red ? ' is-dark' : ''}`}><span>{c.name}</span><span>{c.n}</span></div>
              <div className="cohort__body">
                <span className="cohort__dates">{c.dates}</span>
                <span className="mono">5 days</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function WhoSection() {
  const cs = [colors.green, colors.blue, colors.yellow, colors.red]
  return (
    <section className="section section--dark" aria-labelledby="who-title">
      <div className="wrap">
        <SectionHead n="04" kicker={who.kicker} title={who.title} id="who-title" />
        <ol className="who who-list" data-reveal>
          {who.points.map((p, i) => (
            <li key={i} style={{ '--c': cs[i] } as React.CSSProperties}><b>{String(i + 1).padStart(2, '0')}</b><i /><p>{p}</p></li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function FaqSection() {
  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <div className="wrap">
        <SectionHead n="05" kicker={faq.kicker} title={faq.title} id="faq-title">
          <p className="faq-head">Still deciding? Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
        </SectionHead>
        <div className="faq" data-reveal>
          {faq.items.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary><span className="mono">{String(i + 1).padStart(2, '0')}</span>{f.q}<i aria-hidden="true" /></summary>
              <div className="faq__a"><p style={{ margin: 0 }}>{f.a}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Cta({ kicker = `Applications close ${DEADLINE}`, title = ['What will', 'you make?'], applyLabel = 'Apply now', brochureLabel = 'Get the brochure', note }: { kicker?: string; title?: string[]; applyLabel?: string; brochureLabel?: string; note?: React.ReactNode }) {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="wrap cta__in">
        <div data-reveal>
          <span className="mono cta__kicker"><Flag />{kicker}</span>
          <h2 id="cta-title">{title.map((t, i) => <span key={i} style={{ display: 'block' }}>{t}</span>)}</h2>
          {note}
        </div>
        <div className="cta__actions" data-reveal style={{ '--d': '120ms' } as React.CSSProperties}>
          <a className="btn" href={APPLY_URL} target="_blank" rel="noopener noreferrer">{applyLabel} <Arrow /></a>
          <BrochureButton>{brochureLabel}</BrochureButton>
        </div>
      </div>
    </section>
  )
}
