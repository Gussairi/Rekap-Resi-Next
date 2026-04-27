export default function BlogLoading() {
  return (
    <div className="bg-slate-50 pb-16">
      <section className="mx-auto w-full max-w-7xl animate-pulse px-5 py-8 sm:px-8 sm:py-10">
        <div className="h-7 w-40 rounded-full bg-slate-200" />
        <div className="mt-5 h-11 max-w-2xl rounded-2xl bg-slate-200" />
        <div className="mt-4 h-6 max-w-3xl rounded-2xl bg-slate-100" />

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-24 rounded-2xl border border-slate-200 bg-white"
            />
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 py-2 sm:px-8">
        <div className="mb-7 space-y-3">
          <div className="h-4 w-32 animate-pulse rounded bg-slate-200" />
          <div className="h-9 w-80 animate-pulse rounded bg-slate-200" />
          <div className="h-5 w-104 max-w-full animate-pulse rounded bg-slate-100" />
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <article
              key={item}
              className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="h-52 animate-pulse bg-slate-200" />
              <div className="space-y-3 p-5">
                <div className="h-4 w-36 animate-pulse rounded bg-slate-200" />
                <div className="h-6 w-full animate-pulse rounded bg-slate-200" />
                <div className="h-6 w-5/6 animate-pulse rounded bg-slate-200" />
                <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
                <div className="h-4 w-2/3 animate-pulse rounded bg-slate-100" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8">
        <div className="mb-7 space-y-3">
          <div className="h-4 w-32 animate-pulse rounded bg-slate-200" />
          <div className="h-9 w-96 max-w-full animate-pulse rounded bg-slate-200" />
          <div className="h-5 w-md max-w-full animate-pulse rounded bg-slate-100" />
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {[7, 8, 9].map((item) => (
            <article
              key={item}
              className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="h-52 animate-pulse bg-slate-200" />
              <div className="space-y-3 p-5">
                <div className="h-4 w-36 animate-pulse rounded bg-slate-200" />
                <div className="h-6 w-full animate-pulse rounded bg-slate-200" />
                <div className="h-6 w-5/6 animate-pulse rounded bg-slate-200" />
                <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
                <div className="h-4 w-2/3 animate-pulse rounded bg-slate-100" />
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}