export function Header() {
  const linkClass =
    'rounded px-2 py-1 text-sm font-medium text-slate-600 underline-offset-4 transition-colors hover:text-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 dark:text-slate-400 dark:hover:text-teal-300'

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-[#faf9f7]/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 md:gap-6 md:px-6 lg:px-8">
        <a
          href="#top"
          className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 rounded"
        >
          <span className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            AI Lab
          </span>
        </a>
        <nav
          className="flex flex-wrap items-center gap-x-1 gap-y-2 md:gap-x-4"
          aria-label="Primary"
        >
          <a className={linkClass} href="#governance">
            Governance
          </a>
          <a className={linkClass} href="#capabilities">
            Capabilities
          </a>
          <a className={linkClass} href="#how-it-works">
            How it works
          </a>
          <a className={linkClass} href="#contact">
            Contact
          </a>
          <a
            href="#contact"
            className="ml-1 inline-flex items-center justify-center rounded-md bg-teal-800 px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 md:ml-2 dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            Request access
          </a>
        </nav>
      </div>
    </header>
  )
}
