export const pendingHomeSectionKey = "pending-home-section";

export function scrollToHomeSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (!section) return;

  const navbar = document.querySelector("[data-site-navbar]");
  const navbarHeight = navbar ? navbar.getBoundingClientRect().height : 0;
  const sectionTop = section.getBoundingClientRect().top + window.scrollY;

  window.scrollTo({
    top: Math.max(0, sectionTop - navbarHeight - 12),
    behavior: "smooth",
  });
}

export function navigateToHomeSection(sectionId, pathname, router, homePath = "/") {
  const normalizedPathname =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;
  const normalizedHomePath =
    homePath.length > 1 && homePath.endsWith("/")
      ? homePath.slice(0, -1)
      : homePath;

  if (normalizedPathname === normalizedHomePath) {
    scrollToHomeSection(sectionId);
    return;
  }

  window.sessionStorage.setItem(pendingHomeSectionKey, sectionId);
  router.push(homePath);
}
