import Hero from "./Hero";
import Features from "./Features";
import Steps from "./Steps";
import Audience from "./Audience";
import Stones from "./Stones";
import Simple from "./Simple";
import Faqs from "./Faqs";
import LazyContact from "./LazyContact";

export default function Main({ locale }) {
  return (
    <main className="w-full flex-1 overflow-x-clip">
      <div lang={locale.language} dir={locale.direction ?? "ltr"}>
        <Hero copy={locale.hero} />
        <Simple copy={locale.simple} />
        <Features
          section={locale.featuresSection}
          items={locale.features}
        />
        <Steps section={locale.stepsSection} items={locale.steps} />
        <Audience
          section={locale.audienceSection}
          items={locale.audiences}
        />
        <Stones section={locale.stonesSection} items={locale.stones} />
        <Faqs section={locale.faqSection} items={locale.faqs} />
        <LazyContact copy={locale.contact} />
      </div>
    </main>
  );
}
