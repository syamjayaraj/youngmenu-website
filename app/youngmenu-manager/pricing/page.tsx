import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLink } from "@/app/components/arrow-link";
import { Closing } from "@/app/components/closing";
import { Faq } from "@/app/components/faq";
import { Pricing } from "@/app/components/pricing";
import { Site } from "@/app/components/site";
import { managerFaq } from "@/app/lib/faq";

export const metadata: Metadata = {
  title: "Pricing — YoungMenu Manager",
  description:
    "YoungMenu Manager plans for restaurants, cafes, and home bakers, with direct ordering, staff workflows, and reporting.",
  alternates: {
    canonical: "/youngmenu-manager/pricing",
  },
};

export default function ManagerPricingPage() {
  return (
    <Site>
      <Pricing heading="h1" />
      <Faq items={managerFaq} />
      <Closing
        title="Not sure which plan fits?"
        copy="Tell us about your menu, outlets and team. We will recommend a setup and walk you through it."
      >
        <ArrowLink href="/contact">Request a demo</ArrowLink>
        <Link href="/features" className="button button-quiet">
          See features
        </Link>
      </Closing>
    </Site>
  );
}
