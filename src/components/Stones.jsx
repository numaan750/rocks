import Image from "next/image";

export default function Stones({ section, items }) {
  return (
    <section id="discover" className="mycontainer mx-auto scroll-mt-28 py-10 text-center sm:py-14">
      <h2 className="mx-auto max-w-4xl text-3xl font-semibold leading-tight text-black sm:text-4xl lg:text-5xl">
        <span className="text-[#C08A3E]">{section.titleLead}</span>{" "}
        {section.titleTail}
      </h2>

      <p className="mx-auto mt-4 max-w-3xl text-base text-black sm:text-lg lg:text-xl">
        {section.subtitle}
      </p>

      <div className="mt-10 overflow-hidden lg:mt-14">
        <div className="flex w-max animate-marquee">
          {[...items, ...items].map((stone, index) => (
            <div
              key={`${stone.name}-${index}`}
              className="relative mr-4 aspect-square w-40 shrink-0 overflow-hidden rounded-[16px] sm:w-[190px]"
            >
              <Image
                src={stone.image}
                alt={stone.name}
                fill
                sizes="190px"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 flex h-[53px] items-center justify-center bg-[#ECD4AC33] backdrop-blur-md">
                <span className="text-lg font-semibold text-white">
                  {stone.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}