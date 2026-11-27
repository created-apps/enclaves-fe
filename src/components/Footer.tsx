import Image from 'next/image'
import Link from 'next/link'
import { APPLY_URL, DEADLINE, EMAIL, PHONE, PHONE_HREF, colors, nav } from '@/lib/content'
import { BrochureButton } from './Brochure'
import { Arrow } from './Icons'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <Image src="/images/created-logo-white.png" alt="CreatED" width={1835} height={522} />
            <p className="footer__line">Keep exploring<span className="dot">.</span><br />Keep building<span className="dot">.</span></p>
          </div>
          <div>
            <h3 className="mono">Explore</h3>
            <ul>{nav.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul>
          </div>
          <div>
            <h3 className="mono">Contact</h3>
            <ul>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><a href={PHONE_HREF}>{PHONE}</a></li>
              <li><BrochureButton className="linkbtn">Download brochure</BrochureButton></li>
            </ul>
          </div>
          <div>
            <h3 className="mono">Applications close</h3>
            <p className="footer__date">{DEADLINE}</p>
            <a className="btn btn--yellow btn--sm" href={APPLY_URL} target="_blank" rel="noopener noreferrer">Apply now <Arrow /></a>
          </div>
        </div>
        <div className="footer__bottom mono">
          <span>© 2027 CreatED</span>
          <span>Online · Kit included · Grades 7–11</span>
          <span className="dots" aria-hidden="true">{[colors.green, colors.blue, colors.yellow, colors.red].map((c) => <i key={c} style={{ '--c': c } as React.CSSProperties} />)}</span>
        </div>
      </div>
    </footer>
  )
}
