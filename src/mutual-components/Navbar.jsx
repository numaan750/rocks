"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  navigateToHomeSection,
  pendingHomeSectionKey,
  scrollToHomeSection,
} from "./sectionNavigation";
import {
  getHomeLocaleFromPath,
  getSiteChrome,
} from "@/content/site-chrome";

function AppleIcon({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.32.02-1.74-.8-3.25-.8-1.51 0-1.98.78-3.23.82-1.3.05-2.3-1.32-3.14-2.55-1.71-2.48-3.02-7.01-1.26-10.08a5.9 5.9 0 0 1 4.12-2.5c1.28-.02 2.5.87 3.29.87.79 0 2.27-1.08 3.82-.92.65.03 2.48.26 3.65 1.96-.09.06-2.18 1.27-2.16 3.79.03 3.01 2.64 4.01 2.67 4.02-.02.07-.42 1.44-1.46 2.92ZM14.96 3.98c.69-.84 1.82-1.48 2.77-1.53.12 1.1-.32 2.2-.98 3.02-.66.82-1.75 1.46-2.82 1.37-.14-1.08.39-2.23 1.03-2.86Z" />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const pathname = usePathname();
  const router = useRouter();
  const locale = getSiteChrome(getHomeLocaleFromPath(pathname));
  const homePath = locale.path;
  const navLinks = [
    { label: locale.navigation.home, sectionId: "home" },
    { label: locale.navigation.features, sectionId: "features" },
    { label: locale.navigation.about, href: "/about" },
    { label: locale.navigation.discover, sectionId: "discover" },
    { label: locale.navigation.blog, href: "/blog" },
    { label: locale.navigation.contact, sectionId: "contact" },
  ];

  useEffect(() => {
    document.documentElement.lang = locale.language;
    document.documentElement.dir = locale.direction ?? "ltr";
  }, [locale.direction, locale.language]);

  useEffect(() => {
    let previousScrollY = window.scrollY;

    function handleScroll() {
      const currentScrollY = window.scrollY;

      if (open || currentScrollY < 80) {
        setNavVisible(true);
      } else if (currentScrollY - previousScrollY > 5) {
        setNavVisible(false);
      } else if (previousScrollY - currentScrollY > 5) {
        setNavVisible(true);
      }

      previousScrollY = currentScrollY;
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [open]);

  useEffect(() => {
    if (pathname !== homePath) return;

    const sectionId = window.sessionStorage.getItem(pendingHomeSectionKey);
    if (!sectionId) return;

    let secondFrameId;
    const firstFrameId = window.requestAnimationFrame(() => {
      secondFrameId = window.requestAnimationFrame(() => {
        scrollToHomeSection(sectionId);
        window.sessionStorage.removeItem(pendingHomeSectionKey);
      });
    });

    return () => {
      window.cancelAnimationFrame(firstFrameId);
      if (secondFrameId !== undefined) {
        window.cancelAnimationFrame(secondFrameId);
      }
    };
  }, [homePath, pathname]);

  function closeMenu() {
    setOpen(false);
  }

  function handleSectionNavigation(sectionId) {
    closeMenu();
    navigateToHomeSection(sectionId, pathname, router, homePath);
  }

  function renderNavLink(link) {
    const className = open
      ? "flex min-h-11 items-center rounded-xl px-4 text-base text-[#1E1E1E] transition-colors hover:bg-[#C08A3E]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B16B09]"
      : "block whitespace-nowrap text-[#1E1E1E] transition-opacity hover:opacity-70";

    if (link.sectionId) {
      return (
        <button
          key={link.label}
          type="button"
          onClick={() => handleSectionNavigation(link.sectionId)}
          className={className}
        >
          {link.label}
        </button>
      );
    }

    return (
      <Link
        key={link.label}
        href={link.href}
        onClick={closeMenu}
        className={className}
      >
        {link.label}
      </Link>
    );
  }

  return (
    <header
      data-site-navbar
      lang={locale.language}
      dir={locale.direction ?? "ltr"}
      className={`fixed inset-x-0 top-0 z-50 pt-4 transition-transform duration-300 ease-in-out ${
        navVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <nav className="mycontainer relative mx-auto flex items-center justify-between rounded-full bg-gradient-to-b from-[#B16B09]/20 to-[#C08A3E]/20 px-3 py-3 shadow-sm backdrop-blur-xl sm:px-4">
        <div className="flex items-center gap-2 xl:flex-1">
          <button
            type="button"
            onClick={() => setOpen((isOpen) => !isOpen)}
            aria-label={
              open
                ? locale.navigation.closeMenu
                : locale.navigation.openMenu
            }
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#1E1E1E] transition-colors hover:bg-[#C08A3E]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B16B09] xl:hidden"
          >
            <span
              aria-hidden="true"
              className={
                open ? "text-4xl font-light leading-none" : "text-3xl leading-none"
              }
            >
              {open ? "×" : "☰"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSectionNavigation("home")}
            aria-label={locale.navigation.homeAria}
            className="flex cursor-pointer items-center gap-2 text-sm font-bold text-[#1E1E1E] min-[480px]:absolute min-[480px]:left-1/2 min-[480px]:-translate-x-1/2 xl:static xl:translate-x-0"
          >
            <Image
              src="/Rock-Identifier-logo.png"
              alt="Rock-Identifier"
              width={50}
              height={50}
              sizes="44px"
              className="h-11 w-11 shrink-0 scale-[1.2] object-contain"
            />
            <span className="hidden min-[390px]:inline sm:text-base">
              Rock Identifier
            </span>
          </button>
        </div>

        <ul className="hidden items-center gap-7 text-base font-semibold xl:flex">
          {navLinks.map((link) => (
            <li key={link.label}>{renderNavLink(link)}</li>
          ))}
        </ul>

        <div className="flex xl:flex-1 xl:justify-end">
          <a
            href="https://apps.apple.com/pk/app/rock-identifier-stonify/id6767109268"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={locale.navigation.appCtaAria}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-b from-[#B16B09] to-[#C08A3E] px-3 py-2 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-85 min-[400px]:px-5 sm:text-base"
          >
            <AppleIcon className="h-5 w-5" />
            <span>{locale.navigation.appCta}</span>
          </a>
        </div>

        {open && (
          <ul
            id="mobile-navigation"
            className="absolute left-0 top-full mt-2 flex w-full flex-col gap-1 overflow-hidden rounded-2xl border border-[#C08A3E]/25 bg-[#FFF9EC] p-2 font-semibold shadow-lg ring-1 ring-black/5 xl:hidden"
          >
            {navLinks.map((link) => (
              <li key={link.label}>{renderNavLink(link)}</li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
