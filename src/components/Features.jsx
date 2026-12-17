import Image from "next/image";

export default function Features({ section, items }) {
  return (
    <section id="features" className="mycontainer mx-auto py-10 text-center sm:py-14">
      <h2 className="mx-auto max-w-4xl text-3xl font-semibold leading-tight text-black sm:text-4xl lg:text-5xl">
        {section.titleLead}{" "}
        <span className="text-[#C08A3E]">
          {section.titleHighlight}
        </span>{" "}
        {section.titleTail}
      </h2>

      <p className="mx-auto mt-4 max-w-3xl text-base text-black sm:text-lg lg:text-xl">
        {section.subtitle}
      </p>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-14 xl:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex flex-col rounded-[40px] border border-[#C08A3E] bg-white p-6 text-left lg:rounded-[45px]"
          >
            <Image
              src={item.image}
              alt={item.title}
              width={160}
              height={160}
              sizes="160px"
              className="h-32 w-32 object-contain sm:h-40 sm:w-40"
            />
            <h3 className="mt-5 text-xl font-semibold text-black lg:text-[22px]">
              {item.title}
            </h3>
            <p className="mt-3 text-base leading-6 text-black lg:leading-7">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
