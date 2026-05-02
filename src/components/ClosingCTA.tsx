export function ClosingCTA() {
  return (
    <section
      id="contact"
      aria-labelledby="cta-heading"
      className="scroll-mt-24 bg-gradient-to-br from-teal-900 via-teal-800 to-slate-900 px-4 py-16 md:px-8 md:py-20 dark:from-teal-950 dark:via-slate-950 dark:to-slate-950"
    >
      <div className="mx-auto max-w-3xl text-center">
        <h2 id="cta-heading" className="text-3xl font-bold tracking-tight text-white md:text-4xl">
          Ready to prototype with boundaries?
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-teal-100">
          Tell us about your workloads and residency needs. We will follow up when early
          access opens.
        </p>
        <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <a
            href="mailto:hello@ailab.example?subject=AI%20Lab%20access%20request"
            className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 text-base font-semibold text-teal-900 shadow-sm transition hover:bg-teal-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Email us
          </a>
          <a
            href="#capabilities"
            className="inline-flex items-center justify-center rounded-md border border-white/40 bg-transparent px-6 py-3 text-base font-semibold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Review capabilities
          </a>
        </div>
      </div>
    </section>
  )
}
