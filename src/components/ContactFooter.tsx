import { motion } from 'framer-motion'
import { Reveal } from './Reveal'

const SOCIALS = [
  {
    label: 'GitHub',
    handle: 'NishuSinghal',
    href: 'https://github.com/NishuSinghal',
  },
  {
    label: 'LinkedIn',
    handle: 'nishu-singhal-223260239',
    href: 'https://www.linkedin.com/in/nishu-singhal-223260239',
  },
  {
    label: 'Email',
    handle: 'singhal.nishu0701@gmail.com',
    href: 'mailto:singhal.nishu0701@gmail.com',
  },
] as const

export function ContactFooter() {
  return (
    <footer id="contact" className="scroll-mt-20 pb-16 pt-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <h2 className="font-mono text-sm uppercase tracking-[0.2em] text-neon">
            {'// '}contact
          </h2>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-white">
            Let us connect
          </p>
          <p className="mt-3 max-w-xl text-neutral-400">
            Socials and direct email — responses are typically quick during
            working hours (IST).
          </p>
        </Reveal>

        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          {SOCIALS.map((s) => (
            <li key={s.label}>
              <Reveal className="h-full">
                <motion.a
                  href={s.href}
                  target={s.href.startsWith('mailto') ? undefined : '_blank'}
                  rel={
                    s.href.startsWith('mailto') ? undefined : 'noreferrer noopener'
                  }
                  whileTap={{ scale: 0.98 }}
                  className="glow-pulse flex h-full flex-col rounded-xl border border-neon/35 bg-surface/40 p-5 ring-1 ring-neon/20 transition-colors hover:bg-neon/5"
                >
                  <span className="font-mono text-xs uppercase tracking-wider text-neon">
                    {s.label}
                  </span>
                  <span className="mt-2 break-all font-mono text-sm text-neutral-200">
                    {s.handle}
                  </span>
                </motion.a>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-16 border-t border-border pt-8 text-center">
          <p className="font-mono text-xs text-muted">
            © {new Date().getFullYear()} Nishu Singhal — built with React,
            Tailwind CSS & Framer Motion
          </p>
        </Reveal>
      </div>
    </footer>
  )
}
