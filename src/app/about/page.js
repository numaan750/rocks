import ContentPage from "@/components/ContentPage";

export const metadata = {
  title: "About Rock Identifier",
  description:
    "Learn about Rock Identifier, a practical way to explore rocks, gemstones, and minerals.",
};

const sections = [
  {
    title: "Curiosity starts with a closer look",
    paragraphs: [
      "Rock Identifier is a rock and gemstone discovery project for people who want to learn more about the stones they find, collect, or encounter while travelling. The idea is simple: make it easier to turn a photo and a question into a useful starting point for exploration.",
      "Whether you are new to geology or already keep a collection, the experience is designed to make learning approachable and help you decide what to investigate next.",
    ],
  },
  {
    title: "Tools for exploring stones",
    paragraphs: [
      "The companion app brings together tools intended to support everyday discovery, including photo-based rock identification, AI chat for stone-related questions, authenticity checks, and zodiac stone guides. The website introduces these features and provides a way to contact the team.",
      "Results are suggestions, not a substitute for expert examination. Photos, lighting, and the stone itself can affect identification, so compare results with trusted references and consult a qualified specialist when accuracy matters.",
    ],
  },
  {
    title: "Who it is for",
    paragraphs: [
      "Rock Identifier is made for curious minds: collectors cataloguing finds, hikers noticing an unusual stone, jewelry buyers learning what questions to ask, and anyone who enjoys discovering how minerals form and differ.",
    ],
  },
  {
    title: "Get in touch",
    paragraphs: [
      "Questions or feedback are welcome. Use the contact form on this website or email akash@devsrank.com. For the mobile app, availability and download details are provided through the linked Apple App Store listing.",
    ],
  },
];

export default function AboutPage() {
  return (
    <ContentPage
      eyebrow="Our story"
      title="About Rock Identifier"
      intro="A welcoming place to start exploring the rocks and gemstones around you."
      sections={sections}
    />
  );
}
