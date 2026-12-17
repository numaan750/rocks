import Image from "next/image";

const stones = [
  { name: "Ruby Stone", image: "/home-images/Ruby-Stone.jpg" },
  { name: "Gemstone", image: "/home-images/Gemstone.jpg" },
  { name: "Aquarius", image: "/home-images/Aquarius.jpg" },
  { name: "Gemini", image: "/home-images/Gemini.jpg" },
  { name: "Libra", image: "/home-images/Libra.jpg" },
  { name: "Virgo", image: "/home-images/Virgo.jpg" },
];

export default function Stones() {
  return (
    <section id="discover" className="mycontainer mx-auto scroll-mt-28 py-10 text-center sm:py-14">
      <h2 className="mx-auto max-w-4xl text-3xl font-semibold leading-tight text-black sm:text-4xl lg:text-5xl">
        <span className="text-[#C08A3E]">Explore</span> Rare & Popular Stones
      </h2>

      <p className="mx-auto mt-4 max-w-3xl text-base text-black sm:text-lg lg:text-xl">
        Browse our extensive database from raw minerals to precious gemstones.
      </p>

      <div className="mt-10 overflow-hidden lg:mt-14">
        <div className="flex w-max animate-marquee">
          {[...stones, ...stones].map((stone, index) => (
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