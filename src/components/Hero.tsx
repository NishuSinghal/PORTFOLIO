import { motion } from 'framer-motion'
import { Reveal } from './Reveal'

const JSON_SNIPPET = `{
  name: 'Nishu Singhal',
  role: 'Full Stack Developer',
  location: 'Noida, India',
  skills: {
    frontend: ['React', 'Tailwind', 'JS'],
    backend: ['Node.js', 'MySQL', 'MongoDB']
  }
}`

export function Hero() {
  return (
    <section
      id="hero"
      className="scroll-mt-20 border-b border-border bg-gradient-to-b from-bg to-surface/30"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-28">
        <Reveal>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-neon/80">
            {'// '}system.init
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Nishu Singhal
          </h1>
          <p className="mt-4 max-w-xl text-lg text-neutral-400">
            Full Stack Developer
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <motion.a
              href="#projects"
              whileTap={{ scale: 0.98 }}
              className="glow-pulse inline-flex items-center justify-center rounded-md bg-neon px-5 py-2.5 text-sm font-semibold text-bg ring-2 ring-neon/60"
            >
              View projects
            </motion.a>
            <motion.a
              href="#contact"
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center rounded-md border border-neon/40 px-5 py-2.5 text-sm font-semibold text-neon hover:bg-neon/10 glow-pulse ring-1 ring-neon/25"
            >
              Get in touch
            </motion.a>
          </div>
        </Reveal>

        <Reveal className="lg:justify-self-end">
          <div className="relative rounded-lg border border-neon/45 bg-surface p-1 shadow-[0_0_40px_rgba(0,247,255,0.12)] border-glow-pulse">
            <div className="absolute -inset-px rounded-lg bg-gradient-to-br from-neon/25 via-transparent to-neon/10 opacity-60 blur-sm pointer-events-none" />
            <div className="relative rounded-md bg-bg/90 ring-1 ring-inset ring-neon/20">
              <div className="flex items-center gap-2 border-b border-border px-4 py-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                <span className="ml-2 font-mono text-[11px] text-muted">
                  profile.json
                </span>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed sm:text-sm">
                <code>
                  {JSON_SNIPPET.split('\n').map((line, i) => (
                    <span key={i} className="block">
                      <span className="text-neutral-500 select-none">
                        {String(i + 1).padStart(2, '0')}
                      </span>{' '}
                      <span className="text-neutral-200">{line}</span>
                    </span>
                  ))}
                </code>
              </pre>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
