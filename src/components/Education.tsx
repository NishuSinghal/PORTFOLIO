import { Reveal } from './Reveal'

const ROWS = [
 
  {
    title: 'Master of Computer Application',
    detail: '9.5 CGPA — SRM Institute of Science and Technology',
  },
  {
    title: 'Bachelor of Computer Application',
    detail: '7.1 CGPA — S.D. College of Management Studies',
  },
  {
    title: 'Microsoft Certified: Azure Fundamentals',
    detail: 'Cloud fundamentals credential',
  },
] as const

export function Education() {
  return (
    <section id="education" className="scroll-mt-20 border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <h2 className="font-mono text-sm uppercase tracking-[0.2em] text-neon">
            {'// '}education & certs
          </h2>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-white">
            Credentials
          </p>
        </Reveal>

        <ul className="mt-10 space-y-4">
          {ROWS.map((row) => (
            <li key={row.title}>
              <Reveal>
                <div className="flex flex-col gap-1 rounded-xl border border-border bg-surface/50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-medium text-white">{row.title}</p>
                  <p className="font-mono text-sm text-neutral-400">{row.detail}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
