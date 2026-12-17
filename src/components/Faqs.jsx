"use client";

import { useState } from "react";
import { LuChevronDown } from "react-icons/lu";

export default function Faqs({ section, items }) {
  const [openIndex, setOpenIndex] = useState(0);

  function toggle(index) {
    setOpenIndex(openIndex === index ? null : index);
  }

  return (
    <section className="mycontainer mx-auto py-10 text-center sm:py-14">
      <h2 className="mx-auto max-w-4xl text-3xl font-semibold leading-tight text-black sm:text-4xl lg:text-5xl">
        {section.title}
      </h2>

      <p className="mx-auto mt-4 max-w-3xl text-base text-black sm:text-lg lg:text-xl">
        {section.subtitle}
      </p>

      <div className="mt-8 flex flex-col gap-4 text-left lg:mt-12 sm:mx-auto sm:max-w-[1000px]">
        {items.map((faq, index) => {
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
