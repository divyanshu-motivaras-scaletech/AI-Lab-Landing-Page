import { useState, type ComponentType } from 'react'
import {
  AuditVisual,
  BoundaryVisual,
  DefenseVisual,
  EuPostureVisual,
} from './governance/visuals'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { useTrackScrollProgress } from '../hooks/useTrackScrollProgress'

type Pillar = {
  id: string
  title: string
  body: string
  Visual: ComponentType<{ progress: number; reducedMotion: boolean }>
}

const pillars: readonly Pillar[] = [
  {
    id: 'data-boundaries',
    title: 'Data boundaries',
    body: 'Separate what may flow into prompts, retrieval snippets, and tool I/O from what must never leave your boundary—enforced consistently across paths.',
    Visual: BoundaryVisual,
  },
  {
    id: 'auditability',
    title: 'Auditability',
    body: 'Trace requests through policies and integrations so teams can explain which data classes were consulted and why—not a black box.',
    Visual: AuditVisual,
  },
  {
    id: 'eu-posture',
    title: 'EU-aligned posture',
    body: 'Design for DSR workflows, contractual controls, and data residency choices your legal team expects—architecture first, not an afterthought.',
    Visual: EuPostureVisual,
  },
  {
    id: 'defense',
    title: 'Defense in depth',
    body: 'Layer prohibition lists, allowlists where appropriate, and redaction hooks so accidental leakage is constrained by design—not only by prompting.',
    Visual: DefenseVisual,
  },
] as const

function GovernanceScrollBlock({
  pillar,
  headingId,
}: {
  pillar: Pillar
  headingId: string
}) {
  const [trackEl, setTrackEl] = useState<HTMLElement | null>(null)
  const prefersReduced = usePrefersReducedMotion()
  const scrollProgress = useTrackScrollProgress(trackEl)
  const { Visual } = pillar

  const progress = prefersReduced ? 1 : scrollProgress

  return (
    <article
      ref={setTrackEl}
      className="relative scroll-mt-24 border-b border-slate-100 py-14 last:border-b-0 md:scroll-mt-28 md:py-20 lg:scroll-mt-32 dark:border-slate-800/80"
      aria-labelledby={headingId}
    >
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16 xl:gap-20">
        <div className="max-w-xl lg:w-[48%] xl:w-[44%]">
          <h3
            id={headingId}
            className="text-2xl font-bold tracking-tight text-teal-900 dark:text-teal-400 md:text-3xl"
          >
            {pillar.title}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400 md:text-lg">
            {pillar.body}
          </p>
        </div>
        <figure
          className={
            pillar.id === 'auditability'
              ? 'relative flex flex-1 justify-center p-2 md:p-3 lg:min-h-[min(320px,48vh)] lg:items-center'
              : 'relative flex flex-1 justify-center rounded-2xl border border-slate-200/90 bg-gradient-to-br from-[#f4f7f6] to-white p-6 shadow-sm dark:border-slate-800 dark:from-slate-900/85 dark:to-slate-950 md:p-8 lg:min-h-[min(340px,48vh)] lg:items-center'
          }
          aria-hidden="true"
        >
          <Visual progress={progress} reducedMotion={prefersReduced} />
        </figure>
      </div>
    </article>
  )
}

export function GdprUSP() {
  return (
    <section
      id="governance"
      aria-labelledby="governance-heading"
      className="scroll-mt-24 border-b border-slate-200 bg-white px-4 py-14 md:px-8 md:py-16 lg:py-20 dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl pb-10">
          <h2
            id="governance-heading"
            className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl dark:text-slate-50"
          >
            Governance is the product
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            Many AI stacks bolt on privacy later. AI Lab assumes you must govern data
            from day one—with clear defaults for what assistants and tools may see.
          </p>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-500">
            Descriptions reflect intended architectural controls; finalize claims with
            your legal advisors before external marketing.
          </p>
        </div>

        <div className="border-t border-slate-200/80 pt-6 dark:border-slate-800/90">
          {pillars.map((pillar) => (
            <GovernanceScrollBlock
              key={pillar.id}
              pillar={pillar}
              headingId={`pillar-${pillar.id}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
