import ContentPage from "@/components/ContentPage";

export const metadata = {
  title: "Terms and Conditions | Rock Identifier",
  description:
    "Read the terms that apply when you use the Rock Identifier website and its contact form.",
};

const sections = [
  {
    title: "1. Agreement and scope",
    paragraphs: [
      "These Terms and Conditions apply to your use of the Rock Identifier website, including its informational content, links, and contact form. By accessing or using the website, you agree to these terms. If you do not agree, please stop using the website.",
      "The website provides information about the Rock Identifier app. Downloading or using the mobile app may also be subject to separate terms from the app publisher and the relevant app store.",
    ],
  },
  {
    title: "2. Informational content, not professional advice",
    paragraphs: [
      "Rock and mineral information, identification suggestions, and descriptions on this website or in the app are provided for general educational and informational purposes. A photo-based or AI-assisted identification may be incomplete or incorrect and is not a laboratory analysis, professional geological assessment, gemstone appraisal, or guarantee of value or authenticity.",
      "Do not rely on an identification to make health, safety, financial, or other high-stakes decisions. Some minerals, locations, or collecting activities can present hazards. Use qualified professionals and authoritative safety guidance where appropriate.",
    ],
  },
  {
    title: "3. Acceptable use",
    paragraphs: [
      "Use the website lawfully and respectfully. You must not:",
    ],
    items: [
      "Use the contact form to send unlawful, misleading, threatening, abusive, or unsolicited bulk messages.",
      "Attempt to bypass the CAPTCHA, disrupt the website, probe or access systems without permission, or interfere with other visitors.",
      "Submit content that infringes another person's rights or that you do not have permission to share.",
      "Copy, scrape, republish, or commercially exploit website materials in a way that violates applicable law or third-party rights.",
    ],
  },
  {
    title: "4. Contact form submissions",
    paragraphs: [
      "You are responsible for making sure the contact details you provide are accurate and that you are entitled to share the information in your message. The contact form is for ordinary enquiries; do not use it to submit passwords, payment details, confidential records, or sensitive personal information.",
      "We may decline, filter, or remove abusive or suspicious submissions. Sending a message does not create a professional, advisory, employment, or other contractual relationship.",
    ],
  },
  {
    title: "5. Intellectual property",
    paragraphs: [
      "Unless otherwise noted, the website's design, text, graphics, and branding are owned by or used with permission by the Rock Identifier project team and are protected by applicable intellectual-property laws. These terms do not transfer ownership to you.",
      "You may view and use the website for personal, non-commercial purposes. You may not reproduce or redistribute substantial parts of the site without prior permission, except where applicable law permits.",
    ],
  },
  {
    title: "6. Third-party services and links",
    paragraphs: [
      "The website may link to the Apple App Store, email services, or other third-party websites. Those services are operated independently and have their own terms, privacy notices, availability, and support. We are not responsible for third-party content or practices.",
    ],
  },
  {
    title: "7. Availability and changes",
    paragraphs: [
      "We aim to keep the website useful and available, but do not guarantee uninterrupted, error-free, or permanently available access. Features and information may be corrected, updated, suspended, or removed without notice where reasonably necessary.",
    ],
  },
  {
    title: "8. Disclaimers and liability",
    paragraphs: [
      "To the extent permitted by applicable law, the website is provided on an “as is” and “as available” basis, without warranties that the content will always be accurate, complete, or suitable for a particular purpose. Nothing in these terms excludes a warranty or consumer right that cannot legally be excluded.",
      "To the extent permitted by law, the Rock Identifier project team is not liable for indirect or consequential loss arising from use of the website or reliance on an identification suggestion. These terms do not limit liability where applicable law does not allow that limitation.",
    ],
  },
  {
    title: "9. Privacy, governing law, and updates",
    paragraphs: [
      "Use of personal information submitted through the website is described in our Privacy Policy. These terms are governed by the laws applicable in Pakistan, without limiting any mandatory consumer protections that apply to you. Any dispute will be handled by a court or other body with proper jurisdiction under applicable law.",
      "We may update these terms as the website changes. Continued use after an update means the updated terms apply to future use. The last-updated date shown above identifies the current version.",
    ],
  },
  {
    title: "10. Contact",
    paragraphs: [
      "Questions about these terms can be sent to akash@devsrank.com or by using the Contact Us form on the website.",
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <ContentPage
      title="Terms and Conditions"
      intro="Please read these terms before using the Rock Identifier website. They explain the basic rules, limits, and responsibilities that apply to visitors."
      updated="December 17, 2026"
      sections={sections}
    />
  );
}
