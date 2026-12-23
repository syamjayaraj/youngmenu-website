import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLink } from "@/app/components/arrow-link";
import { Closing } from "@/app/components/closing";
import { Facts } from "@/app/components/facts";
import { Faq } from "@/app/components/faq";
import { Hero } from "@/app/components/hero";
import { JsonLd } from "@/app/components/json-ld";
import { Kitchen } from "@/app/components/kitchen";
import { Modules } from "@/app/components/modules";
import { PhoneArt } from "@/app/components/phone-art";
import { Pricing } from "@/app/components/pricing";
import { SectionHead } from "@/app/components/section-head";
import { Site } from "@/app/components/site";
import { StoreButtons } from "@/app/components/store-buttons";
import { Testimonials } from "@/app/components/testimonials";
import { managerFaq } from "@/app/lib/faq";
import { managerModules } from "@/app/lib/modules";

export const metadata: Metadata = {
  title: "YoungMenu Manager — Restaurant, Cafe & Home Baker Management",
  description:
    "YoungMenu Manager is the management app for restaurants, cafes, and home bakers. Run POS, kitchen display, billing, menus, and team operations in one place.",
  alternates: {
    canonical: "https://youngmenu.com/youngmenu-manager",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": "https://youngmenu.com/#manager",
      name: "YoungMenu Manager",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, Android, iOS",
      url: "https://youngmenu.com/youngmenu-manager",
      description:
        "YoungMenu Manager is restaurant management software with POS, menu setup, billing, kitchen display, and owner analytics.",
    },
  ],
};

export default function YoungMenuManagerPage() {
  return (
    <Site>
      <JsonLd data={jsonLd} />
      <Hero
        label="YoungMenu Manager"
        title="Run your whole kitchen and counter from one app."
        copy="Restaurant management for owners and staff. POS, tables, kitchen display, menu, billing and reports, all in one place."
        points={[
          { icon: "smartphone", text: "iPhone and Android" },
          { icon: "monitor", text: "Tablet and web" },
          { icon: "key-round", text: "Staff roles and PINs" },
        ]}
        art={
          <PhoneArt
            image="/assets/screens/pos.webp"
            alt="Counter POS in the YoungMenu Manager app"
            notes={[
              {
                icon: "indian-rupee",
                small: "Bill settled",
                bold: "₹358 by UPI",
              },
              {
                icon: "chef-hat",
                small: "Sent to kitchen",
                bold: "Table 7, 2 items",
              },
            ]}
          />
        }
        strip="Download the app and set up your menu today."
        stripActions={<StoreButtons />}
      >
        <ArrowLink href="/youngmenu-manager/pricing">See pricing</ArrowLink>
        <Link href="/features" className="button button-quiet">
          All features
        </Link>
      </Hero>
      <Facts
        items={[
          { figure: "₹166", unit: "a month", text: "Smart, paid by the year" },
          {
            figure: "₹416",
            unit: "a month",
            text: "Automated, paid by the year",
          },
          { figure: "Unlimited", text: "Menu items on every plan" },
          {
            figure: "2",
            unit: "sizes",
            text: "Of thermal printer, 58mm and 80mm",
          },
        ]}
      />
      <Modules
        head={
          <SectionHead
            label="What it does"
            title="Every part of your business has a place."
            copy="Choose one to see its screen in the app."
          />
        }
        items={managerModules}
      />
      <Kitchen />
      <Pricing />
      <Testimonials />
      <Faq items={managerFaq} />
      <Closing
        title="Bring YoungMenu Manager to your business."
        copy="Tell us about your restaurant, cafe or bakery. We will help you set up your menu, staff and billing."
      >
        <ArrowLink href="/contact">Request a demo</ArrowLink>
        <StoreButtons />
      </Closing>
    </Site>
  );
}
