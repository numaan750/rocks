"use client";

import { useState } from "react";
import { LuChevronDown } from "react-icons/lu";

const faqs = [
  {
    question: "How accurate is the AI Rock Identifier?",
    answer:
      "The AI compares your photo against a large database of rocks and minerals and gives you the closest matches. Clear, well-lit photos give the best results, and you can always scan again from a different angle.",
  },
  {
    question: "How does the Stone Detector verify if a stone is real?",
    answer:
      "The Stone Detector checks your stone for the signs that separate natural stones from metal imitations, so you can spot suspicious pieces before you buy.",
  },
  {
    question: "Can I save the rocks I scan?",
    answer:
      "Yes. Every scan can be saved to your personal stone vault, so you can come back to your finds and organize them anytime.",
  },
  {
    question: "What is included in Rock Identifier Pro?",
    answer:
      "Pro unlocks the full set of tools in the app, including unlimited scans, the Stone Detector, AI Chat, and zodiac stone guides.",
  },
];

export default function Faqs() {
  const [openIndex, setOpenIndex] = useState(null);

  function toggle(index) {
    setOpenIndex(openIndex === index ? null : index);
  }

  return (
    <section className="mycontainer mx-auto py-10 text-center sm:py-14">
      <h2 className="mx-auto max-w-4xl text-3xl font-semibold leading-tight text-black sm:text-4xl lg:text-5xl">
        Frequently Asked Questions
      </h2>

      <p className="mx-auto mt-4 max-w-3xl text-base text-black sm:text-lg lg:text-xl">
        Quick answers to common questions about scanning, stone checks, and Pro.
      </p>

      <div className="mt-8 flex flex-col gap-4 text-left lg:mt-12 sm:mx-auto sm:max-w-[1000px]">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div key={faq.question} className="rounded-[40px] bg-white">
              <button
                type="button"
                onClick={() => toggle(index)}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left lg:px-8 lg:py-5"
              >
                <span className="flex gap-2 text-base font-semibold text-black">
                  <span>{index + 1}.</span>
                  <span>{faq.question}</span>
                </span>
                <LuChevronDown
                  className={`h-6 w-6 shrink-0 text-black transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`grid transition-all duration-300 ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="pb-6 pl-13 pr-6 text-base leading-7 text-gray-700 lg:pl-15 lg:pr-8 lg:text-lg">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
