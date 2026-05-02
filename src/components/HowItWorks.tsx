const steps = [
  {
    step: 1,
    title: 'Define policies',
    body: 'Declare data classes, allowed destinations, and hard prohibitions mapped to retrieval, prompts, and tools.',
  },
  {
    step: 2,
    title: 'Compose your stack',
    body: 'Connect vectors, connectors, and model routes that inherit those policies by default.',
  },
  {
    step: 3,
    title: 'Observe and govern',
    body: 'Review traces and exports with enough structure to satisfy security and privacy reviews—not just raw logs.',
  },
] as const

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      className="scroll-mt-24 border-b border-slate-200 bg-white px-4 py-16 md:px-8 md:py-20 dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="how-heading"
          className="text-center text-3xl font-bold tracking-tight text-slate-900 md:text-4xl dark:text-slate-50"
        >
          How it works
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-slate-600 dark:text-slate-400">
          From policy intent to deployed assistants—without losing sight of sensitive
          boundaries.
        </p>
        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((s) => (
            <li key={s.step} className="relative text-center md:text-left">
              <span
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-teal-800 text-base font-bold text-white dark:bg-teal-600"
                aria-hidden="true"
              >
                {s.step}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-slate-900 dark:text-slate-100">
                {s.title}
              </h3>
              <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-400">
                {s.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
