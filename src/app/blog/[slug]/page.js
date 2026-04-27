/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import localBlogPosts from "@/data/blog.json";
import { fetchPublicPostBySlug } from "@/services/blog/public-posts";

const FALLBACK_COVER = "/images/team-business-meeting.jpg";

function formatDate(dateString) {
  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return "Tanggal belum tersedia";
  }

  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}

function normalizeTagList(tags) {
  if (Array.isArray(tags)) {
    return tags.filter(Boolean);
  }

  if (typeof tags === "string") {
    return tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
  }

  return [];
}

function normalizeLocalPost(post) {
  const content = Array.isArray(post.content)
    ? post.content.filter(Boolean)
    : typeof post.content === "string" && post.content.trim().length > 0
      ? [post.content.trim()]
      : [];

  if (content.length === 0) {
    content.push("Konten artikel lokal belum tersedia.");
  }

  return {
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    author: post.author,
    publishedAt: post.publishedAt,
    publishedLabel: formatDate(post.publishedAt),
    readingTime: post.readingTime || 5,
    tags: normalizeTagList(post.tags),
    coverImage: post.coverImage || FALLBACK_COVER,
    content,
    sourceLabel: "Lokal",
    externalUrl: null,
  };
}

function getLocalPostBySlug(slug) {
  const localPost = localBlogPosts.find((post) => post.slug === slug);
  return localPost ? normalizeLocalPost(localPost) : null;
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;

  const localPost = getLocalPostBySlug(slug);
  const post = localPost || (await fetchPublicPostBySlug(slug));

  if (!post) {
    notFound();
  }

  return (
    <div className="bg-slate-50">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center text-sm font-semibold text-sky-700 hover:text-sky-600"
          >
            ← Kembali ke halaman blog
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <Badge
              className={`rounded-full px-3 py-1 text-xs font-semibold text-white ${
                post.sourceLabel === "Publik" ? "bg-sky-600" : "bg-emerald-600"
              }`}
            >
              {post.sourceLabel}
            </Badge>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              {post.publishedLabel} • {post.readingTime} menit baca
            </p>
          </div>

          <h1 className="mt-4 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl">
            {post.title}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
            {post.excerpt}
          </p>

          <p className="mt-4 text-sm text-slate-500">
            Ditulis oleh <span className="font-semibold text-slate-700">{post.author}</span>
          </p>
        </div>
      </section>

      <article className="mx-auto grid w-full max-w-5xl gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6 lg:col-span-2">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <img
              src={post.coverImage}
              alt={post.title}
              className="h-72 w-full object-cover sm:h-96"
              loading="lazy"
            />
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="space-y-5 text-[15px] leading-8 text-slate-700">
              {post.content.map((paragraph, index) => (
                <p key={`${post.id}-${index}`}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-5">
          <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-wide text-slate-700">
              Tag Artikel
            </h2>

            {post.tags.length === 0 ? (
              <p className="mt-3 text-sm text-slate-500">Tidak ada tag.</p>
            ) : (
              <div className="mt-3 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={`${post.id}-tag-${tag}`}
                    className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-wide text-slate-700">
              Sumber Data
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {post.sourceLabel === "Publik"
                ? "Detail artikel ini diambil dari API publik DEV.to."
                : "Detail artikel ini berasal dari data JSON lokal internal."}
            </p>

            {post.externalUrl ? (
              <a
                href={post.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex rounded-2xl border border-sky-200 bg-sky-50 px-3 py-2 text-sm font-semibold text-sky-700 hover:bg-sky-100"
              >
                Lihat artikel asli di DEV.to
              </a>
            ): null}
          </section>
        </aside>
      </article>
    </div>
  );
}
