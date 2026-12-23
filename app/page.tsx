import Link from "next/link";
import { ArrowLink } from "@/app/components/arrow-link";
import { Bento } from "@/app/components/bento";
import { Closing } from "@/app/components/closing";
import { Facts } from "@/app/components/facts";
import { Faq } from "@/app/components/faq";
import { Glyph } from "@/app/components/glyph";
import { Hero } from "@/app/components/hero";
import { HomeArt } from "@/app/components/home-art";
import { Kitchen } from "@/app/components/kitchen";
import { Modules } from "@/app/components/modules";
import { Overview } from "@/app/components/overview";
import { Posts } from "@/app/components/posts";
import { SectionHead } from "@/app/components/section-head";
import { Site } from "@/app/components/site";
import { StoreButtons } from "@/app/components/store-buttons";
import { Testimonials } from "@/app/components/testimonials";
import { getBlogPosts } from "@/app/lib/blog";
import { managerFaq } from "@/app/lib/faq";
import { managerModules } from "@/app/lib/modules";

export default async function Home() {
  const posts = await getBlogPosts();

  return (
    <Site>
      <Hero
        label="For restaurants, cafes and home bakers"
        title="Your food business, all connected."
        copy="Run the counter, tables, kitchen and bills from one app. Your customers order directly from you, in the app or the browser."
        points={[
          { icon: "monitor", text: "Phone, tablet and web" },
          { icon: "printer", text: "Kitchen and bill printing" },
          { icon: "shopping-bag", text: "Direct ordering" },
        ]}
        art={<HomeArt />}
        strip="Built for food businesses that want one place for orders, the kitchen and money."
        stripActions={<StoreButtons />}
      >
        <ArrowLink href="/youngmenu-manager">See YoungMenu Manager</ArrowLink>
        <Link href="/youngmenu" className="button button-quiet">
          I want to order
        </Link>
      </Hero>
      <Facts
        items={[
          {
            figure: "₹166",
            unit: "a month",
            text: "The Smart plan, when you pay by the year",
          },
          { figure: "Unlimited", text: "Menu items on every plan" },
          {
            figure: "7",
            unit: "types",
            text: "Of food business, each with its own setup",
          },
          {
            figure: "2",
            unit: "ways",
            text: "For customers to order: app and browser",
          },
        ]}
      />
      <Overview />
      <Bento />
      <Modules
        head={
          <SectionHead
            label="YoungMenu Manager"
            title="Every part of your business has a place."
            copy="Choose one to see its screen in the app."
          />
        }
        items={managerModules.slice(0, 4)}
      />
      <Kitchen />
      <Testimonials />
      <Faq items={managerFaq} />
      {posts.length > 0 && (
        <section className="wrap section">
          <div className="head-row" data-reveal>
            <SectionHead label="Blog" title="On running a food business." />
            <Link href="/blog" className="button button-quiet">
              View all articles
              <Glyph name="arrow-up-right" size={16} />
            </Link>
          </div>
          <Posts posts={posts.slice(0, 3)} heading="h3" />
        </section>
      )}
      <Closing
        title="Bring your food business into one app."
        copy="Download YoungMenu Manager, or tell us about your business and we will help you set it up."
      >
        <ArrowLink href="/contact">Request a demo</ArrowLink>
        <StoreButtons />
      </Closing>
    </Site>
  );
}
