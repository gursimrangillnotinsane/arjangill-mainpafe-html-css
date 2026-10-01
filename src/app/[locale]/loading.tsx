/**
 * Shown while a page streams in. It has the same dark hero shape as every
 * page, so the header stays consistent and there is no white flash.
 */
export default function LocaleLoading() {
  return (
    <div aria-busy="true" aria-live="polite">
      <section
        data-dark-hero
        className="theme-dark hero-backdrop relative flex min-h-[52svh] flex-col justify-end pt-28 pb-12 sm:pt-32 sm:pb-14"
      >
        <div className="red-rule absolute inset-x-0 top-0" aria-hidden />
        <div className="container-x">
          <div className="max-w-3xl space-y-5">
            <div className="h-4 w-40 animate-pulse rounded-full bg-white/15" />
            <div className="h-12 w-3/4 animate-pulse rounded-2xl bg-white/15 sm:h-16" />
            <div className="h-1 w-14 rounded-full bg-[#e11d2a]" />
            <div className="h-4 w-full max-w-xl animate-pulse rounded-full bg-white/10" />
          </div>
        </div>
      </section>
      <div className="band-white section">
        <div className="container-x grid gap-4 sm:grid-cols-3">
          <div className="h-40 animate-pulse rounded-3xl bg-surface" />
          <div className="h-40 animate-pulse rounded-3xl bg-surface" />
          <div className="h-40 animate-pulse rounded-3xl bg-surface" />
        </div>
      </div>
      <span className="sr-only">Loading</span>
    </div>
  );
}
