import Link from "next/link";

export default function BlogNotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-3xl flex-col items-center justify-center px-5 text-center sm:px-8">
      <p className="rounded-full border border-slate-300 bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600">
        404 • Blog
      </p>

      <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
        Artikel tidak ditemukan
      </h1>

      <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600">
        Slug artikel yang Anda buka tidak tersedia, sudah dipindahkan, atau
        belum dipublikasikan.
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/blog"
          className="rounded-2xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
        >
          Lihat semua artikel
        </Link>

        <Link
          href="/"
          className="rounded-2xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Kembali ke beranda
        </Link>
      </div>
    </div>
  );
}