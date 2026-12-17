"use client";

import Image from "next/image";
import { scrollToHomeSection } from "../mutual-components/sectionNavigation";

function AppleIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24">
      <defs>
        <linearGradient id="appleGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#B16B09" />
          <stop offset="100%" stopColor="#C08A3E" />
        </linearGradient>
      </defs>
      <path
        fill="url(#appleGradient)"
        d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.32.02-1.74-.8-3.25-.8-1.51 0-1.98.78-3.23.82-1.3.05-2.3-1.32-3.14-2.55-1.71-2.48-3.02-7.01-1.26-10.08a5.9 5.9 0 0 1 4.12-2.5c1.28-.02 2.5.87 3.29.87.79 0 2.27-1.08 3.82-.92.65.03 2.48.26 3.65 1.96-.09.06-2.18 1.27-2.16 3.79.03 3.01 2.64 4.01 2.67 4.02-.02.07-.42 1.44-1.46 2.92ZM14.96 3.98c.69-.84 1.82-1.48 2.77-1.53.12 1.1-.32 2.2-.98 3.02-.66.82-1.75 1.46-2.82 1.37-.14-1.08.39-2.23 1.03-2.86Z"
      />
    </svg>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="mycontainer mx-auto flex min-h-[100svh] scroll-mt-28 flex-col items-center justify-center gap-8 pb-10 pt-28 sm:gap-10 min-[1025px]:flex-row min-[1025px]:gap-12 min-[1025px]:pt-32"
    >
      <div className="w-full min-[1025px]:w-1/2">
        <h1 className="max-w-2xl text-4xl font-semibold leading-tight text-black sm:text-5xl lg:text-6xl">
          <span className="text-[#C08A3E]">Discover</span> the World of Rocks
          with AI
        </h1>

        <p className="mt-6 max-w-xl text-base leading-7 text-gray-700 sm:text-lg sm:leading-8">
          Identify rocks and gemstones, explore their unique characteristics,
          and uncover fascinating details with the power of AI.
        </p>

        <div className="mt-7 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => scrollToHomeSection("discover")}
            className="rounded-full bg-gradient-to-b from-[#B16B09] to-[#C08A3E] px-6 py-3 font-semibold text-white transition-colors hover:bg-amber-50"
          >
            Exploring Features
          </button>
          <a
            href="https://apps.apple.com/pk/app/rock-identifier-stonify/id6767109268"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download Rock Identifier on the App Store"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 font-bold border border-[#C08A3E] bg-gradient-to-b from-[#B16B09] to-[#C08A3E] bg-clip-text text-transparent shadow-sm transition-opacity hover:opacity-85"
          >
            <AppleIcon />
            <span>Discover Our App</span>
          </a>
        </div>
      </div>

      <div className="w-full min-[1025px]:w-1/2">
        <Image
          src="/home-images/Discover-the-World-of-Rocks-with-AI.png"
          alt="A phone displaying a spoken-audio waveform"
          width={1000}
          height={800}
          priority
          className="h-auto w-full object-contain"
          sizes="(min-width: 1025px) 50vw, 95vw"
        />
      </div>
    </section>
  );
}
