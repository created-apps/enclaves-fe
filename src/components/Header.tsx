'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { APPLY_URL, nav } from '@/lib/content'
import { BrochureButton } from './Brochure'
import { Arrow } from './Icons'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <>
      <header className={`header${scrolled || open ? ' is-scrolled' : ''}`}>
        <div className="wrap header__in">
          <Link href="/" className="header__brand" aria-label="CreatED Enclaves home" onClick={() => setOpen(false)}>
            <Image src="/images/created-logo.png" alt="CreatED" width={1835} height={522} priority />
            <span className="mono">Enclaves</span>
          </Link>
          <nav className="header__nav" aria-label="Main">
            {nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
          </nav>
          <div className="header__actions">
            <BrochureButton className="linkbtn">Brochure</BrochureButton>
            <a className="btn btn--sm" href={APPLY_URL} target="_blank" rel="noopener noreferrer">Apply now <Arrow /></a>
            <button className="burger" type="button" aria-label="Menu" aria-expanded={open} aria-controls="drawer" onClick={() => setOpen((o) => !o)}><span /></button>
          </div>
        </div>
      </header>
      <div id="drawer" className={`drawer${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <nav aria-label="Mobile">
          {nav.map((n) => <Link key={n.href} href={n.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>{n.label}</Link>)}
          <BrochureButton className="linkbtn">Brochure</BrochureButton>
        </nav>
      </div>
    </>
  )
}
