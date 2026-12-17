import Main from "@/components/Main";
import {
  getHomeLocale,
  homeLocales,
} from "@/content/home-locales";
import {
  createHomeStructuredData,
  getHomeMetadata,
} from "@/lib/home-seo";
import { notFound, permanentRedirect } from "next/navigation";

export function generateStaticParams() {
  return Object.keys(homeLocales).map((locale) => ({ locale }));
}

export async function generateMetadata({ params }) {
  const { locale: localeKey } = await params;
  return getHomeMetadata(localeKey);
}

export default async function LocalizedHomePage({ params }) {
  const { locale: localeKey } = await params;
  const locale = getHomeLocale(localeKey);
  if (!locale) notFound();
  if (localeKey === "us") permanentRedirect("/");

  const structuredData = createHomeStructuredData(localeKey);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Main locale={locale} />
    </>
  );
}
