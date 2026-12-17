import Image from "next/image";

export default function Simple({ copy }) {
  return (
    <section className="mycontainer mx-auto py-10 text-center sm:py-14">
      <h2 className="mx-auto max-w-4xl text-3xl font-semibold leading-tight text-black sm:text-4xl lg:text-5xl">
        {copy.titleLead}{" "}
        <span className="text-[#C08A3E]">{copy.titleHighlight}</span>
      </h2>

      <p className="mx-auto mt-4 max-w-3xl text-base text-black sm:text-lg lg:text-xl">
        {copy.subtitle}
      </p>

      <div className="mt-10 flex flex-col items-center gap-8 text-left lg:mt-14 sm:flex-row lg:flex-row lg:justify-between lg:gap-8">
        <Image
          src="/home-images/Making-Stone-Discovery-Simple-for-Everyone.png"
          alt={copy.imageAlt}
          width={800}
          height={600}
          sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 42vw"
          className="aspect-[4/3] w-full rounded-[30px] object-cover sm:w-2/4 lg:w-1/2"
        />

        <p className="text-base leading-7 text-black sm:text-lg sm:leading-8 lg:w-[57.5%] lg:text-[21px] lg:leading-9">
          {copy.description}
        </p>
      </div>
    </section>
  );
}
