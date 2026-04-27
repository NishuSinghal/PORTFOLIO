import { motion } from 'framer-motion'
import { Reveal } from './Reveal'

const PROJECTS = [
  {
    title: 'Netflix Clone',
    desc: 'Replicated core UI/UX with dynamic transitions and hover previews.',
    tech: ['React', 'Node.js', 'Tailwind', 'Cursor AI'],
  },
  {
    title: 'Global Forecast Hub',
    desc: 'Integrated real-time APIs for 1000+ cities with Celsius/Fahrenheit toggle.',
    tech: ['React', 'OpenWeather API'],
  },
  {
    title: 'CloudNote Pro',
    desc: 'Full-stack notes app with CRUD and cloud sync; reduced retrieval latency by 40%.',
    tech: ['MERN Stack'],
  },
  {
    title: 'Secure Auth Engine',
    desc: 'Developed REST APIs with JWT and 3-level role-based access control.',
    tech: ['Node.js', 'Express', 'JWT'],
  },
] as const

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 border-b border-border bg-surface/20">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <h2 className="font-mono text-sm uppercase tracking-[0.2em] text-neon">
            {'// '}projects
          </h2>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-white">
            Selected work
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2">
          {PROJECTS.map((p) => (
            <li key={p.title}>
              <Reveal className="h-full">
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  className="group flex h-full flex-col rounded-xl border border-border bg-bg/80 p-6 ring-1 ring-inset ring-white/5 shadow-[0_0_0_1px_rgba(0,247,255,0)] transition-shadow hover:border-neon/35 hover:shadow-[0_0_32px_rgba(0,247,255,0.12)]"
                >
                  <h3 className="text-lg font-semibold text-white group-hover:text-neon transition-colors">
                    {p.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-400">
                    {p.desc}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-border bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-neon/90"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
