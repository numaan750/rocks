import { connection } from "next/server";
import { homeLocales } from "@/content/home-locales";
import { getBlogPostsResult } from "@/lib/blogs";
import { getSiteUrl } from "@/lib/site";

const siteContentLastModified = new Date("2026-12-17T00:00:00.000Z");

export default async function sitemap() {
  await connection();

  const siteUrl = getSiteUrl();
  const localizedHomepages = Object.values(homeLocales).map((locale) => ({
    url: new URL(locale.path, siteUrl).toString(),
    lastModified: siteContentLastModified,
    priority: locale.path === "/" ? 1 : 0.9,
  }));
  const staticPages = [
    { path: "/about", priority: 0.8 },
    { path: "/blog", priority: 0.8 },
    { path: "/privacy-policy", priority: 0.5 },
    { path: "/terms-and-conditions", priority: 0.5 },
  ].map(({ path, priority }) => ({
    url: new URL(path, siteUrl).toString(),
    lastModified: siteContentLastModified,
    priority,
  }));

  const blogResult = await getBlogPostsResult();
  const blogPages = blogResult.available
    ? blogResult.posts.map((post) => ({
        url: new URL(`/blog/${post.slug}`, siteUrl).toString(),
        ...(post.dateTime ? { lastModified: new Date(post.dateTime) } : {}),
        priority: 0.7,
      }))
    : [];

  return [...localizedHomepages, ...staticPages, ...blogPages];
}
