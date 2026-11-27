export default function SectionHead({ n, kicker, title, children, id }: { n: string; kicker: string; title: string[]; children?: React.ReactNode; id?: string }) {
  return (
    <header className="shead" data-reveal>
      <div>
        <div className="shead__kicker"><span className="num-badge">{n}</span><span className="mono">{kicker}</span></div>
        <h2 id={id}>{title.map((t, i) => <span key={i} style={{ display: 'block' }}>{t}</span>)}</h2>
      </div>
      {children && <div>{children}</div>}
    </header>
  )
}
