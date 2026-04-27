import { Reveal } from './Reveal'

const ITEMS = [
  {
    company: 'Foyr - RBJ Technologies Pvt. Ltd.',
    range: '01/2026 — Present',
    title: 'QA Software Engineer',
    highlight:
      'Responsible for testing the software and ensuring the quality of the software.',
  },
  {
    company: 'Accenture',
    range: '03/2024 — 04/2025',
    title: 'Packaged App Development Associate',
    highlight:
      'Delivered 8+ modules and handled 50+ incidents using ServiceNow.',
  },
  {
    company: '30Days Technologies Pvt. Ltd.',
    range: '10/2022 — 03/2023',
    title: 'Web Developer',
    highlight:
      'Improved user engagement by 25% using Node.js and Express.js.',
  },
] as const

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <h2 className="font-mono text-sm uppercase tracking-[0.2em] text-neon">
            {'// '}experience
          </h2>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-white">
            Where I have shipped
          </p>
        </Reveal>

        <div className="relative mt-14 pl-8 sm:pl-10">
          <div
            className="absolute left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-neon via-neon/40 to-transparent sm:left-[13px]"
            aria-hidden
          />
          <ul className="space-y-12">
            {ITEMS.map((job) => (
              <li key={job.company} className="relative">
                <Reveal>
                  <span
                    className="absolute -left-[21px] top-1.5 flex h-3 w-3 rounded-full border-2 border-neon bg-bg shadow-[0_0_12px_#00f7ff] sm:-left-[23px]"
                    aria-hidden
                  />
                  <article className="rounded-xl border border-border bg-surface/60 p-6 ring-1 ring-inset ring-white/5 backdrop-blur-sm transition-colors hover:border-neon/25">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="text-xl font-semibold text-white">
                        {job.company}
                      </h3>
                      <time className="font-mono text-xs text-neon/90">
                        {job.range}
                      </time>
                    </div>
                    <p className="mt-2 font-mono text-sm text-neutral-400">
                      {job.title}
                    </p>
                    <p className="mt-4 text-neutral-300 leading-relaxed">
                      <span className="font-mono text-neon">{'>'} </span>
                      {job.highlight}
                    </p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
