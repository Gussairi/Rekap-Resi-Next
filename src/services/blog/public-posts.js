const DEVTO_API_BASE_URL = getRequiredEnv("DEVTO_API_BASE_URL");
const DEVTO_ARTICLES_PER_PAGE = toPositiveInt(process.env.DEVTO_ARTICLES_PER_PAGE);
const DEVTO_LIST_URL = getDevtoListUrl();
const DEVTO_DETAIL_ENDPOINT = getDevtoDetailEndpoint();
const DEVTO_REVALIDATE_SECONDS = 300;
const LIST_FALLBACK_COVER = "/images/3-people.jpg";
const DETAIL_FALLBACK_COVER = "/images/team-business-meeting.jpg";

function getRequiredEnv(name) {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

function toPositiveInt(value) {
  const parsed = Number.parseInt(value || "", 10);

  if (Number.isFinite(parsed) && parsed > 0) {
    return parsed;
  }

  return null;
}

function parseAbsoluteUrl(value, envName) {
  try {
    return new URL(value);
  } catch {
    throw new Error(`${envName} must be a valid absolute URL.`);
  }
}

function ensureNoTrailingSlash(value) {
  return value.replace(/\/+$/, "");
}

function isArticlesPath(pathname) {
  return /\/articles\/?$/.test(pathname);
}

function getDevtoListUrl() {
  const parsedUrl = parseAbsoluteUrl(DEVTO_API_BASE_URL, "DEVTO_API_BASE_URL");

  if (isArticlesPath(parsedUrl.pathname)) {
    if (DEVTO_ARTICLES_PER_PAGE === null) {
      return parsedUrl.toString();
    }

    const listUrlObject = new URL(parsedUrl.toString());
    listUrlObject.searchParams.set("per_page", String(DEVTO_ARTICLES_PER_PAGE));
    return listUrlObject.toString();
  }

  const normalizedBase = ensureNoTrailingSlash(
    `${parsedUrl.origin}${parsedUrl.pathname}`
  );
  const listUrlObject = new URL(`${normalizedBase}/articles`);

  if (DEVTO_ARTICLES_PER_PAGE !== null) {
    listUrlObject.searchParams.set("per_page", String(DEVTO_ARTICLES_PER_PAGE));
  }

  return listUrlObject.toString();
}

function getDevtoDetailEndpoint() {
  const parsedUrl = parseAbsoluteUrl(DEVTO_API_BASE_URL, "DEVTO_API_BASE_URL");

  if (isArticlesPath(parsedUrl.pathname)) {
    return ensureNoTrailingSlash(`${parsedUrl.origin}${parsedUrl.pathname}`);
  }

  const normalizedBase = ensureNoTrailingSlash(
    `${parsedUrl.origin}${parsedUrl.pathname}`
  );
  return `${normalizedBase}/articles`;
}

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

function mapPublicPosts(posts) {
  return posts.map((post) => ({
    id: `devto-${post.id}`,
    slug: `${post.slug || `artikel-${post.id}`}~${post.id}`,
    source: "Publik",
    title: post.title,
    excerpt:
      post.description?.trim() ||
      "Artikel publik ini belum memiliki ringkasan yang tersedia.",
    author: post.user?.name || "DEV Community",
    publishedAt: post.published_timestamp,
    publishedLabel: post.readable_publish_date || formatDate(post.published_timestamp),
    readingTime: post.reading_time_minutes || 5,
    tags: normalizeTagList(post.tag_list || post.tags),
    coverImage: post.cover_image || LIST_FALLBACK_COVER,
    externalUrl: post.url,
  }));
}

function parsePublicSlug(slug) {
  const separatorIndex = slug.lastIndexOf("~");

  if (separatorIndex <= 0 || separatorIndex === slug.length - 1) {
    return null;
  }

  const articleSlug = slug.slice(0, separatorIndex);
  const articleId = slug.slice(separatorIndex + 1);

  if (!/^\d+$/.test(articleId)) {
    return null;
  }

  return { articleSlug, articleId };
}

function extractParagraphsFromMarkdown(markdown) {
  if (typeof markdown !== "string" || markdown.trim().length === 0) {
    return [];
  }

  const withoutCodeFence = markdown
    .replace(/```[\s\S]*?```/g, "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "");

  return withoutCodeFence
    .split(/\n{2,}/)
    .map((block) =>
      block
        .replace(/^#{1,6}\s*/gm, "")
        .replace(/^>\s?/gm, "")
        .replace(/^\s*[-*+]\s+/gm, "")
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
        .replace(/`/g, "")
        .trim()
    )
    .filter(Boolean)
    .slice(0, 12);
}

export async function fetchPublicPosts() {
  const response = await fetch(DEVTO_LIST_URL, {
    next: { revalidate: DEVTO_REVALIDATE_SECONDS },
  });

  if (!response.ok) {
    throw new Error("Gagal mengambil data artikel publik dari DEV.to.");
  }

  const payload = await response.json();

  if (!Array.isArray(payload)) {
    throw new Error("Format data artikel publik tidak valid.");
  }

  return sortByNewest(mapPublicPosts(payload));
}

export async function fetchPublicPostBySlug(slug) {
  const parsedSlug = parsePublicSlug(slug);

  if (!parsedSlug) {
    return null;
  }

  const response = await fetch(`${DEVTO_DETAIL_ENDPOINT}/${parsedSlug.articleId}`, {
    next: { revalidate: DEVTO_REVALIDATE_SECONDS },
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Gagal mengambil detail artikel publik dari DEV.to.");
  }

  const article = await response.json();

  if (!article || article.slug !== parsedSlug.articleSlug) {
    return null;
  }

  const content = extractParagraphsFromMarkdown(article.body_markdown);

  if (content.length === 0) {
    content.push(
      article.description?.trim() || "Konten artikel publik belum tersedia."
    );
  }

  return {
    id: `devto-${article.id}`,
    slug,
    title: article.title,
    excerpt:
      article.description?.trim() ||
      "Artikel publik ini belum memiliki ringkasan yang tersedia.",
    author: article.user?.name || "DEV Community",
    publishedAt: article.published_timestamp,
    publishedLabel: article.readable_publish_date || formatDate(article.published_timestamp),
    readingTime: article.reading_time_minutes || 5,
    tags: normalizeTagList(article.tag_list || article.tags),
    coverImage: article.cover_image || DETAIL_FALLBACK_COVER,
    content,
    sourceLabel: "Publik",
    externalUrl: article.url,
  };
}
