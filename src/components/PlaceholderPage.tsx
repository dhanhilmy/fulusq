type PlaceholderPageProps = {
  title: string
  description: string
  milestone: string
}

/** Temporary page body used until a feature is built. */
export function PlaceholderPage({ title, description, milestone }: PlaceholderPageProps) {
  return (
    <section>
      <h1 className="text-2xl font-semibold text-slate-900">{title}</h1>
      <p className="mt-2 text-slate-600">{description}</p>
      <p className="mt-6 inline-block rounded-md border border-dashed border-slate-300 px-3 py-2 text-sm text-slate-500">
        Coming in {milestone}
      </p>
    </section>
  )
}
