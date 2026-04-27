/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { headers } from "next/headers";
import { fetchPublicPosts } from "@/services/blog/public-posts";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const FALLBACK_COVER = "/images/3-people.jpg";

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

function sortByNewest(posts) {
  return [...posts].sort((a, b) => {
    const timeA = new Date(a.publishedAt).getTime();
    const timeB = new Date(b.publishedAt).getTime();
    return timeB - timeA;
  });
}

async function getBaseUrl() {
  const headerStore = await headers();
  const host =
    headerStore.get("x-forwarded-host") ||
    headerStore.get("host") ||
    process.env.NEXT_PUBLIC_SITE_HOST;
  const forwardedProto = headerStore.get("x-forwarded-proto");
  const protocol =
    forwardedProto || (process.env.NODE_ENV === "development" ? "http" : "https");

  if (host) {
    return `${protocol}://${host}`;
  }

  return process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
}

function mapLocalPosts(posts) {
  return posts.map((post) => ({
    id: post.id,
    slug: post.slug,
    source: "Lokal",
    title: post.title,
    excerpt: post.excerpt,
    author: post.author,
    publishedAt: post.publishedAt,
    publishedLabel: formatDate(post.publishedAt),
    readingTime: post.readingTime || 5,
    tags: normalizeTagList(post.tags),
    coverImage: post.coverImage || FALLBACK_COVER,
    externalUrl: null,
  }));
}

async function getLocalPosts() {
  const baseUrl = await getBaseUrl();
  const response = await fetch(`${baseUrl}/api/blog/local`, {
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    throw new Error("Gagal mengambil artikel lokal dari API internal.");
  }

  const payload = await response.json();
  const posts = Array.isArray(payload?.posts) ? payload.posts : [];

  return sortByNewest(mapLocalPosts(posts));
}

function ArticleCard({ post, accentClassName }) {
  return (
    <Card className="h-full border border-slate-200 bg-white py-0 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative">
        <img
          src={post.coverImage}
          alt={post.title}
          className="h-52 w-full object-cover"
          loading="lazy"
        />
        <span
          className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold text-white ${accentClassName}`}
        >
          {post.source}
        </span>
      </div>

      <CardHeader className="space-y-2 px-5 pt-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          {post.publishedLabel} • {post.readingTime} menit baca
        </p>
        <CardTitle className="text-xl font-black leading-snug text-slate-900">
          {post.title}
        </CardTitle>
        <CardDescription className="text-sm leading-relaxed text-slate-600">
          {post.excerpt}
        </CardDescription>
      </CardHeader>

      <CardContent className="px-5">
        <div className="flex flex-wrap gap-2">
          {post.tags.slice(0, 4).map((tag) => (
            <span
              key={`${post.id}-${tag}`}
              className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600"
            >
              #{tag}
            </span>
          ))}
        </div>
      </CardContent>

      <CardFooter className="mt-auto flex items-center justify-between border-t border-slate-100 px-5 pb-5 pt-4">
        <p className="max-w-[50%] truncate text-xs font-medium text-slate-500">
          {post.author}
        </p>

        <Link
          href={`/blog/${post.slug}`}
          className="text-sm font-semibold text-sky-700 transition-colors hover:text-sky-600"
        >
          Baca detail
        </Link>
      </CardFooter>
    </Card>
  );
}

export default async function BlogPage() {
  const [publicPosts, localPosts] = await Promise.all([
    fetchPublicPosts(),
    getLocalPosts(),
  ]);

  return (
    <div className="bg-slate-50 py-15">
      <section className="mx-auto w-full max-w-7xl px-5 pb-14 sm:px-8">
        <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">
              Sumber Publik
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900">
              Artikel dari DEV Community
            </h2>
          </div>
        </header>

        {publicPosts.length === 0 ? (
          <p className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
            Belum ada artikel publik yang dapat ditampilkan saat ini.
          </p>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {publicPosts.map((post) => (
              <ArticleCard
                key={post.id}
                post={post}
                accentClassName="bg-sky-600"
              />
            ))}
          </div>
        )}
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 pb-6 sm:px-8">
        <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
              Sumber Lokal
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900">
              Artikel Internal dari JSON Lokal
            </h2>
          </div>
        </header>

        {localPosts.length === 0 ? (
          <p className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
            Belum ada artikel lokal yang tersedia.
          </p>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {localPosts.map((post) => (
              <ArticleCard
                key={post.id}
                post={post}
                accentClassName="bg-emerald-600"
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
