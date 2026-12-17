import Image from "next/image";

const features = [
  {
    title: "AI Stone Identifier",
    text: "Scan or take a photo of any rock and get instant, detailed information about it. Perfect for hikers, collectors, and the curious.",
    image: "/home-images/AI-Stone-Identifier.png",
  },
  {
    title: "AI Chat",
    text: "Got a question? Ask about a stone's value, care, or meaning and get clear answers anytime, no googling through 10 tabs.",
    image: "/home-images/AI-Chat.png",
  },
  {
    title: "Stone Detector",
    text: "Check if a stone is genuine or a metal imitation in seconds. Perfect for jewelry buyers who want to avoid costly fakes.",
    image: "/home-images/Stone-Detector.png",
  },
  {
    title: "Zodiac Stones",
    text: "Find stones that match your zodiac sign and learn what each one is believed to bring. Perfect for gifts and astrology fans.",
    image: "/home-images/Zodiac-Stons.png",
  },
];

export default function Features() {
  return (
    <section id="features" className="mycontainer mx-auto py-10 text-center sm:py-14">
      <h2 className="mx-auto max-w-4xl text-3xl font-semibold leading-tight text-black sm:text-4xl lg:text-5xl">
        Everything You Need to <span className="text-[#C08A3E]">Explore</span>{" "}
        the World of Stones
      </h2>

      <p className="mx-auto mt-4 max-w-3xl text-base text-black sm:text-lg lg:text-xl">
        Powerful AI tools designed for collectors, crystal lovers, and curious
        explorers.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-14 xl:grid-cols-4">
        {features.map((item) => (
          <div
            key={item.title}
            className="flex flex-col rounded-[40px] border border-[#C08A3E] bg-white p-6 text-left lg:rounded-[45px]"
          >
            <Image
              src={item.image}
              alt={item.title}
              width={160}
              height={160}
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