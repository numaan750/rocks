import Link from "next/link";
import HomeSectionLink from "@/mutual-components/HomeSectionLink";

export default function ContentPage({
  eyebrow = "Rock Identifier",
  title,
  intro,
  updated,
  sections,
}) {
  return (
    <main className="flex-1">
      <div className="mycontainer mx-auto pb-16 pt-32 sm:pb-20 sm:pt-36">
        <header className="rounded-[30px] bg-gradient-to-br from-[#FFF3C4] via-white to-[#C08A3E]/15 px-6 py-10 sm:px-10 sm:py-14 lg:px-14">
          <Link
            href="/"
            className="text-sm font-semibold text-[#8A5208] transition-opacity hover:opacity-70"
          >
            &larr; Back to home
          </Link>
          <p className="mt-8 text-sm font-bold uppercase tracking-[0.16em] text-[#9A5C0B]">
            {eyebrow}
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-tight text-[#1E1E1E] sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#4A4033] sm:text-xl">
            {intro}
          </p>
          {updated && (
            <p className="mt-6 text-sm font-medium text-[#756B5E]">
              Last updated: {updated}
            </p>
          )}
        </header>

        <div className="mx-auto mt-8 max-w-full rounded-[28px] py-8 sm:py-10">
          {sections.map((section, index) => (
            <section
              key={section.title}
              className={index === 0 ? "" : "mt-9 border-t border-[#C08A3E]/15 pt-8"}
            >
              <h2 className="text-2xl font-bold leading-tight text-[#1E1E1E] sm:text-3xl">
                {section.title}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-4 text-base leading-7 text-[#39352F] sm:text-lg sm:leading-8"
                >
                  {paragraph}
                </p>
              ))}
              {section.items && (
                <ul className="mt-4 list-disc space-y-3 pl-6 text-base leading-7 text-[#39352F] sm:text-lg sm:leading-8">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <aside className="mx-auto mt-8 flex max-w-full flex-col items-start justify-between gap-5 rounded-[24px] bg-[#1E1E1E] px-6 py-7 text-white sm:flex-row sm:items-center sm:px-9">
          <div>
            <h2 className="text-xl font-bold sm:text-2xl">
              Have a question?
            </h2>
            <p className="mt-2 text-sm leading-6 text-white/75 sm:text-base">
              We&apos;re happy to help with questions about Rock Identifier.
            </p>
          </div>
          <HomeSectionLink
            sectionId="contact"
            homePath="/"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#C08A3E] to-[#B16B09] px-6 py-3 font-semibold text-white transition-opacity hover:opacity-85"
          >
            Contact us
          </HomeSectionLink>
        </aside>
      </div>
    </main>
  );
}
