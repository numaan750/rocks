import Image from "next/image";

const audiences = [
  {
    title: "Collectors",
    text: "Catalog your mineral finds, track rare pieces, and organize your personal stone vault with ease.",
    image: "/home-images/Collectors.png",
  },
  {
    title: "Jewelry Buyers",
    text: "Check stones before you buy, spot metal imitations early, and shop with clearer confidence.",
    image: "/home-images/Jewelry-Buyers.png",
  },
  {
    title: "Hikers & Travelers",
    text: "Scan interesting rocks along trails and trips to learn what you found right in the moment.",
    image: "/home-images/Hikers-Travelers.png",
  },
  {
    title: "Curious Minds",
    text: "Turn everyday curiosity into quick geology lessons, crystal meanings, and clear answers.",
    image: "/home-images/Curious-Minds.png",
  },
];

export default function Audience({ section, items }) {
  return (
    <section className="mycontainer mx-auto py-10 text-center sm:py-14">
      <h2 className="mx-auto max-w-4xl text-3xl font-semibold leading-tight text-black sm:text-4xl lg:text-5xl">
        {section.titleLead}{" "}
        <span className="text-[#C08A3E]">
          {section.titleHighlight}
        </span>
      </h2>

      <p className="mx-auto mt-4 max-w-3xl text-base text-black sm:text-lg lg:text-xl">
        {section.subtitle}
      </p>

      <div className="mt-10 grid grid-cols-1 gap-6 text-left sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:items-start">
        {items.map((item, index) => (
          <a
            key={item.title}
            href="https://apps.apple.com/pk/app/rock-identifier-stonify/id6767109268"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={section.openAppAria.replace(
              "{audience}",
              item.title,
            )}
            className={`block rounded-[22px] border border-[#C08A3E] p-4 lg:rounded-[22px] ${
              index % 2 === 1 ? "lg:mt-[60px]" : ""
            }`}
          >
            <Image
              src={item.image}
              alt={item.title}
              width={468}
              height={468}
              sizes="(max-width: 639px) 82vw, (max-width: 1023px) 41vw, 21vw"
              className="aspect-square w-full rounded-[22px] object-cover"
            />
            <h3 className="mt-5 text-xl font-semibold text-black lg:text-[22px]">
              {item.title}
            </h3>
            <p className="mt-3 text-base leading-6 text-black">{item.text}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
