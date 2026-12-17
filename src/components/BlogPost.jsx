"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaApple } from "react-icons/fa";
import { LuArrowRight, LuChevronDown } from "react-icons/lu";
import BlogCard from "./BlogCard";

function addScrollableTableWrappers(html) {
  return html.replace(
    /<table\b[^>]*>[\s\S]*?<\/table>/gi,
    (table) => `<div class="blog-table-scroll">${table}</div>`,
  );
}

export default function BlogPost({ post, relatedPosts }) {
  const [activeHeading, setActiveHeading] = useState(
    post.sections[0]?.id ?? "",
  );
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const bodyHtml = addScrollableTableWrappers(post.bodyHtml);

  useEffect(() => {
    const headings = post.sections
      .map((section) => document.getElementById(section.id))
      .filter(Boolean);

    if (!headings.length) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      () => {
        const passedHeadings = headings.filter(
          (heading) => heading.getBoundingClientRect().top <= 180,
        );
        const currentHeading = passedHeadings[passedHeadings.length - 1];
        setActiveHeading(currentHeading?.id ?? headings[0].id);
      },
      { rootMargin: "-100px 0px -70% 0px", threshold: 0 },
    );

    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [post.sections]);

  function scrollToHeading(event, sectionId) {
    event.preventDefault();
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <main className="w-full flex-1 overflow-x-clip pb-16 pt-28 md:pt-32">
      <div className="mycontainer min-w-0">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 break-words text-sm text-[#756B5E]"
        >
          <Link href="/" className="transition-colors hover:text-[#8A5208]">
            Home
          </Link>
          <span className="px-2" aria-hidden="true">
            /
          </span>
          <Link
            href="/blog"
            className="transition-colors hover:text-[#8A5208]"
          >
            Blog
          </Link>
          <span className="px-2" aria-hidden="true">
            /
          </span>
          <span className="text-[#1E1E1E]">{post.title}</span>
        </nav>

        <div className="grid min-w-0 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px] xl:gap-12">
          <article className="min-w-0">
            <header>
              <p className="text-xs font-bold tracking-[0.16em] text-[#8A5208]">
                {post.category}
              </p>
              {(post.date || post.author) && (
                <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs uppercase tracking-wider text-[#756B5E]">
                  {post.date && (
                    <>
                      <span>
                        Published{" "}
                        <time dateTime={post.dateTime || undefined}>
                          {post.date}
                        </time>
                      </span>
                      {post.author && (
                        <span aria-hidden="true">&middot;</span>
                      )}
                    </>
                  )}
                  {post.author && <span>By {post.author}</span>}
                  <span aria-hidden="true">&middot;</span>
                  <span>{post.readTime}</span>
                </p>
              )}
              <h1 className="mt-3 break-words text-3xl font-extrabold leading-tight text-[#1E1E1E] md:text-4xl">
                {post.title}
              </h1>
              {post.excerpt && (
                <p className="mt-4 text-base leading-relaxed text-[#4A4033] md:text-lg">
                  {post.excerpt}
                </p>
              )}
              {post.image && (
                <div className="mt-6 overflow-hidden rounded-[24px] border border-[#C08A3E]/20 bg-white">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    width={post.imageWidth}
                    height={post.imageHeight}
                    preload
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 90vw, 65vw"
                    className="block h-auto max-h-[560px] w-full object-cover"
                  />
                </div>
              )}
              <section className="mt-6 rounded-[24px] border border-[#C08A3E]/30 bg-white p-5 shadow-sm md:p-6">
                <p className="text-sm font-bold tracking-[0.16em] text-[#8A5208]">
                  EXPLORE WITH ROCK IDENTIFIER
                </p>
                <p className="mt-3 leading-relaxed text-[#4A4033]">
                  Curious about a stone you found? Explore rock and gemstone
                  identification with the Rock Identifier app.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href="https://apps.apple.com/pk/app/rock-identifier-stonify/id6767109268"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C08A3E] to-[#B16B09] px-5 py-3 font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    <FaApple aria-hidden="true" className="text-lg" />
                    Get the app
                  </a>
                  <Link
                    href="/blog"
                    className="inline-flex items-center justify-center rounded-full border border-[#C08A3E] px-5 py-3 font-semibold text-[#8A5208] transition-colors hover:bg-[#FFF3C4]"
                  >
                    All articles
                  </Link>
                </div>
              </section>
            </header>

            {post.bodyHtml ? (
              <div
                className="blog-content mt-8 min-w-0"
                dangerouslySetInnerHTML={{ __html: bodyHtml }}
              />
            ) : (
              <p className="mt-8 rounded-xl border border-[#C08A3E]/30 bg-white p-5 text-[#4A4033]">
                The full article is not available right now.
              </p>
            )}

            {post.faqs.length > 0 && (
              <section
                aria-label="Frequently asked questions"
                className="mt-12 border-t border-[#C08A3E]/30 pt-8"
              >
                <h2 className="text-2xl font-extrabold text-[#1E1E1E] md:text-3xl">
                  Frequently asked questions
                </h2>
                <div className="mt-5 space-y-3">
                  {post.faqs.map((faq, index) => (
                    <div
                      key={`${faq.question}-${index}`}
                      className="rounded-2xl border border-[#C08A3E]/25 bg-white"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setOpenFaqIndex((current) =>
                            current === index ? null : index,
                          )
                        }
                        aria-expanded={openFaqIndex === index}
                        aria-controls={`blog-faq-answer-${post.slug}-${index}`}
                        className="flex w-full items-start justify-between gap-4 p-4 text-left font-semibold text-[#1E1E1E] sm:p-5"
                      >
                        <span className="min-w-0 flex-1 break-words">
                          {faq.question}
                        </span>
                        <LuChevronDown
                          aria-hidden="true"
                          className={`mt-1 shrink-0 transition-transform duration-300 ${
                            openFaqIndex === index ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <div
                        id={`blog-faq-answer-${post.slug}-${index}`}
                        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                          openFaqIndex === index
                            ? "grid-rows-[1fr]"
                            : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="break-words px-4 pb-4 text-sm leading-relaxed text-[#4A4033] sm:px-5 sm:text-base">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </article>

          <aside className="min-w-0 space-y-5 lg:sticky lg:top-28">
            <nav
              aria-label="On this article"
              className="rounded-[24px] border border-[#C08A3E]/25 bg-white p-5 shadow-sm"
            >
              <h2 className="text-base font-bold text-[#1E1E1E]">
                On this article
              </h2>
              {post.sections.length ? (
                <ol className="mt-4 space-y-1.5">
                  {post.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        onClick={(event) => scrollToHeading(event, section.id)}
                        aria-current={
                          activeHeading === section.id ? "location" : undefined
                        }
                        className={`block rounded-xl px-3 py-2 text-sm leading-snug transition-colors ${
                          activeHeading === section.id
                            ? "bg-[#FFF3C4] font-semibold text-[#8A5208]"
                            : "text-[#4A4033] hover:bg-[#FFF9EC] hover:text-[#8A5208]"
                        }`}
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-3 text-sm text-[#756B5E]">
                  This article has no section headings.
                </p>
              )}
            </nav>

            <section className="rounded-[24px] border border-[#C08A3E]/25 bg-white p-5 shadow-sm">
              <h2 className="text-base font-bold text-[#1E1E1E]">
                Related articles
              </h2>
              {relatedPosts.length ? (
                <ul className="mt-3 divide-y divide-[#C08A3E]/15">
                  {relatedPosts.map((relatedPost) => (
                    <li
                      key={relatedPost.slug}
                      className="py-3 first:pt-0 last:pb-0"
                    >
                      <Link
                        href={`/blog/${encodeURIComponent(relatedPost.slug)}`}
                        className="break-words text-sm font-medium leading-snug text-[#4A4033] hover:text-[#8A5208]"
                      >
                        {relatedPost.title}
                      </Link>
                      <p className="mt-1 text-xs text-[#756B5E]">
                        {relatedPost.readTime}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-[#4A4033]">
                  More articles are on the way.
                </p>
              )}
            </section>
          </aside>
        </div>

        <section className="mt-12 border-t border-[#C08A3E]/30 pt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-[#8A5208]">
                KEEP EXPLORING
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#1E1E1E]">
                More articles
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#8A5208] hover:text-[#B16B09]"
            >
              All articles
              <LuArrowRight aria-hidden="true" />
            </Link>
          </div>
          {relatedPosts.length ? (
            <div className="mt-6 grid min-w-0 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {relatedPosts.slice(0, 3).map((item) => (
                <BlogCard key={item.slug} post={item} />
              ))}
            </div>
          ) : (
            <p className="mt-5 rounded-2xl border border-[#C08A3E]/25 bg-white p-6 text-center text-[#4A4033]">
              More articles are coming soon.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
