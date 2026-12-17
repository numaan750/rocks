import Image from "next/image";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";

export default function BlogCard({ post }) {
  return (
    <article className="h-full overflow-hidden rounded-[26px] border border-[#C08A3E]/25 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#C08A3E] hover:shadow-lg">
      <Link
        href={`/blog/${encodeURIComponent(post.slug)}`}
        className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B16B09]"
      >
        <div className="p-3 sm:p-4">
          {post.image ? (
            <Image
              src={post.image}
              alt={post.imageAlt}
              width={post.imageWidth}
              height={post.imageHeight}
              unoptimized
              sizes="(max-width: 640px) 90vw, (max-width: 1280px) 45vw, 30vw"
              className="aspect-[16/9] w-full rounded-[18px] object-cover"
            />
          ) : (
            <div
              role="img"
              aria-label={post.imageAlt}
              className="flex aspect-[16/10] items-center justify-center rounded-[18px] bg-gradient-to-br from-[#FFF3C4] to-[#C08A3E]/30"
            >
              <span className="px-6 text-center text-xl font-extrabold text-[#8A5208]">
                Rock Identifier
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col px-5 pb-5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#756B5E]">
            {post.date && (
              <>
                <time dateTime={post.dateTime || undefined}>{post.date}</time>
                <span aria-hidden="true">&middot;</span>
              </>
            )}
            <span>{post.readTime}</span>
          </div>
          <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-[#9A5C0B]">
            {post.category}
          </p>
          <h2 className="mt-2 text-xl font-bold leading-snug text-[#1E1E1E] transition-colors group-hover:text-[#8A5208]">
            {post.title}
          </h2>
          {post.excerpt && (
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#4A4033]">
              {post.excerpt}
            </p>
          )}
          <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-[#8A5208]">
            Read article
            <LuArrowRight aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
