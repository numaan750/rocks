import { Suspense } from "react";
import { connection } from "next/server";
import BlogListingCards from "@/components/BlogListingCards";
import {
  getBlogPostSummary,
  getBlogPostsResult,
} from "@/lib/blogs";

export const metadata = {
  title: "Rock Identifier Blog | Rock and Gemstone Guides",
  description:
    "Explore practical guides and helpful articles about rocks, gemstones, minerals, and identifying stones.",
};

function BlogLoading() {
  return (
    <main
      aria-label="Loading blog articles"
      aria-busy="true"
      className="min-h-[60vh] w-full flex-1 pb-16 pt-28 md:pt-32"
    >
      <div className="mycontainer">
        <header className="max-w-3xl animate-pulse">
          <div className="h-4 w-36 rounded bg-[#C08A3E]/20" />
          <div className="mt-4 h-10 w-3/4 rounded bg-[#C08A3E]/20 md:h-14" />
          <div className="mt-5 h-4 max-w-2xl rounded bg-[#C08A3E]/20" />
          <div className="mt-2 h-4 w-2/3 max-w-2xl rounded bg-[#C08A3E]/20" />
        </header>

        <section aria-label="Loading article cards" className="mt-10 md:mt-14">
          <div className="mb-5 flex items-center justify-between border-b border-[#C08A3E]/25 pb-3">
            <div className="h-6 w-36 animate-pulse rounded bg-[#C08A3E]/20" />
            <div className="h-4 w-16 animate-pulse rounded bg-[#C08A3E]/20" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <article
                key={index}
                className="animate-pulse rounded-[26px] border border-[#C08A3E]/20 bg-white p-4"
              >
                <div className="aspect-[16/10] w-full rounded-[18px] bg-[#FFF3C4]" />
                <div className="px-1 pb-1 pt-5">
                  <div className="h-3 w-32 rounded bg-[#C08A3E]/20" />
                  <div className="mt-4 h-3 w-24 rounded bg-[#C08A3E]/20" />
                  <div className="mt-3 h-6 w-full rounded bg-[#C08A3E]/20" />
                  <div className="mt-2 h-6 w-4/5 rounded bg-[#C08A3E]/20" />
                  <div className="mt-4 h-4 w-full rounded bg-[#C08A3E]/20" />
                  <div className="mt-2 h-4 w-11/12 rounded bg-[#C08A3E]/20" />
                  <div className="mt-5 h-4 w-28 rounded bg-[#C08A3E]/20" />
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

function BlogMessage({ children, isError = false }) {
  return (
    <div
      className={`rounded-[26px] border bg-white px-6 py-12 text-center shadow-sm sm:px-10 ${
        isError ? "border-red-200" : "border-[#C08A3E]/25"
      }`}
      role={isError ? "alert" : undefined}
    >
      <p className="text-xl font-bold text-[#1E1E1E]">
        {isError ? "Articles are temporarily unavailable" : "More to explore"}
      </p>
      <p className="mx-auto mt-3 max-w-xl leading-7 text-[#4A4033]">
        {children}
      </p>
    </div>
  );
}

async function BlogListing() {
  await connection();
  const result = await getBlogPostsResult();

  if (!result.available) {
    return (
      <main className="min-h-[60vh] w-full flex-1 pb-16 pt-28 md:pt-32">
        <div className="mycontainer">
          <BlogMessage isError>
            Please try again later. We could not load Rock Identifier articles
            right now.
          </BlogMessage>
        </div>
      </main>
    );
  }

  const posts = result.posts.map(getBlogPostSummary);

  return (
    <main className="min-h-[60vh] w-full flex-1 pb-16 pt-28 md:pt-32">
      <div className="mycontainer min-w-0">
        <header className="max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8A5208]">
            Rock Identifier Blog
          </p>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight text-[#1E1E1E] md:text-6xl">
            Discover more about rocks
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#4A4033] md:text-lg">
            Explore useful guides, stone identification tips, and stories from
            the world of rocks, minerals, and gemstones.
          </p>
        </header>

        <section aria-label="Latest articles" className="mt-10 md:mt-14">
          <div className="mb-5 flex items-center justify-between border-b border-[#C08A3E]/30 pb-3">
            <h2 className="text-lg font-bold text-[#1E1E1E]">Latest articles</h2>
            {posts.length > 0 && (
              <span className="text-sm text-[#756B5E]">
                {posts.length} {posts.length === 1 ? "article" : "articles"}
              </span>
            )}
          </div>
          {posts.length ? (
            <BlogListingCards posts={posts} />
          ) : (
            <BlogMessage>
              New articles are coming soon. Please check back for the latest
              Rock Identifier guides.
            </BlogMessage>
          )}
        </section>
      </div>
    </main>
  );
}

export default function BlogPage() {
  return (
    <Suspense fallback={<BlogLoading />}>
      <BlogListing />
    </Suspense>
  );
}
