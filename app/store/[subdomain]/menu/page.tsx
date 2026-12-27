import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactActionIcon } from "@/app/components/contact-action-icon";
import { getRestaurantData } from "@/app/lib/cms-restaurants";
import { buildStoreHref } from "@/app/lib/subdomain";
import {
  MenuDietaryLegend,
  RestaurantMenuSections,
} from "@/app/components/restaurant-menu-sections";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ subdomain: string }>;
}): Promise<Metadata> {
  const { subdomain } = await params;
  const restaurant = await getRestaurantData(subdomain);
  if (!restaurant) return {};

  const title = restaurant.seo.title
    ? `Menu | ${restaurant.seo.title}`
    : `Menu | ${restaurant.name}`;
  const description =
    restaurant.seo.description ??
    restaurant.description ??
    restaurant.tagline ??
    `${restaurant.name} menu.`;

  return {
    title,
    description,
    keywords: restaurant.seo.keywords,
    openGraph: {
      title,
      description,
      type: "website",
      images: restaurant.hero.image ? [restaurant.hero.image] : undefined,
    },
  };
}

export default async function MenuPage({
  params,
}: {
  params: Promise<{ subdomain: string }>;
}) {
  const { subdomain } = await params;
  const restaurant = await getRestaurantData(subdomain);
  if (!restaurant) notFound();
  const storeHref = await buildStoreHref(subdomain);
  const orderHref = await buildStoreHref(subdomain, "/order");
  const whatsappUrl = restaurant.contact.whatsappNumber
    ? `https://wa.me/${restaurant.contact.whatsappNumber.replace(/[^\d]/g, "")}`
    : undefined;

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "var(--theme-bg)", color: "var(--theme-fg)" }}
    >
      <header
        className="fixed inset-x-0 top-0 z-50"
        style={{
          backgroundColor: "var(--theme-bg)",
          borderBottom: "1px solid var(--theme-border)",
        }}
      >
        <div className="site-shell flex items-center justify-between gap-3 py-4">
          <Link href={storeHref} className="flex min-w-0 items-center gap-3">
            {restaurant.logo && (
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border p-1.5"
                style={{
                  backgroundColor: "var(--theme-bg-surface)",
                  borderColor: "var(--theme-border)",
                }}
              >
                <Image
                  src={restaurant.logo.image}
                  alt={restaurant.logo.imageAlt ?? restaurant.name}
                  width={32}
                  height={32}
                  className="h-full w-full object-contain"
                />
              </span>
            )}
            <span className="min-w-0">
              <span className="block truncate font-display text-xl leading-none tracking-[-0.04em]">
                {restaurant.name}
              </span>
              <span
                className="mt-0.5 block text-[0.62rem] uppercase tracking-[0.22em] sm:tracking-[0.26em]"
                style={{ color: "var(--theme-accent)" }}
              >
                {restaurant.itemCount} dishes
              </span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href={storeHref}
              className="rounded-full border px-4 py-2 text-[0.74rem] font-semibold uppercase tracking-[0.22em] transition hover:opacity-70"
              style={{
                borderColor: "var(--theme-border)",
                color: "var(--theme-muted)",
              }}
            >
              Back
            </Link>
            <Link
              href={orderHref}
              className="hidden rounded-full border px-4 py-2 text-[0.74rem] font-semibold uppercase tracking-[0.22em] transition hover:opacity-70 sm:inline-flex"
              style={{
                borderColor: "var(--theme-border)",
                color: "var(--theme-muted)",
              }}
            >
              Order
            </Link>
          </div>
        </div>

        <div
          className="border-t"
          style={{ borderColor: "var(--theme-border)" }}
        >
          <div className="site-shell">
            <div className="flex gap-2 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {restaurant.menu.length > 0 ? (
                restaurant.menu.map((category) => (
                  <a
                    key={category.id}
                    href={`#${category.id}`}
                    className="shrink-0 rounded-full px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.22em] transition hover:opacity-80"
                    style={{
                      backgroundColor: "var(--theme-pill-bg)",
                      color: "var(--theme-pill-fg)",
                    }}
                  >
                    {category.name}
                  </a>
                ))
              ) : (
                <span
                  className="shrink-0 rounded-full px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.22em]"
                  style={{
                    backgroundColor: "var(--theme-pill-bg)",
                    color: "var(--theme-pill-fg)",
                  }}
                >
                  Menu coming soon
                </span>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="site-shell pb-24 pt-[8rem]">
        <div className="mb-10 grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div
            className="rounded-[1.5rem] p-6"
            style={{
              backgroundColor: "var(--theme-bg-surface)",
              border: "1px solid var(--theme-border)",
            }}
          >
            <p
              className="text-[0.68rem] font-semibold uppercase tracking-[0.3em]"
              style={{ color: "var(--theme-accent)" }}
            >
              Full menu
            </p>
            <h1
              className="display-title mt-4 text-4xl leading-none sm:text-5xl"
              style={{ color: "var(--theme-fg)" }}
            >
              {restaurant.name} menu.
            </h1>
            {(restaurant.description || restaurant.tagline) && (
              <p
                className="mt-5 text-sm leading-7"
                style={{ color: "var(--theme-muted)" }}
              >
                {restaurant.description ?? restaurant.tagline}
              </p>
            )}
          </div>
          <MenuDietaryLegend restaurant={restaurant} />
        </div>

        <RestaurantMenuSections animate={false} restaurant={restaurant} />
      </main>

      <footer
        className="py-12 text-center"
        style={{ borderTop: "1px solid var(--theme-border)" }}
      >
        {restaurant.logo && (
          <span
            className="mx-auto mb-4 flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border p-2"
            style={{
              backgroundColor: "var(--theme-bg-surface)",
              borderColor: "var(--theme-border)",
            }}
          >
            <Image
              src={restaurant.logo.image}
              alt={restaurant.logo.imageAlt ?? restaurant.name}
              width={44}
              height={44}
              className="h-full w-full object-contain"
            />
          </span>
        )}
        <p
          className="font-display text-2xl leading-none tracking-[-0.04em]"
          style={{ color: "var(--theme-fg)" }}
        >
          {restaurant.name}
        </p>
        {restaurant.contact.address && (
          <p className="mt-2 text-sm" style={{ color: "var(--theme-muted)" }}>
            {restaurant.contact.address}
          </p>
        )}
        {restaurant.contact.phone && (
          <p className="mt-1 text-sm" style={{ color: "var(--theme-muted)" }}>
            <a
              href={`tel:${restaurant.contact.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-1.5"
            >
              <ContactActionIcon name="call" />
              {restaurant.contact.phone}
            </a>
          </p>
        )}
        {restaurant.contact.email && (
          <p className="mt-1 text-sm" style={{ color: "var(--theme-muted)" }}>
            <a
              href={`mailto:${restaurant.contact.email}`}
              className="inline-flex items-center gap-1.5"
            >
              <ContactActionIcon name="email" />
              {restaurant.contact.email}
            </a>
          </p>
        )}
        {restaurant.contact.openingHours && (
          <p className="mt-3 whitespace-pre-line text-sm" style={{ color: "var(--theme-muted)" }}>
            {restaurant.contact.openingHours}
          </p>
        )}
        <div className="mt-5 flex flex-wrap justify-center gap-4 text-xs font-semibold uppercase tracking-[0.24em]">
          {restaurant.contact.googleMapsUrl && (
            <a
              href={restaurant.contact.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:opacity-80"
              style={{ color: "var(--theme-muted)" }}
            >
              <ContactActionIcon name="directions" />
              Directions
            </a>
          )}
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:opacity-80"
              style={{ color: "var(--theme-muted)" }}
            >
              <ContactActionIcon name="whatsapp" />
              WhatsApp
            </a>
          )}
          {restaurant.contact.orderUrl && (
            <a
              href={restaurant.contact.orderUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:opacity-80"
              style={{ color: "var(--theme-muted)" }}
            >
              <ContactActionIcon name="order" />
              Order online
            </a>
          )}
        </div>
        <p
          className="mt-8 text-[0.65rem] uppercase tracking-[0.32em]"
          style={{ color: "var(--theme-muted)", opacity: 0.5 }}
        >
          Powered by{" "}
          <Link href="https://youngmenu.com" className="hover:opacity-80">
            YoungMenu
          </Link>
        </p>
      </footer>
    </div>
  );
}
