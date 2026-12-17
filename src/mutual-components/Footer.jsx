"use client";

import Image from "next/image";
import Link from "next/link";
import HomeSectionLink from "./HomeSectionLink";
import { usePathname } from "next/navigation";
import {
  getHomeLocaleFromPath,
  getSiteChrome,
} from "@/content/site-chrome";

function AppleIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.32.02-1.74-.8-3.25-.8-1.51 0-1.98.78-3.23.82-1.3.05-2.3-1.32-3.14-2.55-1.71-2.48-3.02-7.01-1.26-10.08a5.9 5.9 0 0 1 4.12-2.5c1.28-.02 2.5.87 3.29.87.79 0 2.27-1.08 3.82-.92.65.03 2.48.26 3.65 1.96-.09.06-2.18 1.27-2.16 3.79.03 3.01 2.64 4.01 2.67 4.02-.02.07-.42 1.44-1.46 2.92ZM14.96 3.98c.69-.84 1.82-1.48 2.77-1.53.12 1.1-.32 2.2-.98 3.02-.66.82-1.75 1.46-2.82 1.37-.14-1.08.39-2.23 1.03-2.86Z" />
    </svg>
  );
}

export default function Footer() {
  const pathname = usePathname();
  const locale = getSiteChrome(getHomeLocaleFromPath(pathname));
  const homePath = locale.path;
  const footerLinks = [
    { label: locale.footer.privacy, href: "/privacy-policy" },
    { label: locale.footer.terms, href: "/terms-and-conditions" },
    { label: locale.footer.about, href: "/about" },
    { label: locale.footer.blog, href: "/blog" },
    { label: locale.footer.contact, sectionId: "contact" },
  ];

  return (
    <footer lang={locale.language} dir={locale.direction ?? "ltr"}>
      <div className="relative z-10 -mb-20 md:-mb-28">
        <div className="mycontainer relative mx-auto">
          <div className="flex flex-col items-center rounded-[40px] bg-[#D5A25A] px-6 py-10 text-center md:rounded-[64px] md:py-14">
            <h2 className="text-3xl font-extrabold text-[#1E1E1E] sm:text-4xl lg:text-5xl">
              {locale.footer.title}
            </h2>
            <p className="mt-4 max-w-3xl text-base text-[#333333] sm:text-lg lg:text-xl">
              {locale.footer.description}
            </p>
            <a
            href="https://apps.apple.com/pk/app/rock-identifier-stonify/id6767109268"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={locale.footer.appCtaAria}
            className="inline-flex mt-4 items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-b from-[#B16B09] to-[#C08A3E] px-3 py-2 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-85 min-[400px]:px-5 sm:text-base"
          >
            <AppleIcon className="h-5 w-5" />
            <span>{locale.footer.appCta}</span>
          </a>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-b from-[#B16B09]/20 to-[#C08A3E]/20 pt-20 md:pt-28">
        <div className="mx-auto flex w-[min(100%-2rem,1200px)] flex-col items-center pb-10 pt-12 text-center">
          <HomeSectionLink
            sectionId="home"
            homePath={homePath}
            aria-label="Rock Identifier home"
            className="cursor-pointer rounded-full transition-opacity hover:opacity-75"
          >
            <Image
              src="/Rock-Identifier-logo.png"
              alt=""
              width={70}
              height={70}
              sizes="70px"
              className="h-[70px] w-[70px]"
            />
          </HomeSectionLink>
          <h3 className="mt-4 text-xl font-extrabold sm:text-2xl">
            <HomeSectionLink
              sectionId="home"
              homePath={homePath}
              className="cursor-pointer transition-opacity hover:opacity-70"
            >
              Rock Identifier
            </HomeSectionLink>
          </h3>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-base font-bold sm:gap-x-12 sm:text-lg">
            {footerLinks.map((link) => (
              <li key={link.label}>
                {link.sectionId ? (
                  <HomeSectionLink
                    sectionId={link.sectionId}
                    homePath={homePath}
                    className="cursor-pointer transition-opacity hover:opacity-70"
                  >
                    {link.label}
                  </HomeSectionLink>
                ) : (
                  <Link
                    href={link.href}
                    className="transition-opacity hover:opacity-70"
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <p className="mt-8 max-w-sm text-sm sm:text-base">
            © 2026 Rock Identifier. {locale.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
