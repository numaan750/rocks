import Main from "@/components/Main";
import { getHomeLocale } from "@/content/home-locales";
import {
  createHomeStructuredData,
  getHomeMetadata,
} from "@/lib/home-seo";

export const metadata = getHomeMetadata("us");

export default function HomePage() {
  const locale = getHomeLocale("us");
  const structuredData = createHomeStructuredData("us");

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
