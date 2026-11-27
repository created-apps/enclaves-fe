import { APPLY_URL, hero } from '@/lib/content'
import { BrochureButton } from './Brochure'
import { Arrow, Laptop, Package } from './Icons'

// Illustration pieces cut from the brochure cover, positioned in brochure millimetres
// (shelf row spans x 17.5–200mm, each piece 51mm tall).
const ROW = 182.5
const pieces = [
  { k: 'beaker', w: 30.5, gap: 0, alt: 'Beaker of green hydrogel beads with a magnet' },
  { k: 'soap', w: 23.5, gap: 2.5, alt: 'Bar of soap with bubbles' },
  { k: 'laptop', w: 40, gap: 1, alt: 'Laptop showing a signal and bar chart' },
  { k: 'board', w: 29.6, gap: 2, alt: 'Breadboard with LEDs' },
  { k: 'eeg', w: 21.4, gap: 0, alt: 'EEG headband with a brainwave' },
  { k: 'econ', w: 32, gap: 0, alt: 'Globe with trade routes, coins and a sack of grain' },
]

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero__meta" data-reveal>
          <span className="chip chip--y">{hero.season}</span>
          <span className="chip">{hero.grades}</span>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hero__word" src="/images/hero/lettering.webp" alt="Enclaves" width={2304} height={318} fetchPriority="high" />
        <div className="shelf" style={{ '--rowh': 'calc(min(100vw - 2 * var(--pad), var(--wrap)) * 0.9505 * 51 / 182.5)' } as React.CSSProperties}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="shelf__dots" src="/images/hero/dots.webp" alt="" width={168} height={42} />
          <div className="shelf__row" aria-hidden="false">
            {pieces.map((p) => (
              <div key={p.k} className="obj-wrap" style={{ width: `${(p.w / ROW) * 100}%`, marginLeft: `${(p.gap / ROW) * 100}%` }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="obj" src={`/images/hero/${p.k}.webp`} alt={p.alt} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="wrap">
        <div className="hero__body">
          <div data-reveal>
            <h1 className="hero__title" id="hero-title">
              {hero.title.map((t, i) => (
                <span key={t}>{i === hero.title.length - 1 ? <>{t.slice(0, -1)}<span className="dot">.</span></> : t}&nbsp;</span>
              ))}
            </h1>
            <p className="hero__intro">{hero.intro}</p>
            <div className="hero__cta">
              <a className="btn" href={APPLY_URL} target="_blank" rel="noopener noreferrer">Apply for 2027 <Arrow /></a>
              <BrochureButton />
            </div>
          </div>
          <div className="hero__tags" data-reveal style={{ '--d': '150ms' } as React.CSSProperties}>
            <span className="tag tag--k"><Laptop />{hero.tags[0]}</span>
            <span className="tag tag--y"><Package />{hero.tags[1]}</span>
            <a className="hero__scroll mono" href="#programme"><i />Scroll to explore</a>
          </div>
        </div>
        <div className="stats" data-reveal>
          {hero.stats.map((s) => (
            <div key={s.l} className="stat" style={{ '--c': s.c } as React.CSSProperties}>
              <b data-count={s.n}>{s.n}</b>
              <span className="mono">{s.l}</span>
              <i />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
