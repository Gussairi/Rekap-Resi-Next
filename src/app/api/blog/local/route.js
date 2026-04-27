import localBlogPosts from "@/data/blog.json";

function sortByNewest(posts) {
  return [...posts].sort((a, b) => {
    const timeA = new Date(a.publishedAt).getTime();
    const timeB = new Date(b.publishedAt).getTime();
    return timeB - timeA;
  });
}

export async function GET() {
  const posts = sortByNewest(localBlogPosts);

  return Response.json({
    source: "local",
    count: posts.length,
    posts,
  });
}