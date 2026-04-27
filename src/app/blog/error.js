"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function BlogError({ error, unstable_retry }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const message =
    process.env.NODE_ENV === "development"
      ? error.message
      : "Terjadi kendala saat memuat artikel. Silakan coba beberapa saat lagi.";

  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-3xl flex-col items-center justify-center px-5 text-center sm:px-8">
      <p className="rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-red-600">
        Blog Error
      </p>

      <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
        Halaman blog gagal dimuat
      </h1>

      <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600">
        {message}
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => unstable_retry()}
          className="rounded-2xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
        >
          Coba lagi
        </button>

        <Link
          href="/blog"
          className="rounded-2xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Kembali ke Blog
        </Link>
      </div>
    </div>
  );
}