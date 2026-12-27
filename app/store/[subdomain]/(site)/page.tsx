import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRestaurantData } from "@/app/lib/cms-restaurants";
import type { MenuCategory, MenuItem } from "@/app/lib/restaurants";
import { buildStoreHref } from "@/app/lib/subdomain";
import { ContactActionIcon } from "@/app/components/contact-action-icon";
import { GalleryLightbox } from "@/app/components/gallery-lightbox";
import { SignatureCarousel } from "@/app/components/signature-carousel";

function revealStyle(delay: string): CSSProperties {
  return { "--reveal-delay": delay } as CSSProperties;
}

function whatsappHref(value?: string) {
  if (!value) return undefined;
  const normalized = value.replace(/[^\d]/g, "");
  return normalized ? `https://wa.me/${normalized}` : undefined;
}

function contactEntryIcon(label: string) {
  if (label === "Address") return "directions";
  if (label === "Phone") return "call";
  if (label === "Email") return "email";
  if (label === "WhatsApp") return "whatsapp";
  return undefined;
}

type SignatureMenuItem = MenuItem & {
  categoryId: string;
  categoryName: string;
};

function getSignatureHomeItems(menu: MenuCategory[]): SignatureMenuItem[] {
  return menu
    .flatMap((category) =>
      category.items
        .filter((item) => item.isSignature)
        .map((item) => ({
          ...item,
          categoryId: category.id,
          categoryName: category.name,
        }))
    )
    .sort((a, b) => {
      const orderA = a.homepageSortOrder ?? 0;
      const orderB = b.homepageSortOrder ?? 0;
      if (orderA !== orderB) return orderA - orderB;
      return a.name.localeCompare(b.name);
    });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ subdomain: string }>;
}): Promise<Metadata> {
  const { subdomain } = await params;
  const restaurant = await getRestaurantData(subdomain);
  if (!restaurant) return {};

  const title = restaurant.seo.title ?? `${restaurant.name} | YoungMenu`;
  const description =
    restaurant.seo.description ??
    restaurant.description ??
    restaurant.tagline ??
    `${restaurant.name} menu and contact details.`;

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

export default async function StorePage({
  params,
}: {
  params: Promise<{ subdomain: string }>;
}) {
  const { subdomain } = await params;
  const restaurant = await getRestaurantData(subdomain);
  if (!restaurant) notFound();
  const menuHref = await buildStoreHref(subdomain, "/menu");
  const orderHref = await buildStoreHref(subdomain, "/order");
  const whatsappUrl = whatsappHref(restaurant.contact.whatsappNumber);
  const signatureItems = getSignatureHomeItems(restaurant.menu);

  const contactEntries = [
    {
      label: "Opening hours",
      value: restaurant.contact.openingHours,
    },
    {
      label: "Address",
      value: restaurant.contact.address,
      href: restaurant.contact.googleMapsUrl,
    },
    {
      label: "Phone",
      value: restaurant.contact.phone,
      href: restaurant.contact.phone
        ? `tel:${restaurant.contact.phone.replace(/\s/g, "")}`
        : undefined,
    },
    {
      label: "Email",
      value: restaurant.contact.email,
      href: restaurant.contact.email
        ? `mailto:${restaurant.contact.email}`
        : undefined,
    },
    {
      label: "WhatsApp",
      value: restaurant.contact.whatsappNumber,
      href: whatsappUrl,
    },
  ].filter((entry) => entry.value);

  const socialLinks = [
    ["Instagram", restaurant.social.instagramUrl],
    ["Facebook", restaurant.social.facebookUrl],
    ["YouTube", restaurant.social.youtubeUrl],
  ].filter((entry): entry is [string, string] => Boolean(entry[1]));

  return (
    <main className="overflow-hidden">
      <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
        {restaurant.hero.image ? (
          <>
            <Image
              src={restaurant.hero.image}
              alt={restaurant.hero.imageAlt ?? restaurant.name}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="100vw"
              className="hero-fade object-cover object-center"
            />
            <div className="hero-overlay absolute inset-0" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_28%,rgba(5,3,2,0.48)_100%)]" />
          </>
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.16),transparent_40%),linear-gradient(160deg,#201511_0%,#0f0c0b_100%)]" />
        )}

        <div className="site-shell relative z-10 flex min-h-[100svh] flex-col justify-center pb-12 pt-32 text-white sm:pb-18 sm:pt-40">
          <div className="hero-rise max-w-4xl">
            {restaurant.logo && (
              <div className="mb-6 flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border border-white/14 bg-white/90 p-3 shadow-[0_18px_50px_rgba(0,0,0,0.26)] sm:mb-7 sm:h-24 sm:w-24">
                <Image
                  src={restaurant.logo.image}
                  alt={restaurant.logo.imageAlt ?? restaurant.name}
                  width={72}
                  height={72}
                  className="h-full w-full object-contain"
                />
              </div>
            )}
            {restaurant.tagline && (
              <div className="eyebrow-dash inline-flex max-w-full items-center gap-3 rounded-full border border-white/12 bg-white/8 px-4 py-2 text-[0.64rem] uppercase tracking-[0.22em] text-white/80 backdrop-blur-md sm:px-5 sm:text-[0.72rem] sm:tracking-[0.34em]">
                {restaurant.tagline}
              </div>
            )}
            <h1 className="display-title mt-6 max-w-4xl text-[3.1rem] leading-[0.95] sm:mt-7 sm:text-7xl lg:text-[6.6rem]">
              {restaurant.name}
            </h1>
            {restaurant.description && (
              <p className="mt-6 max-w-2xl text-base leading-8 text-white/78 sm:text-lg">
                {restaurant.description}
              </p>
            )}

            {restaurant.contact.address && (
              <p className="mt-5 max-w-xl text-xs uppercase leading-6 tracking-[0.18em] text-white/58 sm:text-sm sm:tracking-[0.22em]">
                {restaurant.contact.address}
              </p>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">
              <Link
                href={orderHref}
                className="framed-button"
                style={{
                  backgroundColor: "#ffffff",
                  borderColor: "rgba(255,255,255,0.72)",
                  color: "#241813",
                }}
              >
                <ContactActionIcon name="order" />
                Order now
              </Link>
              <Link
                href={menuHref}
                className="framed-button bg-white/10 text-white"
              >
                View Full Menu
              </Link>
              {restaurant.contact.phone && (
                <a
                  href={`tel:${restaurant.contact.phone.replace(/\s/g, "")}`}
                  className="framed-button border-white/18 bg-black/18 text-white/92"
                >
                  <ContactActionIcon name="call" />
                  Call Restaurant
                </a>
              )}
              {!restaurant.contact.phone && whatsappUrl && (
                <a
                  href={whatsappUrl}
                  className="framed-button border-white/18 bg-black/18 text-white/92"
                  target="_blank"
                  rel="noreferrer"
                >
                  <ContactActionIcon name="whatsapp" />
                  WhatsApp
                </a>
              )}
              {!restaurant.contact.phone && !whatsappUrl && restaurant.contact.email && (
                <a
                  href={`mailto:${restaurant.contact.email}`}
                  className="framed-button border-white/18 bg-black/18 text-white/92"
                >
                  <ContactActionIcon name="email" />
                  Email Restaurant
                </a>
              )}
            </div>
          </div>

          <div className="mt-10 grid gap-3 sm:mt-14 md:mt-18 md:grid-cols-3">
            <div className="rounded-[1.65rem] border border-white/10 bg-white/8 p-5 backdrop-blur-md">
              <p
                className="text-sm uppercase tracking-[0.28em]"
                style={{ color: "var(--theme-accent)" }}
              >
                Categories
              </p>
              <p className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white">
                {restaurant.categoryCount}
              </p>
            </div>
            <div className="rounded-[1.65rem] border border-white/10 bg-white/8 p-5 backdrop-blur-md">
              <p
                className="text-sm uppercase tracking-[0.28em]"
                style={{ color: "var(--theme-accent)" }}
              >
                Dishes
              </p>
              <p className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white">
                {restaurant.itemCount}
              </p>
            </div>
            <div className="rounded-[1.65rem] border border-white/10 bg-white/8 p-5 backdrop-blur-md">
              <p
                className="text-sm uppercase tracking-[0.28em]"
                style={{ color: "var(--theme-accent)" }}
              >
                Contact
              </p>
              <p className="mt-3 text-sm leading-7 text-white/70">
                {restaurant.contact.phone ??
                  restaurant.contact.whatsappNumber ??
                  restaurant.contact.email ??
                  restaurant.contact.address ??
                  `${restaurant.itemCount} menu items`}
              </p>
            </div>
          </div>
        </div>
      </section>

      {signatureItems.length > 0 && (
        <section
          id="menu"
          className="py-24 sm:py-28"
          style={{ backgroundColor: "var(--theme-bg-surface)" }}
        >
          <div className="site-shell">
            <div data-reveal className="reveal text-center">
              <span className="kicker" style={{ color: "var(--theme-accent)" }}>
                Signature picks
              </span>
              <h2
                className="display-title mt-4 text-4xl leading-none sm:text-6xl"
                style={{ color: "var(--theme-fg)" }}
              >
                Signature dishes.
              </h2>
              <p
                className="mx-auto mt-6 max-w-2xl text-base leading-8"
                style={{ color: "var(--theme-muted)" }}
              >
                A focused selection of the dishes this kitchen wants guests to
                notice first.
              </p>
              <div className="mt-8 flex justify-center">
                <Link
                  href={menuHref}
                  className="rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] transition hover:opacity-70"
                  style={{
                    borderColor: "var(--theme-border)",
                    color: "var(--theme-fg)",
                  }}
                >
                  Full menu
                </Link>
              </div>
            </div>

            <SignatureCarousel items={signatureItems} />
          </div>
        </section>
      )}

      {restaurant.gallery.length > 0 && (
        <section className="py-24 sm:py-28" style={{ backgroundColor: "var(--theme-bg)" }}>
          <div className="site-shell">
            <div className="mb-10 max-w-2xl">
              <span className="kicker" style={{ color: "var(--theme-accent)" }}>
                Gallery
              </span>
              <h2
                className="display-title mt-4 text-4xl leading-none sm:text-6xl"
                style={{ color: "var(--theme-fg)" }}
              >
                Moments at {restaurant.name}.
              </h2>
            </div>
            <GalleryLightbox
              images={restaurant.gallery}
              restaurantName={restaurant.name}
            />
          </div>
        </section>
      )}

      {(restaurant.branches.length > 0 || restaurant.deliveryApps.length > 0) && (
        <section className="py-24 sm:py-28" style={{ backgroundColor: "var(--theme-bg-surface)" }}>
          <div className="site-shell grid gap-8 lg:grid-cols-2">
            {restaurant.branches.length > 0 && (
              <div>
                <span className="kicker" style={{ color: "var(--theme-accent)" }}>
                  Branches
                </span>
                <h2
                  className="display-title mt-4 text-4xl leading-none sm:text-5xl"
                  style={{ color: "var(--theme-fg)" }}
                >
                  Visit a nearby outlet.
                </h2>
                <div className="mt-8 grid gap-4">
                  {restaurant.branches.map((branch) => (
                    <article
                      key={branch.name}
                      className="rounded-[1.5rem] p-5"
                      style={{
                        backgroundColor: "var(--theme-bg)",
                        border: "1px solid var(--theme-border)",
                      }}
                    >
                      <h3 className="text-lg font-semibold" style={{ color: "var(--theme-fg)" }}>
                        {branch.name}
                      </h3>
                      {branch.address && (
                        <p className="mt-3 text-sm leading-7" style={{ color: "var(--theme-muted)" }}>
                          {branch.address}
                        </p>
                      )}
                      <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.2em]">
                        {branch.googleMapsUrl && (
                          <a href={branch.googleMapsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:opacity-80">
                            <ContactActionIcon name="directions" />
                            Directions
                          </a>
                        )}
                        {branch.phone && (
                          <a href={`tel:${branch.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-1.5 hover:opacity-80">
                            <ContactActionIcon name="call" />
                            Call
                          </a>
                        )}
                        {branch.whatsappNumber && (
                          <a href={whatsappHref(branch.whatsappNumber)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:opacity-80">
                            <ContactActionIcon name="whatsapp" />
                            WhatsApp
                          </a>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {restaurant.deliveryApps.length > 0 && (
              <div>
                <span className="kicker" style={{ color: "var(--theme-accent)" }}>
                  Delivery
                </span>
                <h2
                  className="display-title mt-4 text-4xl leading-none sm:text-5xl"
                  style={{ color: "var(--theme-fg)" }}
                >
                  Order from your favourite app.
                </h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {restaurant.deliveryApps.map((app) => (
                    <a
                      key={app.name}
                      href={app.url ?? "#"}
                      target={app.url ? "_blank" : undefined}
                      rel={app.url ? "noreferrer" : undefined}
                      className="rounded-[1.5rem] p-5 transition hover:opacity-80"
                      style={{
                        backgroundColor: "var(--theme-bg)",
                        border: "1px solid var(--theme-border)",
                      }}
                    >
                      <p className="text-base font-semibold" style={{ color: "var(--theme-fg)" }}>
                        {app.name}
                      </p>
                      {app.note && (
                        <p className="mt-2 text-sm leading-6" style={{ color: "var(--theme-muted)" }}>
                          {app.note}
                        </p>
                      )}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {restaurant.blogPosts.length > 0 && (
        <section className="py-24 sm:py-28" style={{ backgroundColor: "var(--theme-bg)" }}>
          <div className="site-shell">
            <div className="mb-10 max-w-2xl">
              <span className="kicker" style={{ color: "var(--theme-accent)" }}>
                Stories
              </span>
              <h2
                className="display-title mt-4 text-4xl leading-none sm:text-6xl"
                style={{ color: "var(--theme-fg)" }}
              >
                Latest from {restaurant.name}.
              </h2>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {restaurant.blogPosts.map((post) => (
                <article
                  key={post.slug}
                  className="overflow-hidden rounded-[1.5rem]"
                  style={{
                    backgroundColor: "var(--theme-bg-surface)",
                    border: "1px solid var(--theme-border)",
                  }}
                >
                  {post.coverImage && (
                    <div className="relative min-h-[12rem]">
                      <Image
                        src={post.coverImage}
                        alt={post.coverImageAlt ?? post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="p-5">
                    {post.publishedDate && (
                      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em]" style={{ color: "var(--theme-accent)" }}>
                        {post.publishedDate}
                      </p>
                    )}
                    <h3 className="mt-3 text-lg font-semibold" style={{ color: "var(--theme-fg)" }}>
                      {post.title}
                    </h3>
                    {post.excerpt && (
                      <p className="mt-3 text-sm leading-7" style={{ color: "var(--theme-muted)" }}>
                        {post.excerpt}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section
        id="visit"
        className="py-24 sm:py-28"
        style={{ backgroundColor: "var(--theme-bg)" }}
      >
        <div className="site-shell grid gap-8 lg:grid-cols-2">
          <div
            data-reveal
            className="reveal rounded-[2rem] p-8 sm:p-10"
            style={{
              backgroundColor: "var(--theme-bg-surface)",
              border: "1px solid var(--theme-border)",
            }}
          >
            <span className="kicker" style={{ color: "var(--theme-accent)" }}>
              Contact
            </span>
            <h2
              className="display-title mt-4 text-4xl leading-none sm:text-6xl"
              style={{ color: "var(--theme-fg)" }}
            >
              Contact {restaurant.name}.
            </h2>

            {contactEntries.length > 0 ? (
              <div className="mt-8 space-y-4">
                {contactEntries.map((entry) => (
                  (() => {
                    const icon = contactEntryIcon(entry.label);

                    return (
                      <div
                        key={entry.label}
                        className="rounded-[1.5rem] p-5"
                        style={{
                          backgroundColor: "var(--theme-bg)",
                          border: "1px solid var(--theme-border)",
                        }}
                      >
                        <p
                          className="text-xs font-semibold uppercase tracking-[0.3em]"
                          style={{ color: "var(--theme-accent-deep)" }}
                        >
                          {entry.label}
                        </p>
                        {entry.href ? (
                          <a
                            href={entry.href}
                            className="mt-3 inline-flex items-start gap-2 text-sm leading-7 transition hover:opacity-70"
                            style={{ color: "var(--theme-muted)" }}
                          >
                            {icon && <ContactActionIcon name={icon} />}
                            {entry.value}
                          </a>
                        ) : (
                          <p
                            className="mt-3 text-sm leading-7"
                            style={{ color: "var(--theme-muted)" }}
                          >
                            {entry.value}
                          </p>
                        )}
                      </div>
                    );
                  })()
                ))}
              </div>
            ) : (
              <p className="mt-8 text-sm leading-7" style={{ color: "var(--theme-muted)" }}>
                This store has not published any contact details yet.
              </p>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              {restaurant.contact.orderUrl && (
                <a
                  href={restaurant.contact.orderUrl}
                  className="framed-button"
                  data-tone="dark"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    color: "var(--theme-fg)",
                    borderColor: "var(--theme-border)",
                    background: "transparent",
                  }}
                >
                  <ContactActionIcon name="order" />
                  Order online
                </a>
              )}
              {restaurant.contact.googleMapsUrl && (
                <a
                  href={restaurant.contact.googleMapsUrl}
                  className="framed-button"
                  data-tone="dark"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    color: "var(--theme-fg)",
                    borderColor: "var(--theme-border)",
                    background: "transparent",
                  }}
                >
                  <ContactActionIcon name="directions" />
                  Get directions
                </a>
              )}
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  className="framed-button"
                  data-tone="dark"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    color: "var(--theme-fg)",
                    borderColor: "var(--theme-border)",
                    background: "transparent",
                  }}
                >
                  <ContactActionIcon name="whatsapp" />
                  WhatsApp
                </a>
              )}
              {restaurant.contact.phone && (
                <a
                  href={`tel:${restaurant.contact.phone.replace(/\s/g, "")}`}
                  className="framed-button"
                  data-tone="dark"
                  style={{
                    color: "var(--theme-fg)",
                    borderColor: "var(--theme-border)",
                    background: "transparent",
                  }}
                >
                  <ContactActionIcon name="call" />
                  Call us
                </a>
              )}
              {restaurant.contact.email && (
                <a
                  href={`mailto:${restaurant.contact.email}`}
                  className="framed-button"
                  data-tone="dark"
                  style={{
                    color: "var(--theme-fg)",
                    borderColor: "var(--theme-border)",
                    background: "transparent",
                  }}
                >
                  <ContactActionIcon name="email" />
                  Email us
                </a>
              )}
            </div>

            {socialLinks.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-3">
                {socialLinks.map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] transition hover:opacity-70"
                    style={{
                      borderColor: "var(--theme-border)",
                      color: "var(--theme-muted)",
                    }}
                  >
                    {label === "Instagram" && <ContactActionIcon name="instagram" />}
                    {label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div
            data-reveal
            className="reveal flex flex-col justify-between rounded-[1.5rem] p-6 sm:rounded-[2rem] sm:p-10"
            style={{
              ...revealStyle("0.1s"),
              backgroundColor: "var(--theme-fg)",
              color: "var(--theme-bg)",
            }}
          >
            <div>
              <p className="text-[0.72rem] uppercase tracking-[0.34em] opacity-55">
                Menu
              </p>
              <h3 className="display-title mt-4 text-3xl leading-none sm:text-4xl">
                {restaurant.itemCount} dishes across {restaurant.categoryCount}{" "}
                categories.
              </h3>
              <p className="mt-5 text-sm leading-7 opacity-65">
                Browse the current menu categories and items available at{" "}
                {restaurant.name}.
              </p>
            </div>

            <div className="mt-10 rounded-[1.5rem] p-6" style={{ border: "1px solid rgba(128,128,128,0.2)" }}>
              <div className="space-y-4">
                {restaurant.menu.map((category) => (
                  <div
                    key={category.id}
                    className="flex items-center justify-between gap-4 border-b border-current/10 pb-4 last:border-b-0 last:pb-0"
                  >
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.18em]">
                        {category.name}
                      </p>
                      <p className="mt-1 text-xs opacity-55">
                        {category.items.length} item
                        {category.items.length === 1 ? "" : "s"}
                      </p>
                    </div>
                    <a
                      href={`#${category.id}`}
                      className="rounded-full border border-current/15 px-4 py-2 text-[0.65rem] uppercase tracking-[0.24em] transition hover:opacity-70"
                    >
                      View
                    </a>
                  </div>
                ))}
              </div>
              <Link
                href={menuHref}
                className="framed-button mt-8"
                data-tone="dark"
                style={{
                  color: "inherit",
                  borderColor: "rgba(128,128,128,0.2)",
                  background: "transparent",
                }}
              >
                Open Full Menu
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
