import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLink } from "@/app/components/arrow-link";
import { Checks } from "@/app/components/checks";
import { Closing } from "@/app/components/closing";
import { Glyph } from "@/app/components/glyph";
import { Hero } from "@/app/components/hero";
import { SectionHead } from "@/app/components/section-head";
import { Site } from "@/app/components/site";

export const metadata: Metadata = {
  title: "YoungMenu Store — order directly from your favourite business",
  description:
    "Browse menus, customize your order, choose pickup or local delivery, and request custom cakes or catering through a business’s YoungMenu link.",
  alternates: { canonical: "/youngmenu" },
};

const steps = [
  {
    icon: "utensils",
    title: "Make it yours",
    text: "See dietary information, sizes and add-ons before anything goes in your basket.",
  },
  {
    icon: "clock",
    title: "Pick a time",
    text: "Choose from the times the business offers. Delivery and its fee are shown before you order.",
  },
  {
    icon: "cake",
    title: "Ask for something special",
    text: "Send a cake or catering enquiry, read the itemised quote and approve it from your private link.",
  },
];

function StoreFinder() {
  return (
    <form action="/order" method="get" className="finder">
      <h2>Open a menu</h2>
      <label htmlFor="store-link">Business link name</label>
      <input
        id="store-link"
        name="store"
        required
        maxLength={100}
        pattern="[a-zA-Z0-9\-]+"
        title="Letters, numbers and hyphens"
        placeholder="the-neighbourhood-bakery"
        autoCapitalize="none"
        autoComplete="off"
        spellCheck={false}
      />
      <button className="button">Open menu</button>
      <p>
        It is the last part of the link the business shared with you. You can
        also scan their QR code.
      </p>
    </form>
  );
}

export default function OrderingPage() {
  return (
    <Site>
      <Hero
        label="YoungMenu Store"
        title="Good food, direct from the people who make it."
        copy="Open your favourite restaurant, cafe or baker’s link. Choose your items and a time, then follow your order."
        points={[
          { icon: "smartphone", text: "App or browser" },
          { icon: "calendar-clock", text: "Pickup or delivery" },
          { icon: "bell", text: "Live order status" },
        ]}
        art={<StoreFinder />}
        strip="Do you run a food business? Take orders from your own link."
        stripActions={
          <Link href="/youngmenu-manager" className="button button-ink">
            See YoungMenu Manager
            <Glyph name="arrow-up-right" size={16} />
          </Link>
        }
      >
        {/* A route handler that redirects, so it must not be prefetched. */}
        <a href="/open-customer" className="button button-quiet">
          Open the YoungMenu app
        </a>
      </Hero>
      <section className="wrap">
        <ul className="cards">
          {steps.map((x) => (
            <li key={x.title} data-reveal>
              <i>
                <Glyph name={x.icon} />
              </i>
              <h2>{x.title}</h2>
              <p>{x.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="wrap section split">
        <div data-reveal>
          <SectionHead
            label="In step"
            title="You see what the kitchen sees."
            copy="When a business runs on YoungMenu Manager, its menu, availability and your order status come straight from the counter."
          />
          <Checks
            items={[
              "Menus and prices that are up to date",
              "Sign in with a code sent to your phone",
              "A private link to track each order",
            ]}
          />
        </div>
        <div data-reveal>
          <Image
            src="/assets/restaurant.webp"
            alt="A waiter serving a table of friends in a restaurant"
            width={1200}
            height={798}
            className="photo"
            sizes="(max-width: 1100px) 100vw, 600px"
          />
        </div>
      </section>
      <Closing
        title="Run a food business?"
        copy="Manage your menu, incoming orders and custom requests with YoungMenu Manager."
      >
        <ArrowLink href="/youngmenu-manager">See YoungMenu Manager</ArrowLink>
      </Closing>
    </Site>
  );
}
