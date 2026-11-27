import { colors, programme } from '@/lib/content'
import SectionHead from './SectionHead'
import { Flag } from './Icons'

export default function Programme() {
  return (
    <section className="section" id="programme" aria-labelledby="programme-title">
      <div className="wrap">
        <SectionHead n="01" kicker={programme.kicker} title={programme.title} id="programme-title"><p>{programme.body}</p></SectionHead>
        <div className="week" data-reveal>
          <div>
            <div className="week__days">
              {['Mon', 'Tue', 'Wed', 'Thu'].map((d, i) => (
                <span key={d} className="day" style={{ '--c': [colors.green, colors.blue, colors.yellow, colors.paper2][i], '--i': i } as React.CSSProperties}>{d.toUpperCase()}</span>
              ))}
            </div>
            <div className="bracket" />
            <div className="phase">
              <h3><span className="mono">{programme.phases[0].days}</span>{programme.phases[0].name}</h3>
              <p>{programme.phases[0].body}</p>
            </div>
          </div>
          <div>
            <span className="day day--fri" style={{ '--i': 4 } as React.CSSProperties}><Flag />FRI · SHOWCASE DAY</span>
            <div className="bracket" />
            <div className="phase">
              <h3><span className="mono">{programme.phases[1].days}</span>{programme.phases[1].name}</h3>
              <p>{programme.phases[1].body}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
