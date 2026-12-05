import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold text-slate-900">Page not found</h1>
      <p className="mt-2 text-slate-600">
        <Link to="/" className="text-emerald-700 underline">
          Back to the dashboard
        </Link>
      </p>
    </section>
  )
}
