"use client";

import { usePathname, useRouter } from "next/navigation";
import { navigateToHomeSection } from "./sectionNavigation";

export default function HomeSectionLink({
  sectionId,
  homePath = "/",
  className,
  children,
  ...buttonProps
}) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => navigateToHomeSection(sectionId, pathname, router, homePath)}
      className={className}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
