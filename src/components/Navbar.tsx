import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'

const LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export function Navbar() {
  const [active, setActive] = useState<string>('hero')
  const [mobileOpen, setMobileOpen] = useState(false)

  const onObserve = useCallback((entries: IntersectionObserverEntry[]) => {
    for (const e of entries) {
      if (e.isIntersecting) setActive(e.target.id)
    }
  }, [])

  useEffect(() => {
    const nodes = LINKS.map(({ id }) => document.getElementById(id)).filter(
      Boolean,
    ) as HTMLElement[]
    if (nodes.length === 0) return

    const obs = new IntersectionObserver(onObserve, {
      root: null,
      rootMargin: '-45% 0px -45% 0px',
      threshold: 0,
    })
    nodes.forEach((n) => obs.observe(n))
    return () => obs.disconnect()
  }, [onObserve])

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const linkClass = (id: string) =>
    [
      'rounded-md px-3 py-2 text-sm font-medium transition-colors',
      active === id
        ? 'text-neon glow-pulse ring-1 ring-neon/50 bg-neon/5'
        : 'text-neutral-400 hover:text-neutral-200',
    ].join(' ')

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/80 bg-bg/85 backdrop-blur-md">
      <nav
        className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6"
        aria-label="Primary"
      >
        <button
          type="button"
          onClick={() => scrollToId('hero')}
          className="rounded-md px-2 py-1 font-mono text-sm tracking-tight text-neon ring-1 ring-neon/35 transition-shadow hover:shadow-[0_0_16px_rgba(0,247,255,0.25)]"
        >
          {'> '}NS
        </button>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map(({ id, label }) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => scrollToId(id)}
                className={linkClass(id)}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-neon md:hidden glow-pulse ring-1 ring-neon/30"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen((o) => !o)}
        >
          <span className="sr-only">Menu</span>
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden
          >
            {mobileOpen ? (
              <path d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="border-b border-border bg-bg/95 md:hidden"
          >
            <ul className="flex flex-col gap-1 px-4 pb-4 pt-1">
              {LINKS.map(({ id, label }) => (
                <li key={id}>
                  <button
                    type="button"
                    className={[
                      'w-full rounded-md px-3 py-3 text-left text-base font-medium',
                      active === id
                        ? 'text-neon glow-pulse ring-1 ring-neon/50 bg-neon/5'
                        : 'text-neutral-300 hover:bg-surface-2',
                    ].join(' ')}
                    onClick={() => {
                      scrollToId(id)
                      setMobileOpen(false)
                    }}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
