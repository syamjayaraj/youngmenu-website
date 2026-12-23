import type { Metadata } from "next";
import { ArrowLink } from "@/app/components/arrow-link";
import { Checks } from "@/app/components/checks";
import { Closing } from "@/app/components/closing";
import { Glyph } from "@/app/components/glyph";
import { PageHead } from "@/app/components/page-head";
import { Screen } from "@/app/components/screen";
import { SectionHead } from "@/app/components/section-head";
import { Site } from "@/app/components/site";
import { StoreButtons } from "@/app/components/store-buttons";
import { extras, features } from "@/app/lib/manager-features";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore YoungMenu Manager features: counter POS, kitchen display, menu management, billing, and owner reports for restaurants, cafes, and home bakers.",
  alternates: {
    canonical: "/features",
  },
};

export default function FeaturesPage() {
  return (
    <Site>
      <PageHead
        label="YoungMenu Manager"
        title="Everything the day needs, in one app."
        copy="From the first order at the counter to closing the day. Here is what each part does."
        links={features.map((f) => ({ href: `#${f.id}`, label: f.label }))}
      />
      <section className="wrap section">
        <div className="bento app-features">
          {features.map((f) => (
            <article key={f.id} id={f.id} className="tile" data-reveal>
              <h2>{f.title}</h2>
              <p>{f.text}</p>
              <Checks items={f.points} />
              <Screen src={f.image} alt={f.alt} />
            </article>
          ))}
        </div>
      </section>
      <section className="wrap section">
        <div data-reveal>
          <SectionHead label="More" title="Also in the app." />
        </div>
        <ul className="cards">
          {extras.map((x) => (
            <li key={x.title} data-reveal>
              <i>
                <Glyph name={x.icon} />
              </i>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <Closing
        title="Ready to see it in action?"
        copy="Book a demo and we will walk you through setup for your menu, counter and kitchen."
      >
        <ArrowLink href="/contact">Request a demo</ArrowLink>
        <StoreButtons />
      </Closing>
    </Site>
  );
}
