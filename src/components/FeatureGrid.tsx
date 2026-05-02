const features = [
  {
    title: 'Retrieval (RAG)',
    body: 'Ground answers in approved corpora with policies that constrain which indexes, tenants, or labels can participate in each workflow.',
  },
  {
    title: 'Tool calling',
    body: 'Let models invoke APIs and internal tools with scopes and payloads filtered by governance rules—not just unchecked JSON over the wire.',
  },
  {
    title: 'Streaming and latency',
    body: 'Ship responsive experiences with streamed responses while policy checks remain in the path.',
  },
  {
    title: 'Embeddings and search',
    body: 'Separate embedding pipelines from runtime inference so retention, minimization, and region choices stay coherent.',
  },
] as const

export function FeatureGrid() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="scroll-mt-24 border-b border-slate-200 bg-[#f4f6f5] px-4 py-16 md:px-8 md:py-20 dark:border-slate-800 dark:bg-slate-900/80"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2
            id="capabilities-heading"
            className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl dark:text-slate-50"
          >
            Capabilities builders expect
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            Generic building blocks for modern AI applications—wired to the same policy
            engine so features do not become separate compliance gaps.
          </p>
        </div>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {features.map((f) => (
            <li
              key={f.title}
              className="flex flex-col rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-950"
            >
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                {f.title}
              </h3>
              <p className="mt-3 flex-1 leading-relaxed text-slate-600 dark:text-slate-400">
                {f.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
