import { appStoreUrl } from "@/content/home";
import {
  getHomeLocale,
  localeAlternates,
} from "@/content/home-locales";
import { getSiteUrl } from "@/lib/site";

const localeCountries = {
  us: { code: "US", name: "United States" },
  uk: { code: "GB", name: "United Kingdom" },
  de: { code: "DE", name: "Germany" },
  fr: { code: "FR", name: "France" },
  ru: { code: "RU", name: "Russia" },
  cn: { code: "CN", name: "China" },
  br: { code: "BR", name: "Brazil" },
  jp: { code: "JP", name: "Japan" },
  mx: { code: "MX", name: "Mexico" },
  vn: { code: "VN", name: "Vietnam" },
  it: { code: "IT", name: "Italy" },
  sa: { code: "SA", name: "Saudi Arabia" },
};

function getAlternateUrls(siteUrl) {
  const languages = Object.fromEntries(
    localeAlternates.map(({ path, language }) => [
      language,
      new URL(path, siteUrl).toString(),
    ]),
  );
  languages["x-default"] = new URL("/", siteUrl).toString();
  return languages;
}

export function getHomeMetadata(localeKey) {
  const locale = getHomeLocale(localeKey);
  if (!locale) return {};

  const siteUrl = getSiteUrl();
  const pageUrl = new URL(locale.path, siteUrl).toString();

  return {
    title: locale.metadata.title,
    description: locale.metadata.description,
    alternates: {
      canonical: pageUrl,
      languages: getAlternateUrls(siteUrl),
    },
    openGraph: {
      type: "website",
      locale: locale.openGraphLocale,
      url: pageUrl,
      siteName: "Rock Identifier",
      title: locale.metadata.title,
      description: locale.metadata.description,
    },
    twitter: {
      card: "summary_large_image",
      title: locale.metadata.title,
      description: locale.metadata.description,
    },
  };
}

export function createHomeStructuredData(localeKey) {
  const locale = getHomeLocale(localeKey);
  const country = localeCountries[localeKey];
  if (!locale || !country) return null;

  const pageUrl = new URL(locale.path, getSiteUrl()).toString();
  const audience = {
    "@type": "PeopleAudience",
    geographicArea: {
      "@type": "Country",
      name: country.name,
      identifier: country.code,
    },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: locale.metadata.title,
        description: locale.metadata.description,
        inLanguage: locale.language,
        audience,
        mainEntity: { "@id": `${pageUrl}#software-application` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${pageUrl}#software-application`,
        name: "Rock Identifier",
        alternateName: locale.schemaAlternateName,
        description: locale.hero.intro,
        inLanguage: locale.language,
        audience,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "iOS",
        url: pageUrl,
        downloadUrl: appStoreUrl,
        image: new URL(
          "/home-images/Discover-the-World-of-Rocks-with-AI.png",
          getSiteUrl(),
        ).toString(),
        featureList: locale.features.map(({ title }) => title),
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        inLanguage: locale.language,
        mainEntity: locale.faqs.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: {
            "@type": "Answer",
            text: answer,
          },
        })),
      },
      {
        "@type": "HowTo",
        "@id": `${pageUrl}#how-it-works`,
        inLanguage: locale.language,
        name: locale.stepsSection.titleHighlight
          ? `${locale.stepsSection.titleLead} ${locale.stepsSection.titleHighlight} ${locale.stepsSection.titleTail}`.trim()
          : locale.stepsSection.titleLead,
        description: locale.stepsSection.subtitle,
        step: locale.steps.map(({ title, text }, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name: title,
          text,
        })),
      },
    ],
  };
}
