import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getRestaurantData } from "@/app/lib/cms-restaurants";
import { OrderPageClient } from "@/app/components/order-page-client";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ subdomain: string }>;
}): Promise<Metadata> {
  const { subdomain } = await params;
  const restaurant = await getRestaurantData(subdomain);
  if (!restaurant) return {};

  const title = `Order | ${restaurant.name}`;
  const description =
    restaurant.seo.description ??
    restaurant.description ??
    restaurant.tagline ??
    `Place an order from ${restaurant.name}.`;

  return {
    title,
    description,
  };
}

export default async function OrderPage({
  params,
}: {
  params: Promise<{ subdomain: string }>;
}) {
  const { subdomain } = await params;
  const restaurant = await getRestaurantData(subdomain);
  if (!restaurant) notFound();

  return (
    <main className="site-shell pb-24 pt-24 sm:pt-36">
      <div className="mb-10 hidden max-w-3xl sm:block">
        {restaurant.logo && (
          <div
            className="mb-5 flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border p-2"
            style={{
              backgroundColor: "var(--theme-bg-surface)",
              borderColor: "var(--theme-border)",
            }}
          >
            <Image
              src={restaurant.logo.image}
              alt={restaurant.logo.imageAlt ?? restaurant.name}
              width={52}
              height={52}
              className="h-full w-full object-contain"
            />
          </div>
        )}
        <p
          className="text-xs font-semibold uppercase tracking-[0.28em]"
          style={{ color: "var(--theme-accent)" }}
        >
          Order
        </p>
        <h1
          className="display-title mt-4 text-4xl leading-none sm:text-6xl"
          style={{ color: "var(--theme-fg)" }}
        >
          Order from {restaurant.name}.
        </h1>
        <p className="mt-5 text-sm leading-7" style={{ color: "var(--theme-muted)" }}>
          Choose items from the menu and place an unpaid order request.
        </p>
      </div>

      <OrderPageClient
        restaurantName={restaurant.name}
        subdomain={restaurant.subdomain}
        currency={restaurant.currency}
        menu={restaurant.menu}
      />
    </main>
  );
}
