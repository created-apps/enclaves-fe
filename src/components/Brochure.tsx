'use client'
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { BROCHURE_URL } from '@/lib/content'
import { Arrow } from './Icons'

const Ctx = createContext<() => void>(() => {})
export const useBrochure = () => useContext(Ctx)

export function BrochureButton({ className = 'btn btn--light', children = 'Download brochure' }: { className?: string; children?: React.ReactNode }) {
  const open = useBrochure()
  return <button type="button" className={className} onClick={open}>{children}</button>
}

export function BrochureProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const show = useCallback(() => setOpen(true), [])
  return (
    <Ctx.Provider value={show}>
      {children}
      {open && <BrochureModal onClose={() => setOpen(false)} />}
    </Ctx.Provider>
  )
}

function BrochureModal({ onClose }: { onClose: () => void }) {
  const [state, setState] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle')
  const [err, setErr] = useState('')
  const first = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    first.current?.focus()
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', onKey); prev?.focus() }
  }, [onClose])

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('submitting'); setErr('')
    const data = Object.fromEntries(new FormData(e.currentTarget).entries())
    try {
      const res = await fetch('/api/brochure-request', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json.error || 'Something went wrong. Please try again.')
      setState('done')
      window.open(BROCHURE_URL, '_blank', 'noopener,noreferrer')
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Something went wrong. Please try again.')
      setState('error')
    }
  }

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="brochure-title" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal__box">
        <button className="modal__close" type="button" aria-label="Close" onClick={onClose}>×</button>
        <div className="modal__head">
          <span className="mono">The 2027 guide</span>
          <h2 id="brochure-title">Get the Enclaves brochure.</h2>
        </div>
        <div className="modal__body">
          {state === 'done' ? (
            <div className="form__ok">
              <p>Thank you. The brochure has opened in a new tab.</p>
              <a className="btn" href={BROCHURE_URL} target="_blank" rel="noopener noreferrer">Open brochure <Arrow /></a>
            </div>
          ) : (
            <>
              <p>Share a few details to access the full programme guide.</p>
              <form className="form" onSubmit={submit}>
                <label>Full name<input ref={first} required minLength={2} placeholder="John Smith" autoComplete="name" type="text" name="name" /></label>
                <label>Email<input required placeholder="hi@example.com" autoComplete="email" type="email" name="email" /></label>
                <label>Phone<input required placeholder="+91XXXXXXXXXX" autoComplete="tel" type="tel" name="phone" /></label>
                <label>School<input required placeholder="Your school" autoComplete="organization" type="text" name="school" /></label>
                {err && <p className="form__err" role="alert">{err}</p>}
                <button className="btn" type="submit" disabled={state === 'submitting'}>{state === 'submitting' ? 'Sending…' : 'Access brochure'} <Arrow /></button>
                <small>By continuing, you agree that CreatED may contact you about Enclaves.</small>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
