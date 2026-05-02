export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-[#f4f6f5] to-[#faf9f7] px-4 py-16 md:px-8 md:py-24 lg:py-28 dark:border-slate-800 dark:from-slate-950 dark:to-slate-950"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-25"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgb(45 212 191 / 0.12), transparent 45%), radial-gradient(circle at 85% 10%, rgb(17 94 89 / 0.14), transparent 40%)',
        }}
      />
      <div className="relative mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-teal-900 dark:text-teal-400">
          GDPR-first AI platform
        </p>
        <h1
          id="hero-heading"
          className="mt-3 text-balance text-4xl font-bold tracking-tight text-slate-900 md:text-5xl lg:text-6xl dark:text-slate-50"
        >
          Build AI products with explicit control over{' '}
          <span className="text-teal-800 dark:text-teal-400">what data</span>{' '}
          reaches models.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-slate-600 md:text-xl dark:text-slate-400">
          AI Lab gives you primitives for retrieval, agents, and tool calling—paired
          with policy-driven gates so permitted and prohibited data stay where you
          define.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <a
            href="#contact"
            className="inline-flex w-full items-center justify-center rounded-md bg-teal-800 px-5 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-teal-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 sm:w-auto dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            Talk to us
          </a>
          <a
            href="#governance"
            className="inline-flex w-full items-center justify-center rounded-md border border-slate-300 bg-white px-5 py-3 text-base font-semibold text-slate-900 transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 sm:w-auto dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            See how governance works
          </a>
        </div>
      </div>
    </section>
  )
}
