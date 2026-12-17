"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

function ContactPlaceholder() {
  return (
    <section
      aria-hidden="true"
      className="mycontainer mx-auto py-10 sm:py-14"
    >
      <div className="grid min-h-[640px] grid-cols-1 gap-10 xl:grid-cols-2 xl:items-center xl:gap-16">
        <div className="animate-pulse">
          <div className="h-12 w-56 max-w-full rounded-2xl bg-[#C08A3E]/15" />
          <div className="mt-5 h-5 w-full max-w-md rounded bg-[#C08A3E]/10" />
          <div className="mt-3 h-5 w-4/5 max-w-sm rounded bg-[#C08A3E]/10" />
          <div className="mt-10 space-y-6">
            <div className="h-7 w-64 max-w-full rounded bg-[#C08A3E]/10" />
            <div className="h-7 w-80 max-w-full rounded bg-[#C08A3E]/10" />
            <div className="h-7 w-56 max-w-full rounded bg-[#C08A3E]/10" />
          </div>
        </div>
        <div className="min-h-[560px] animate-pulse rounded-[22px] bg-white shadow-[0px_4px_20px_rgba(0,0,0,0.05)]" />
      </div>
    </section>
  );
}

const DynamicContact = dynamic(() => import("./Contact"), {
  loading: ContactPlaceholder,
});

export default function LazyContact({ copy }) {
  const boundaryRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const boundary = boundaryRef.current;
    if (!boundary || shouldLoad) return undefined;

    if (!("IntersectionObserver" in window)) {
      const timeoutId = window.setTimeout(() => setShouldLoad(true), 0);
      return () => window.clearTimeout(timeoutId);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShouldLoad(true);
        observer.disconnect();
      },
      { rootMargin: "600px 0px" },
    );

    observer.observe(boundary);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div id="contact" ref={boundaryRef} className="scroll-mt-28">
      {shouldLoad ? (
        <DynamicContact sectionId={null} copy={copy} />
      ) : (
        <ContactPlaceholder />
      )}
    </div>
  );
}
