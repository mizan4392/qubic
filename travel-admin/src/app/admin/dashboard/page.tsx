export const revalidate = 60

export default function DashboardPage() {
  return (
    <section className="space-y-6 sm:space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-brand-700">Overview</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-surface-950 sm:text-3xl">
            Welcome to your workspace
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-surface-600 sm:text-base">
            Manage the content and information that visitors see across your
            travel website.
          </p>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Workspace ready
        </span>
      </div>

      <div className="relative overflow-hidden rounded-2xl bg-surface-950 px-5 py-7 text-white shadow-xl shadow-surface-900/10 sm:px-8 sm:py-10 lg:px-10">
        <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="absolute -bottom-28 right-1/4 h-56 w-56 rounded-full bg-sky-400/10 blur-3xl" />
        <div className="relative max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-200">
            Qubic International Travel
          </p>
          <h2 className="mt-3 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
            Your travel content, all in one place.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-surface-300">
            Use the navigation to manage services, destinations, guides, FAQs,
            testimonials, and the pages that make up your public site.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-surface-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
            <span className="text-lg font-semibold">01</span>
          </div>
          <h2 className="mt-4 text-base font-semibold text-surface-900">
            Keep information current
          </h2>
          <p className="mt-1.5 text-sm leading-6 text-surface-600">
            Review and update published content so visitors can find the latest
            information about your services and destinations.
          </p>
        </div>
        <div className="rounded-2xl border border-surface-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-50 text-accent-700">
            <span className="text-lg font-semibold">02</span>
          </div>
          <h2 className="mt-4 text-base font-semibold text-surface-900">
            Share useful travel guidance
          </h2>
          <p className="mt-1.5 text-sm leading-6 text-surface-600">
            Maintain helpful guides, answers, and contact details for people
            planning their next trip.
          </p>
        </div>
      </div>
    </section>
  )
}
