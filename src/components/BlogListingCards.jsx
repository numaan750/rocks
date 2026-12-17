"use client";

import { useState } from "react";
import BlogCard from "./BlogCard";

const pageSize = 12;

export default function BlogListingCards({ posts }) {
  const [visibleCount, setVisibleCount] = useState(pageSize);

  return (
    <>
      <div className="grid min-w-0 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {posts.slice(0, visibleCount).map((post) => (
          <BlogCard key={post.id || post.slug} post={post} />
        ))}
      </div>
      {visibleCount < posts.length && (
        <div className="mt-9 flex justify-center">
          <button
            type="button"
            onClick={() =>
              setVisibleCount((count) =>
                Math.min(count + pageSize, posts.length),
              )
            }
            className="rounded-full bg-gradient-to-r from-[#C08A3E] to-[#B16B09] px-7 py-3 font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A5208]"
          >
            Load more articles
          </button>
        </div>
      )}
    </>
  );
}
