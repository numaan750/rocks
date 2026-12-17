import Image from "next/image";

export default function Simple() {
  return (
    <section className="mycontainer mx-auto py-10 text-center sm:py-14">
      <h2 className="mx-auto max-w-4xl text-3xl font-semibold leading-tight text-black sm:text-4xl lg:text-5xl">
        Making Stone <span className="text-[#C08A3E]">Discovery</span> Simple
        for Everyone
      </h2>

      <p className="mx-auto mt-4 max-w-3xl text-base text-black sm:text-lg lg:text-xl">
        Instant, reliable answers for every stone you discover.
      </p>

      <div className="mt-10 flex flex-col items-center gap-8 text-left lg:mt-14 sm:flex-row lg:flex-row lg:justify-between lg:gap-8">
        <Image
          src="/home-images/Making-Stone-Discovery-Simple-for-Everyone.png"
          alt="Collection of gemstones, magnifying glass and notebook"
          width={800}
          height={600}
          className="aspect-[4/3] w-full rounded-[30px] object-cover sm:w-2/4 lg:w-1/2"
        />

        <p className="text-base leading-7 text-black sm:text-lg sm:leading-8 lg:w-[57.5%] lg:text-[21px] lg:leading-9">
          Whether you pick up an interesting rock on a hike, shop for
          gemstones, or explore crystal meanings, finding trustworthy
          information shouldn&apos;t take hours of searching. Rock Identifier
          brings camera-based rock recognition, quick authenticity checks,
          zodiac stone guides, and helpful AI answers together in one clean,
          easy-to-use app.
        </p>
      </div>
    </section>
  );
}