export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#faf9f7] px-4 py-10 dark:border-slate-800 dark:bg-slate-950 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            AI Lab
          </p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            A builder-oriented platform for AI features with GDPR-first assumptions and
            explicit data governance.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <li>
              <a
                href="#privacy"
                className="text-slate-600 underline-offset-4 transition hover:text-teal-800 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 dark:text-slate-400 dark:hover:text-teal-300"
              >
                Privacy
              </a>
            </li>
            <li>
              <a
                href="#terms"
                className="text-slate-600 underline-offset-4 transition hover:text-teal-800 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 dark:text-slate-400 dark:hover:text-teal-300"
              >
                Terms
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="text-slate-600 underline-offset-4 transition hover:text-teal-800 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 dark:text-slate-400 dark:hover:text-teal-300"
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div id="privacy" className="mx-auto mt-10 max-w-6xl scroll-mt-24 border-t border-slate-200 pt-8 dark:border-slate-800">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          Privacy
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Placeholder: add your privacy notice and processors when available.
        </p>
      </div>
      <div id="terms" className="mx-auto mt-8 max-w-6xl scroll-mt-24 border-t border-slate-200 pt-8 dark:border-slate-800">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          Terms
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Placeholder: add terms of use when available.
        </p>
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-center text-xs text-slate-500 dark:text-slate-500">
        © {new Date().getFullYear()} AI Lab. All rights reserved.
      </p>
    </footer>
  )
}
